const http = require("http");
const crypto = require("crypto");
const { WebSocketServer, WebSocket } = require("ws");
const Physics = require("../js/physics.js");

const PORT = Number(process.env.PORT || 8080);
const rooms = new Map();
const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "content-type": "application/json" });
    return res.end(JSON.stringify({ ok: true, service: "motorsport-sandbox-match", rooms: rooms.size }));
  }
  res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
  res.end("MOTORSPORT SANDBOX match server is running. Connect with a WebSocket client.\n");
});
const wss = new WebSocketServer({ server, maxPayload: 64 * 1024 });
const send = (ws, type, data={}) => { if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ type, ...data })); };
const broadcast = (room, type, data={}) => room.players.forEach(p => send(p.ws, type, data));
const cleanName = value => String(value || "Driver").slice(0, 20).replace(/[<>]/g, "");
function makeCode() { return crypto.randomBytes(3).toString("hex").toUpperCase(); }
function publicRoom(room) {
  return { code: room.code, status: room.status, players: room.players.map(p => ({ name:p.name, ready:p.ready, hasVehicle:!!p.vehicle })) };
}
function leave(ws) {
  const room = ws.room;
  if (!room) return;
  room.players = room.players.filter(p => p.ws !== ws);
  ws.room = null;
  if (room.players.length === 0) rooms.delete(room.code);
  else {
    if (room.status !== "waiting") { room.status = "waiting"; room.players.forEach(p => p.ready = false); }
    broadcast(room, "room_update", { room: publicRoom(room), notice: "Opponent disconnected." });
  }
}
function startRace(room) {
  if (room.status !== "waiting" || room.players.length !== 2 || !room.players.every(p => p.ready && p.vehicle)) return;
  room.status = "countdown";
  const raceId = crypto.randomUUID();
  broadcast(room, "countdown", { raceId, seconds: 3, event: "DRAG_400M" });
  setTimeout(() => {
    if (!rooms.has(room.code) || room.status !== "countdown") return;
    room.status = "racing";
    const results = room.players.map(p => ({ name:p.name, vehicle:p.vehicle, result:Physics.simulateDistance(p.vehicle, 400, { maxTime:90 }) }));
    const valid = results.every(x => x.result.complete && Number.isFinite(x.result.time));
    if (!valid) {
      room.status = "waiting";
      room.players.forEach(p => p.ready = false);
      return broadcast(room, "race_error", { message:"One or more vehicles could not complete the server simulation." });
    }
    const ordered = results.slice().sort((a,b) => a.result.time - b.result.time);
    const winner = Math.abs(ordered[0].result.time - ordered[1].result.time) < 0.001 ? null : ordered[0].name;
    const payload = { raceId, event:"DRAG_400M", winner, results:results.map(x => ({
      name:x.name, vehicle:x.vehicle.manufacturer + " " + x.vehicle.name + " " + x.vehicle.grade,
      time:x.result.time, trapSpeed:x.result.trapSpeed, zeroTo100:x.result.zeroTo100,
      pi:Physics.estimate(x.vehicle).pi, class:Physics.estimate(x.vehicle).class
    })) };
    room.status = "waiting";
    room.players.forEach(p => p.ready = false);
    broadcast(room, "race_result", payload);
    broadcast(room, "room_update", { room:publicRoom(room) });
  }, 3000);
}
wss.on("connection", ws => {
  ws.id = crypto.randomUUID();
  send(ws, "connected", { clientId:ws.id, server:"MOTORSPORT SANDBOX MATCH SERVER", protocol:1 });
  ws.on("message", raw => {
    let msg;
    try { msg = JSON.parse(raw.toString()); } catch { return send(ws,"error",{message:"Invalid JSON message."}); }
    if (!msg || typeof msg.type !== "string") return send(ws,"error",{message:"Message type required."});
    if (msg.type === "heartbeat") return send(ws,"heartbeat_ack",{});
    if (msg.type === "create_room") {
      leave(ws);
      let code = makeCode(); while (rooms.has(code)) code = makeCode();
      const room = { code, status:"waiting", players:[{ws,name:cleanName(msg.name),ready:false,vehicle:null}] };
      rooms.set(code,room); ws.room = room;
      return send(ws,"room_created",{room:publicRoom(room)});
    }
    if (msg.type === "join_room") {
      leave(ws);
      const code = String(msg.code || "").toUpperCase().replace(/[^A-Z0-9]/g,"");
      const room = rooms.get(code);
      if (!room) return send(ws,"error",{message:"Room not found."});
      if (room.players.length >= 2 || room.status !== "waiting") return send(ws,"error",{message:"Room is full or currently racing."});
      const player = {ws,name:cleanName(msg.name),ready:false,vehicle:null};
      room.players.push(player); ws.room = room;
      send(ws,"joined_room",{room:publicRoom(room)});
      broadcast(room,"room_update",{room:publicRoom(room)});
      return;
    }
    const room = ws.room;
    if (!room) return send(ws,"error",{message:"Create or join a room first."});
    const player = room.players.find(p => p.ws === ws);
    if (!player) return send(ws,"error",{message:"Player session not found."});
    if (msg.type === "set_vehicle") {
      if (room.status !== "waiting") return send(ws,"error",{message:"Cannot change car during a race."});
      try {
        const vehicle = msg.vehicle;
        if (!vehicle || !vehicle.engine || !vehicle.manufacturer || !vehicle.name || !vehicle.grade) throw new Error("Vehicle data incomplete.");
        const power = Number(vehicle.engine.power), torque = Number(vehicle.engine.torque), weight = Number(vehicle.weight), displacement = Number(vehicle.engine.displacement);
        if (![power,torque,weight,displacement].every(Number.isFinite) || power < 1 || power > 2500 || torque < 1 || torque > 5000 || weight < 300 || weight > 5000 || displacement < 50 || displacement > 20000) throw new Error("Vehicle specifications are outside prototype safety limits.");
        if (JSON.stringify(vehicle).length > 12000) throw new Error("Vehicle data too large.");
        Physics.estimate(vehicle);
        player.vehicle = vehicle;
        player.ready = false;
        broadcast(room,"room_update",{room:publicRoom(room)});
      } catch(e) { send(ws,"error",{message:"Vehicle rejected: "+e.message}); }
      return;
    }
    if (msg.type === "ready") {
      if (room.status !== "waiting") return send(ws,"error",{message:"Room is not accepting ready status."});
      if (!player.vehicle) return send(ws,"error",{message:"Select and send a vehicle first."});
      player.ready = !!msg.ready;
      broadcast(room,"room_update",{room:publicRoom(room)});
      startRace(room);
      return;
    }
    if (msg.type === "leave_room") { leave(ws); return send(ws,"left_room",{}); }
    send(ws,"error",{message:"Unsupported message type."});
  });
  ws.on("close", () => leave(ws));
  ws.on("error", () => leave(ws));
});
server.listen(PORT, () => console.log("MOTORSPORT SANDBOX match server listening on :"+PORT));
