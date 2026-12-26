# MOTORSPORT SANDBOX

A browser-based vehicle tuning and racing sandbox. Vehicle definitions are imported as JSON so the game and vehicle data can grow independently.

## Current build: 0.2.0

Open `index.html` in a modern browser (or enable GitHub Pages) to run the local prototype.

### Available now
- Garage with persistent browser-local vehicle data
- JSON import/export for one vehicle or an array of vehicles
- Vehicle JSON generator
- Setup tuning controls (ECU, engine tune, intake, exhaust, tires, suspension, brakes, aero, weight reduction, final drive)
- 1D longitudinal physics: torque curve, gearing, shift interruption, drivetrain efficiency, traction limit, rolling resistance, and aerodynamic drag
- Estimated 0–100 km/h, 400 m time, trap speed, and E–X class assignment
- Local CPU races for 400 m, 3 km sprint, and 3-lap-style 12 km distance events
- WebSocket room prototype for two-player server-calculated 400 m drag races
- Automated physics tests via `npm test`
- Duplicate ID import updates the existing vehicle instead of creating a duplicate

### Important limitations
- Race performance and results are simplified gameplay estimates, not validated vehicle physics or real-world test data.
- Garage and results are stored in the current browser's localStorage. They do not sync between devices.
- Online rooms are now implemented as a separate Node.js WebSocket prototype in `server/`. It must be deployed separately from GitHub Pages. Rooms are in-memory and the server calculates 400 m results, but there are no accounts, persistent ratings, reconnect recovery, or production anti-cheat controls yet. See `server/README.md`.

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a modern desktop or mobile browser.
3. Use **JSON GENERATOR** to create a vehicle, or **DATA / IMPORT** to paste vehicle JSON.

## Vehicle JSON format

```json
{
  "id": "nissan_serena_c27_2019_highway_star",
  "manufacturer": "Nissan",
  "name": "Serena",
  "year": 2019,
  "grade": "Highway Star",
  "model": "C27",
  "market": "Japan",
  "engine": {
    "type": "MR20DD",
    "displacement": 1997,
    "power": 150,
    "torque": 200
  },
  "weight": 1650,
  "drivetrain": "FF",
  "transmission": "CVT",
  "fuel": "Petrol"
}
```

Required fields: `manufacturer`, `name`, `year`, `grade`, `engine.type`, `engine.displacement`, `engine.power`, `engine.torque`, `weight`, and `drivetrain`.

Optional fields: `id`, `model`, `market`, `transmission`, `fuel`, `notes`, `source`, `setup`, `redline`, `tireRadius`, `rollingResistance`, and `aero`. The physics engine also accepts `engine.peakTorqueRpm` and object-form transmission data with gear ratios, final drive, efficiency, redline, and shift time.

You can import a single object or an array of objects. Use a unique, stable `id` for each distinct real-world specification. Do not create separate vehicle entries for paint colors alone.

## Class bands (prototype PI)
| Class | PI |
|---|---:|
| E | 0–199 |
| D | 200–349 |
| C | 350–499 |
| B | 500–649 |
| A | 650–799 |
| S | 800–949 |
| X | 950+ |

Class PI thresholds are provisional and will be calibrated as the physics and vehicle database mature.

## Roadmap
1. Modular vehicle schema, data validation, and data packs — initial version in place
2. Longitudinal vehicle physics and race telemetry — initial version in place; requires calibration
3. Online WebSocket rooms and server-calculated drag results — prototype in place
4. Shared server-owned vehicle catalogue and ranked tune validation
5. Reconnect handling, player accounts, persistent ratings, and leaderboards
6. More complete tire, suspension, braking, cornering, and circuit simulation

## Project principles
- Keep vehicle data separate from game code.
- Prefer real production specifications and traceable sources.
- Never inflate the vehicle count with color-only duplicates.
- Keep class competition fair; raw horsepower alone must not determine class.
- Clearly distinguish measured/specification data from game estimates.

## AFTERMARKET LAB (build 0.4.0)

The TUNING page includes a first aftermarket-parts catalog with 36 selectable items across ECU, forced induction, intake, exhaust, engine internals, drivetrain, suspension, brakes, tires/wheels, cooling, aero and weight reduction. Parts are stored per vehicle in local garage data. The provisional performance model applies installed part modifiers to engine output, vehicle mass and grip/aero setup; local race estimates and the vehicle payload sent to online rooms use the modified specification. This is a gameplay model, not a verified real-world fitment database or dyno prediction. The current catalog uses fictional in-game brands and prices; exact real manufacturer part numbers and vehicle-specific fitment are future work.
