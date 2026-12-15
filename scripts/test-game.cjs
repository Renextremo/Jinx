/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS installs the TypeScript loader before loading the engine. */
/* Run the actual TypeScript game engine without a browser or extra packages.
   No tests write learned words or touch the player's browser save. */
const fs = require('node:fs');
const assert = require('node:assert/strict');
const { test } = require('node:test');
const ts = require('typescript');
for (const ext of ['.ts', '.tsx']) {
  require.extensions[ext] = (module, filename) => {
    const compiled = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
      fileName: filename,
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
    });
    module._compile(compiled.outputText, filename);
  };
}
globalThis.__jinxSaveTimer = true;
const { handle } = require('../app/lib/game/server.ts');
const { DEFAULT_LOOK, levelFor } = require('../app/lib/catalog.ts');
const { normalizeSave } = require('../app/lib/player.ts');
const { validAction } = require('../app/lib/game/validation.ts');
const words = require('../app/lib/words.ts');
const profile = { name: 'Test Frog', look: DEFAULT_LOOK, language: 'en' };
const token = (n) => `test-player-${String(n).padStart(16, '0')}`;
const reset = () => { globalThis.__jinx.rooms.clear(); globalThis.__jinx.queue = []; globalThis.__jinx.penalties.clear(); };
const view = (id, code, now) => handle(id, { type: 'view', code }, now).view;

test('damaged and retired saves recover without losing valid progress', () => {
  for (const value of [null, false, [], 'broken', { history: {}, owned: null, settings: null, stats: null, xp: Infinity }]) {
    const save = normalizeSave(value);
    assert.equal(levelFor(save.xp).level, 1);
    assert.ok(Array.isArray(save.history));
    assert.equal(save.look.skin, DEFAULT_LOOK.skin);
  }
  const save = normalizeSave({ name: 'Frog', xp: 450, flies: 70, look: { skin: 'deleted-skin' }, frame: 'deleted-frame' });
  assert.equal(save.xp, 450);
  assert.equal(save.flies, 70);
  assert.equal(save.look.skin, DEFAULT_LOOK.skin);
});

test('rejects malformed requests before they reach the engine', () => {
  for (const action of [null, [], {}, { type: 'invented' }, { type: 'create' }, { type: 'create', profile: null }, { type: 'submit', code: 'ABCDE', word: {} }, { type: 'settings', code: 'ABCDE', settings: null }, { type: 'seat', code: 'ABCDE', seat: NaN }]) assert.equal(validAction(action), false);
  assert.equal(validAction({ type: 'create', profile }), true);
  assert.equal(validAction({ type: 'settings', code: 'ABCDE', settings: { maxTeams: 8 } }), true);
});

test('a delayed heartbeat does not delete its own lobby or mark its sender away', () => {
  reset();
  const id = token(1), now = 100000;
  const { code } = handle(id, { type: 'create', profile }, now);
  handle(id, { type: 'settings', code, settings: { mode: 'duo', isPublic: false } }, now);
  assert.equal(view(id, code, now + 20000).players.length, 1);
  handle(id, { type: 'settings', code, settings: { isPublic: true } }, now + 20001);
  let room = view(id, code, now + 30000);
  assert.equal(room.players.length, 2);
  handle(id, { type: 'start', code }, now + 30001);
  room = view(id, code, now + 80000);
  assert.equal(room.players.find((p) => p.id === room.you).away, false);
});

test('secret words stay secret until both humans submit, then rematch works', () => {
  reset();
  const a = token(1), b = token(2), now = 200000;
  const { code } = handle(a, { type: 'create', profile }, now);
  handle(a, { type: 'settings', code, settings: { mode: 'duo' } }, now);
  handle(b, { type: 'join', code, profile }, now);
  handle(a, { type: 'start', code }, now);
  let room = view(a, code, now + 5001);
  assert.equal(room.phase, 'play');
  handle(a, { type: 'submit', code, word: 'water' }, now + 5100);
  const other = view(b, code, now + 5200);
  assert.equal(other.teams[0].yourWord, null);
  assert.equal(other.teams[0].attempts.length, 0);
  room = handle(b, { type: 'submit', code, word: 'water' }, now + 5300).view;
  assert.equal(room.teams[0].attempts[0].jinx, true);
  for (let at = now + 10000; at <= now + 200000 && room.phase !== 'done'; at += 10000) {
    view(a, code, at); room = view(b, code, at);
  }
  assert.equal(room.phase, 'done');
  assert.ok(room.teams[0].rewards);
  room = handle(a, { type: 'again', code }, now + 210000).view;
  assert.equal(room.phase, 'lobby');
  assert.equal(room.teams.length, 0);
});

