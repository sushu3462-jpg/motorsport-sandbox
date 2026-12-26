# Match server (prototype)

This is a separate Node.js WebSocket service. It is **not** hosted by GitHub Pages.

## Run locally

From the repository root:

```bash
npm install
npm start
```

The server listens on port 8080 by default. Health check: `http://localhost:8080/health`.

Open the GitHub Pages client (or `index.html` locally), select **ONLINE**, and connect to `ws://localhost:8080`. Both players connect to the same server, create/join the six-character room code, select a car, send the vehicle, then both press READY.

## Deploy as a separate web service

For a Node hosting provider such as Render:
1. Create a new Web Service connected to this repository.
2. Set the root directory to the repository root.
3. Build command: `npm install`.
4. Start command: `npm start`.
5. The provider must support persistent WebSocket connections and provide a public HTTPS/WSS endpoint.
6. Copy the service's secure WebSocket URL (usually `wss://...`) into the game's **ONLINE** connection field.

GitHub Pages serves the static game client only; it cannot run this Node process.

## Protocol

Client messages:
- `create_room`: create a two-player room.
- `join_room`: join by room code.
- `set_vehicle`: submit the selected vehicle JSON.
- `ready`: mark the player ready.
- `leave_room`: leave the room.

Server messages include `connected`, `room_created`, `joined_room`, `room_update`, `countdown`, `race_result`, and `error`.

## Prototype limitations / security

- Rooms are in memory and disappear when the process restarts.
- There are no accounts, authentication, persistent ratings, reconnect recovery, or anti-cheat audit logs yet.
- The server calculates race results itself, but this prototype accepts bounded client-submitted vehicle specifications. Do not use it for ranked competition or prizes. A production ranked mode must use a server-owned, versioned vehicle catalogue and validate tune legality server-side.
- Current event: 400 m drag race only.
- The physics model is a simplified 1D longitudinal model, not a validated tire/engine/track simulation.
