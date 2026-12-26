const test = require("node:test");
const assert = require("node:assert/strict");
const Lab = require("../js/aftermarket.js");
const Physics = require("../js/physics.js");

const car = {
  manufacturer:"Test", name:"Coupe", grade:"Base", year:2020,
  engine:{type:"2.0T",displacement:1998,power:220,torque:350,peakTorqueRpm:3000},
  weight:1450,drivetrain:"FR",transmission:"6MT",setup:{},aftermarket:[]
};

test("catalog contains detailed aftermarket choices across major systems",()=>{
  const parts=Lab.getParts();
  assert.ok(parts.length>=30);
  assert.ok(new Set(parts.map(p=>p.cat)).size>=8);
});

test("installing a turbo changes effective power and weight without mutating garage base car",()=>{
  const before=structuredClone(car);
  const modified=Lab.apply({...car,aftermarket:["turbo_small","intercooler"]});
  assert.ok(modified.engine.power>car.engine.power);
  assert.ok(modified.weight>car.weight);
  assert.deepEqual(car,before);
});

test("installed parts improve game estimate and are reflected in simulation input",()=>{
  const stock=Physics.estimate(Lab.apply(car));
  const tuned=Physics.estimate(Lab.apply({...car,aftermarket:["turbo_small","street_tire","forged_wheel"]}));
  assert.ok(tuned.power>stock.power);
  assert.ok(tuned.weight<stock.weight+20);
  assert.ok(tuned.pi>stock.pi);
});

test("unknown part IDs are safely ignored",()=>{
  const modified=Lab.apply({...car,aftermarket:["not-a-real-part"]});
  assert.equal(modified.engine.power,car.engine.power);
  assert.equal(modified.weight,car.weight);
});