test('ranked bots finish all three stages and replay creates a fresh game', () => {
  reset();
  const id = token(1), now = 400000;
  const queued = handle(id, { type: 'queue', mode: 'bots', profile }, now).queue;
  const code = queued.roomCode;
  let room = view(id, code, now);
  assert.equal(room.players.length, 16);
  for (let at = now + 5000; at < now + 500000 && room.phase !== 'done'; at += 5000) {
    room = view(id, code, at);
    const mine = room.teams.find((team) => team.members.includes(room.you));
    if (['play', 'overtime'].includes(room.phase) && mine.status === 'playing' && !mine.yourWord) {
      const used = mine.attempts.filter((a) => a.chain === mine.chain).flatMap((a) => Object.values(a.words));
      const previous = mine.attempts.filter((a) => a.chain === mine.chain).at(-1);
      const word = words.botPick(previous ? Object.values(previous.words) : [], used, 'en', 1, () => 0).text;
      room = handle(id, { type: 'submit', code, word }, at + 1).view;
    }
    if (room.canSkip) room = handle(id, { type: 'skip', code }, at + 2).view;
  }
  assert.equal(room.phase, 'done');
  assert.equal(room.stages.length, 3);
  assert.ok(room.stages.at(-1).matches[0].winner);
  const next = handle(id, { type: 'queue', mode: 'bots', profile }, now + 510000).queue;
  assert.notEqual(next.roomCode, code);
});

test('real-player queue never fills with bots; departures allow the abandoned teammate to leave', () => {
  reset();
  const now = 1000000;
  for (let i = 0; i < 15; i++) assert.equal(handle(token(i), { type: 'queue', mode: 'players', profile }, now).queue.roomCode, null);
  const queued = handle(token(15), { type: 'queue', mode: 'players', profile }, now).queue;
  assert.ok(queued.roomCode);
  const code = queued.roomCode;
  const room = view(token(0), code, now + 1);
  assert.equal(room.players.filter((p) => p.bot).length, 0);
  const mate = room.teams.find((team) => team.members.includes(room.you)).members.find((id) => id !== room.you);
  handle(token(0), { type: 'leave', code }, now + 2);
  assert.throws(() => view(token(0), code, now + 3), (error) => error.key === 'error.notInRoom');
  const mateToken = globalThis.__jinx.rooms.get(code).players.get(mate).token;
  const mateView = view(mateToken, code, now + 4);
  assert.equal(mateView.leaveCost, 'free');
  assert.equal(mateView.teammateLeft, true);
  assert.equal(handle(token(0), { type: 'standing' }, now + 4).standing.strikes, 1);
});

test('server autocorrection fixes typos and never rewrites offensive input into an allowed word', () => {
  reset();
  const a = token(1), b = token(2), now = 2000000;
  const { code } = handle(a, { type: 'create', profile }, now);
  handle(a, { type: 'settings', code, settings: { mode: 'duo' } }, now);
  handle(b, { type: 'join', code, profile }, now);
  handle(a, { type: 'start', code }, now);
  view(a, code, now + 5001);
  assert.throws(() => handle(a, { type: 'submit', code, word: 'knee gers', autocorrect: true }, now + 5100), (error) => error.key === 'game.errRude');
  const room = handle(a, { type: 'submit', code, word: 'pizzza', autocorrect: true }, now + 5200).view;
  assert.equal(room.teams[0].yourWord, 'pizza');
});

test('known difficult clue pairs produce useful connections', () => {
  for (const [clues, answers] of [[['fire', 'ice'], ['melt', 'melting']], [['animal', 'pearl'], ['oyster', 'clam']], [['water', 'dragon'], ['sea serpent', 'water dragon']]]) {
    const choice = words.botPick(clues, clues, 'en', 1, () => 0).text.toLowerCase();
    assert.ok(answers.includes(choice), `${clues.join(' + ')} -> ${choice}`);
  }
  assert.equal(words.checkWord('knee gers', []), 'game.errRude');
  for (const word of ['class', 'grass', 'oyster', 'melt', 'trampoline']) assert.equal(words.checkWord(word, []), null, word);
});

