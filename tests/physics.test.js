const test = require("node:test");
const assert = require("node:assert/strict");
const Physics = require("../js/physics.js");

const baseCar = {
  manufacturer: "Test", name: "Coupe", grade: "Base", year: 2020,
  engine: { type: "2.0T", displacement: 1998, power: 220, torque: 350, peakTorqueRpm: 3000 },
  weight: 1450, drivetrain: "FR", transmission: "6MT"
};

test("400 m simulation reaches the finish and returns finite timing", () => {
  const result = Physics.simulateDistance(baseCar, 400);
  assert.equal(result.complete, true);
  assert.ok(Number.isFinite(result.time) && result.time > 0);
  assert.ok(Number.isFinite(result.trapSpeed) && result.trapSpeed > 0);
});

test("higher engine output improves the same vehicle's 400 m time", () => {
  const stronger = structuredClone(baseCar);
  stronger.engine.power *= 1.25;
  stronger.engine.torque *= 1.15;
  const stockTime = Physics.simulateDistance(baseCar, 400).time;
  const tunedTime = Physics.simulateDistance(stronger, 400).time;
  assert.ok(tunedTime < stockTime, `expected tuned ${tunedTime}s < stock ${stockTime}s`);
});

test("weight reduction improves or maintains 400 m time", () => {
  const lighter = structuredClone(baseCar);
  lighter.weight *= 0.9;
  const stockTime = Physics.simulateDistance(baseCar, 400).time;
  const lightTime = Physics.simulateDistance(lighter, 400).time;
  assert.ok(lightTime <= stockTime);
});

test("estimate returns a valid provisional class and PI", () => {
  const estimate = Physics.estimate(baseCar);
  assert.ok(Number.isFinite(estimate.pi) && estimate.pi >= 0);
  assert.ok(["E","D","C","B","A","S","X"].includes(estimate.class));
});
