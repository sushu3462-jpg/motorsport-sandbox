# MOTORSPORT SANDBOX

A browser-based vehicle tuning and racing sandbox. Vehicle definitions are imported as JSON so the game and vehicle data can grow independently.

## Current build: 0.1.0

Open `index.html` in a modern browser (or enable GitHub Pages) to run the local prototype.

### Available now
- Garage with persistent browser-local vehicle data
- JSON import/export for one vehicle or an array of vehicles
- Vehicle JSON generator
- Setup tuning controls (ECU, engine tune, intake, exhaust, tires, suspension, brakes, aero, weight reduction, final drive)
- Estimated performance index and E–X class assignment
- Local CPU race presentation and local rating / win-loss tracking
- Duplicate ID import updates the existing vehicle instead of creating a duplicate

### Important limitations
- Race performance and results are simplified gameplay estimates, not validated vehicle physics or real-world test data.
- Garage and results are stored in the current browser's localStorage. They do not sync between devices.
- Online multiplayer is **not active** in this build. Real online play requires an authoritative match service, room/lobby transport, server-side result validation, and persistent player accounts/ratings. The matchmaking screen currently documents the intended fairness rules; it does not connect players.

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

Optional fields: `id`, `model`, `market`, `transmission`, `fuel`, `notes`, `source`, and `setup`.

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
1. Modular vehicle schema, data validation, and data packs
2. More detailed drivetrain, engine, gearbox, tire, suspension, and aero simulation
3. Consistent race timing and telemetry
4. Skill-based matchmaking with streak protection and class-aware queues
5. Online lobbies, room codes, reconnect handling, and authoritative race results
6. Persistent accounts, rating history, leaderboards, and anti-cheat validation

## Project principles
- Keep vehicle data separate from game code.
- Prefer real production specifications and traceable sources.
- Never inflate the vehicle count with color-only duplicates.
- Keep class competition fair; raw horsepower alone must not determine class.
- Clearly distinguish measured/specification data from game estimates.