test('casual room list, joining a game in progress to watch, and a seat next game', () => {
  reset();
  const host = token(41), late = token(42), now = 500000;
  const { code } = handle(host, { type: 'create', profile: { ...profile, name: 'Hosty' } }, now);
  // Private rooms are not listed; public ones are, named after the host.
  handle(host, { type: 'settings', code, settings: { isPublic: false } }, now);
  assert.equal(handle(late, { type: 'pond' }, now).pond.rooms.length, 0);
  handle(host, { type: 'settings', code, settings: { mode: 'duo', isPublic: true } }, now);
  let rooms = handle(late, { type: 'pond' }, now + 10).pond.rooms;
  assert.equal(rooms.length, 1);
  assert.equal(rooms[0].host, 'Hosty');
  assert.equal(rooms[0].status, 'lobby');
  // A stranger bot fills the empty seat, and the game starts.
  view(host, code, now + 20000);
  handle(host, { type: 'start', code }, now + 20001);
  rooms = handle(late, { type: 'pond' }, now + 20002).pond.rooms;
  assert.equal(rooms[0].status, 'playing');
  assert.equal(rooms[0].players, 1); // bots are not counted
  // Joining mid-game: you are in the room, but only watching.
  let watched = handle(late, { type: 'join', code, profile: { ...profile, name: 'Late' } }, now + 20003).view;
  assert.ok(watched.you);
  assert.ok(!watched.seats.includes(watched.you));
  assert.ok(!watched.teams.some((team) => team.members.includes(watched.you)));
  // Play out the game, keeping both people checking in.
  let t = now + 20003;
  let room = view(host, code, t);
  while (room.phase !== 'done' && t < now + 2000000) {
    t += 5000;
    view(late, code, t);
    room = view(host, code, t);
  }
  assert.equal(room.phase, 'done');
  // Next game: the watcher takes the bot's seat.
  handle(host, { type: 'again', code }, t + 1);
  watched = view(late, code, t + 2);
  assert.equal(watched.phase, 'lobby');
  assert.ok(watched.seats.includes(watched.you));
});

test('leaving and joining again does not make copies of you', () => {
  reset();
  const host = token(61), guest = token(62), now = 700000;
  const { code } = handle(host, { type: 'create', profile }, now);
  handle(host, { type: 'settings', code, settings: { mode: 'duo', isPublic: true } }, now);
  view(host, code, now + 20000);
  handle(host, { type: 'start', code }, now + 20001);
  for (let i = 0; i < 3; i++) {
    handle(guest, { type: 'join', code, profile }, now + 20010 + i * 10);
    handle(guest, { type: 'join', code, profile }, now + 20011 + i * 10); // a double request
    handle(guest, { type: 'leave', code }, now + 20012 + i * 10);
  }
  handle(guest, { type: 'join', code, profile }, now + 20100);
  const listed = handle(guest, { type: 'pond' }, now + 20101).pond.rooms[0];
  assert.equal(listed.players, 1); // the host
  assert.equal(listed.watchers, 1); // one guest, not three copies
});

test('a full room lets you in to watch, and you can sit when a seat opens', () => {
  reset();
  const a = token(71), b = token(72), c = token(73), now = 800000;
  const { code } = handle(a, { type: 'create', profile }, now);
  handle(a, { type: 'settings', code, settings: { mode: 'duo' } }, now);
  handle(b, { type: 'join', code, profile }, now + 1);
  const late = handle(c, { type: 'join', code, profile }, now + 2).view; // both seats taken by people
  assert.ok(!late.seats.includes(late.you));
  handle(b, { type: 'leave', code }, now + 3);
  const free = view(c, code, now + 4).seats.indexOf(null);
  const seated = handle(c, { type: 'seat', code, seat: free }, now + 5).view;
  assert.ok(seated.seats.includes(seated.you));
});

test('the team that is out-jinxed is out on the spot and may leave for free', () => {
  reset();
  const [a1, a2, b1, b2] = [81, 82, 83, 84].map(token);
  const now = 1_200_000;
  const { code } = handle(a1, { type: 'create', profile }, now);
  handle(a1, { type: 'settings', code, settings: { mode: 'tournament', maxTeams: 2, isPublic: false } }, now);
  for (const id of [a2, b1, b2]) handle(id, { type: 'join', code, profile }, now + 1);
  handle(a1, { type: 'start', code }, now + 2);
  let t = now + 2;
  let room = view(a1, code, t);
  while (room.phase !== 'play') { t += 1000; room = view(a1, code, t); }
  const teamOf = (r) => r.teams.find((team) => team.members.includes(r.you));
  // Both players of one team say the same word: a Jinx.
  const jinxer = teamOf(room);
  const mates = [a1, a2, b1, b2].filter((id) => jinxer.members.includes(view(id, code, t).you));
  for (const id of mates) handle(id, { type: 'submit', code, word: 'moon' }, t + 10);
  // The other team is now out, while the round is still on.
  const loser = [a1, a2, b1, b2].find((id) => !mates.includes(id));
  const seen = view(loser, code, t + 20);
  assert.equal(seen.phase, 'play');
  assert.equal(teamOf(seen).status, 'out');
  assert.equal(seen.leaveCost, 'free');
});
