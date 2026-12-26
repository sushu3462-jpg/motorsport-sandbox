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

## Deploy on Render (recommended for the prototype)

A root-level `render.yaml` Blueprint is included. It defines the Node.js WebSocket service in the Singapore region, uses the free plan, runs `npm install` / `npm start`, and checks `/health`.

1. Sign in to [Render](https://render.com/).
2. Choose **New → Blueprint** and connect the GitHub repository `sushu3462-jpg/motorsport-sandbox`.
3. Review the `motorsport-sandbox-match` service from `render.yaml`, then create/apply it.
4. Wait for the first deploy to finish. Open the service page and copy its public hostname, for example `https://YOUR-SERVICE.onrender.com`.
5. In the game **ONLINE** tab, enter the matching secure WebSocket address: `wss://YOUR-SERVICE.onrender.com`, then press **CONNECT** once.

The game remembers this URL in that browser and attempts to reconnect automatically on later visits. Both players must use the same WSS address. The service redeploys automatically when changes are pushed to `main`.

### Free-plan behavior

Render's free web services can sleep after 15 minutes without traffic and may take about a minute to wake. The game sends a small heartbeat while connected, but a sleeping service can still require a wake-up on the next connection. Free instances can restart, and rooms are memory-only, so an active room is lost if the server restarts. See [Render's free instance limits](https://render.com/docs/free).

GitHub Pages serves the static game client only; it cannot run this Node process.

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
