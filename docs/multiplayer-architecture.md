# Online Multiplayer Architecture

Online multiplayer is a planned milestone, not enabled in build 0.1.0.

## Required components

- **Client:** garage, setup editor, rendering, input collection, telemetry display.
- **Lobby / matchmaking service:** creates rooms, queues players by class and rating, avoids repeated pairings, expands rating range gradually when queue time grows.
- **Authoritative race server:** owns the race clock and simulation state. Clients send control inputs; clients do not submit final times or declare winners.
- **Persistence:** player profiles, rating history, vehicle ownership/imports, race results, disconnect records.
- **Validation:** server validates vehicle specs, legal tune ranges, class limits, race inputs, and result consistency.

## Fair-match rules

1. Match within the same event class and compatible vehicle PI band.
2. Start with a narrow rating window; widen it gradually while waiting.
3. After repeated wins, prioritize opponents with higher rating or PI.
4. After repeated losses, prioritize opponents closer to the player's demonstrated performance.
5. Avoid immediate rematches when other opponents are available.
6. Apply rating changes based on expected outcome and opponent rating, not only win/loss.
7. Keep unrestricted sandbox sessions separate from ranked class queues.

## Suggested room lifecycle

`queued -> room-created -> ready-check -> countdown -> racing -> result-verified -> rating-updated`

A disconnect should not automatically award a win until the server applies a defined reconnect/grace-period policy.

## Security rules

- Never trust client-submitted race duration, finish position, speed, or rating delta.
- Server owns the simulation timestep and race completion decision.
- Validate every vehicle definition and tuning value before a ranked session.
- Keep ranked and unrestricted sandbox rules separate.
- Log enough deterministic inputs and checkpoints to investigate suspicious results.

## Deployment decision

The production transport and hosting provider still need to be selected. A static GitHub Pages deployment can host the client, but it cannot by itself run authoritative multiplayer sessions. A separate server deployment is required.
