/* MOTORSPORT SANDBOX physics core — v0.2
 * Longitudinal 1D model: engine torque curve, gearbox, clutch launch,
 * drivetrain loss, traction limit, rolling resistance and aerodynamic drag.
 * Gameplay simulation only; calibrate against measured data before treating
 * output as a real-world prediction.
 */
(function (root) {
  "use strict";
  const G = 9.80665, AIR = 1.225, DT = 0.01, PS_TO_KW = 0.73549875;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const num = (v, d) => Number.isFinite(Number(v)) ? Number(v) : d;

  function transmissionData(car) {
    const tr = car.transmission;
    const custom = tr && typeof tr === "object" ? tr : {};
    let ratios = Array.isArray(custom.gearRatios) ? custom.gearRatios :
      (Array.isArray(car.gearRatios) ? car.gearRatios : null);
    const label = typeof tr === "string" ? tr.toLowerCase() : String(custom.type || "").toLowerCase();
    if (!ratios || !ratios.length) {
      if (label.includes("cvt")) ratios = [2.65, 1.72, 1.18, 0.86, 0.68];
      else if (label.includes("4at") || label.includes("automatic")) ratios = [2.84, 1.55, 1.00, 0.70];
      else if (label.includes("6")) ratios = [3.25, 2.05, 1.45, 1.10, 0.88, 0.72];
      else ratios = [3.40, 1.95, 1.30, 0.97, 0.78];
    }
    return {
      ratios: ratios.slice(0,10).map(x => clamp(num(x, 1), 0.1, 10)),
      finalDrive: clamp(num(custom.finalDrive || car.finalDrive, 3.9), 1, 8),
      efficiency: clamp(num(custom.efficiency, 0.88), 0.65, 0.98),
      redline: clamp(num((car.engineTune && car.engineTune.revLimit) || custom.redline || car.redline, 6500), 1500, 15000),
      idle: clamp(num(custom.idle || car.idleRpm, 850), 300, 2500),
      shiftTime: clamp(num(custom.shiftTime, 0.22) * (1 - setupFor(car).shiftSpeed / 100), 0.08, 0.8)
    };
  }

  function setupFor(car) {
    const raw = car.setup && typeof car.setup === "object" ? car.setup : {};
    return { ecu:clamp(num(raw.ecu,0),-10,20), boost:clamp(num(raw.boost,0),-10,35),
      intake:clamp(num(raw.intake,0),-10,15), exhaust:clamp(num(raw.exhaust,0),-10,15),
      tires:clamp(num(raw.tires,0),-10,35), suspension:clamp(num(raw.suspension,0),-20,25),
      brakes:clamp(num(raw.brakes,0),-10,30), aero:clamp(num(raw.aero,0),-25,35),
      weight:clamp(num(raw.weight,0),0,25), finalDrive:clamp(num(raw.finalDrive,0),-10,15), tirePressure:clamp(num(raw.tirePressure,30),18,42), launchControl:clamp(num(raw.launchControl,3200),2500,6500), shiftSpeed:clamp(num(raw.shiftSpeed,0),-20,30) };
  }

  function torqueAt(rpm, car, setup, gearbox) {
    const engine = car.engine || {};
    const tune = car.engineTune && typeof car.engineTune === "object" ? car.engineTune : {};
    const ignition = clamp(num(tune.ignition, 0), -5, 15);
    const afr = clamp(num(tune.afr, 14.7), 10, 16);
    const boostPsi = clamp(num(tune.boostPsi, 0), 0, 30);
    const cam = clamp(num(tune.cam, 0), 0, 10);
    const installedParts = Array.isArray(car.aftermarket) ? car.aftermarket : [];
    const forced = /turbo|supercharg|過給/i.test(String(engine.type || "")) || engine.forcedInduction === true || installedParts.some(id => /turbo|supercharger/.test(String(id)));
    const targetAfr = forced && boostPsi > 0 ? 11.8 : 12.8;
    const afrFactor = clamp(1 - Math.abs(afr - targetAfr) * 0.012, 0.88, 1);
    const boostFactor = forced ? 1 + boostPsi * 0.018 : 1;
    const ignitionFactor = 1 + ignition * 0.003;
    const maxTorque = num(engine.torque, 180) * (1 + (setup.ecu + setup.boost + setup.intake * 0.5 + setup.exhaust * 0.35) / 100) * afrFactor * boostFactor * ignitionFactor;
    const peak = num(engine.peakTorqueRpm, 4200) + cam * 180;
    const redline = gearbox.redline;
    const low = clamp(0.78 + (rpm / Math.max(peak, 1)) * 0.22, 0.55, 1);
    const high = rpm <= peak ? 1 : clamp(1 - ((rpm - peak) / Math.max(1, redline - peak)) * (0.28 - cam * 0.012), 0.62, 1);
    const curveTorque = maxTorque * Math.min(low, high);
    const maxPowerKw = num(engine.power, 120) * PS_TO_KW * (1 + (setup.ecu + setup.boost + setup.intake * 0.5 + setup.exhaust * 0.35) / 100);
    const powerLimitedTorque = rpm > 500 ? maxPowerKw * 9549.3 / rpm : curveTorque;
    return Math.max(1, Math.min(curveTorque, powerLimitedTorque));
  }

  function vehicleConstants(car) {
    const setup = setupFor(car), gear = transmissionData(car);
    const mass = clamp(num(car.weight, 1300), 350, 5000) * (1 - clamp(setup.weight, 0, 25) / 100);
    const isAWD = String(car.drivetrain).toUpperCase().includes("4") || String(car.drivetrain).toUpperCase() === "AWD";
    const isRR = String(car.drivetrain).toUpperCase() === "RR";
    const pressureFactor = clamp(1.035 - Math.abs(setup.tirePressure - 30) * 0.0035, 0.94, 1.035);
    const mu = clamp((1.02 + setup.tires / 100) * pressureFactor, 0.65, 1.65);
    const tractionFactor = isAWD ? 1.0 : (isRR ? 0.91 : 0.78);
    const cdA = clamp(num(car.aero && car.aero.cdA, 0.72) * (1 - setup.aero / 180), 0.35, 1.25);
    const radius = clamp(num(car.tireRadius, 0.315), 0.15, 0.6);
    const rolling = clamp(num(car.rollingResistance, 0.014), 0.005, 0.04);
    const frontalDrag = 0.5 * AIR * cdA;
    return { setup, gear, mass, mu, tractionFactor, cdA, radius, rolling, frontalDrag, isAWD };
  }

  function simulateDistance(car, distanceM, options) {
    options = options || {};
    const c = vehicleConstants(car), gear = c.gear;
    const target = Math.max(1, num(distanceM, 400));
    const maxTime = num(options.maxTime, 180);
    let x = 0, v = 0, t = 0, rpm = 1100, gearIndex = 0, shiftRemaining = 0;
    let zeroTo100 = null, peakSpeed = 0, maxG = 0, lastGear = 0;
    const trace = options.trace ? [] : null;
    const launchRpm = clamp(num(options.launchRpm, num(car.setup && car.setup.launchControl, 3200)), 1200, gear.redline * 0.8);
    const launchBoost = num(options.launchBoost, 0.88);
    while (x < target && t < maxTime && v < 140) {
      const ratio = gear.ratios[Math.min(gearIndex, gear.ratios.length - 1)];
      const wheelRpm = v / (2 * Math.PI * c.radius) * 60;
      const coupledRpm = wheelRpm * ratio * gear.finalDrive;
      rpm = v < 1.5 && t < 1 ? Math.max(gear.idle, launchRpm - t * 900) : Math.max(gear.idle, coupledRpm);
      if (shiftRemaining > 0) shiftRemaining = Math.max(0, shiftRemaining - DT);
      if (shiftRemaining === 0 && rpm > gear.redline * 0.94 && gearIndex < gear.ratios.length - 1) {
        gearIndex++;
        shiftRemaining = gear.shiftTime;
      }
      const activeRatio = gear.ratios[Math.min(gearIndex, gear.ratios.length - 1)];
      const torque = torqueAt(rpm, car, c.setup, gear);
      const clutch = v < 3 ? launchBoost + (1 - launchBoost) * clamp(v / 3, 0, 1) : 1;
      const shiftFactor = shiftRemaining > 0 ? 0.12 : 1;
      const wheelForce = torque * activeRatio * (gear.finalDrive + c.setup.finalDrive * 0.04) * gear.efficiency * clutch * shiftFactor / c.radius;
      const tractionLimit = c.mass * G * c.mu * c.tractionFactor;
      const driveForce = Math.min(wheelForce, tractionLimit);
      const dragForce = c.frontalDrag * v * v;
      const rollingForce = c.mass * G * c.rolling;
      const acceleration = Math.max(-2, (driveForce - dragForce - rollingForce) / c.mass);
      const oldV = v;
      v = Math.max(0, v + acceleration * DT);
      x += ((oldV + v) * 0.5) * DT;
      t += DT;
      peakSpeed = Math.max(peakSpeed, v);
      maxG = Math.max(maxG, acceleration / G);
      if (zeroTo100 === null && v >= 100 / 3.6) zeroTo100 = t;
      lastGear = gearIndex + 1;
      if (trace && (Math.round(t * 10) % 5 === 0)) trace.push({ t:+t.toFixed(2), distance:+x.toFixed(1), speed:+(v*3.6).toFixed(1), rpm:Math.round(rpm), gear:lastGear });
      if (v < 0.05 && t > 3) break;
    }
    const complete = x >= target;
    return {
      distance: target, time: complete ? +t.toFixed(3) : null,
      reached: +Math.min(x, target).toFixed(2), complete,
      zeroTo100: zeroTo100 === null ? null : +zeroTo100.toFixed(3),
      trapSpeed: +(v * 3.6).toFixed(1), peakSpeed: +(peakSpeed * 3.6).toFixed(1),
      maxG: +maxG.toFixed(2), gearsUsed: lastGear, trace
    };
  }

  function estimate(car) {
    const c = vehicleConstants(car);
    const run100 = simulateDistance(car, 1000, { maxTime: 40 });
    const run400 = simulateDistance(car, 400, { maxTime: 90 });
    const power = num(car.engine && car.engine.power, 0) *
      (1 + (c.setup.ecu + c.setup.boost + c.setup.intake * 0.5 + c.setup.exhaust * 0.35) / 100);
    const pwrWeight = power / (c.mass / 1000);
    const pi = Math.max(0, Math.round(pwrWeight * 4.2 + c.mu * 65 + (run100.zeroTo100 ? (14 - run100.zeroTo100) * 8 : 0)));
    return { power:+power.toFixed(1), weight:+c.mass.toFixed(1), zeroTo100:run100.zeroTo100,
      quarterMile:run400.time, trapSpeed:run400.trapSpeed, maxG:run400.maxG,
      pi, class: pi<200?"E":pi<350?"D":pi<500?"C":pi<650?"B":pi<800?"A":pi<950?"S":"X" };
  }

  const api = { simulateDistance, estimate, vehicleConstants };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.MotorPhysics = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
