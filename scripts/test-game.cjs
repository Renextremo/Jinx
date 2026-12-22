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

test('ranked fills with computer frogs nobody can spot, finishes all three stages, and replay creates a fresh game', () => {
  reset();
  const id = token(1), now = 400000;
  const queued = handle(id, { type: 'queue', profile }, now).queue;
  const code = queued.roomCode;
  let room = view(id, code, now);
  assert.equal(room.players.length, 16);
  // Nothing in what the player receives says who is a computer frog.
  assert.ok(room.players.every((player) => player.bot === false));
  assert.equal('vsBots' in room, false);
  assert.ok(!room.players.some((player) => ['Ribbit', 'Croaky', 'Toadie', 'Sapito'].includes(player.name)));
  for (let at = now + 5000; at < now + 3000000 && room.phase !== 'done'; at += 5000) {
    room = view(id, code, at);
    const mine = room.teams.find((team) => team.members.includes(room.you));
    if (['play', 'overtime'].includes(room.phase) && mine.status === 'playing' && !mine.yourWord) {
      const used = mine.attempts.filter((a) => a.chain === mine.chain).flatMap((a) => Object.values(a.words));
      const previous = mine.attempts.filter((a) => a.chain === mine.chain).at(-1);
      const word = words.botPick(previous ? Object.values(previous.words) : [], used, 'en', 1, () => 0).text;
      room = handle(id, { type: 'submit', code, word }, at + 1).view;
    }
    assert.equal(room.canSkip, false);
  }
  assert.equal(room.phase, 'done');
  assert.equal(room.stages.length, 3);
  assert.ok(room.stages.at(-1).matches[0].winner);
  const next = handle(id, { type: 'queue', profile }, now + 3010000).queue;
  assert.notEqual(next.roomCode, code);
});

test('while waiting for players, 16 real frogs get a match without computer frogs; departures allow the abandoned teammate to leave', () => {
  reset();
  globalThis.__jinxFillMs = 60000; // as it will be once the game is public
  const now = 1000000;
  for (let i = 0; i < 15; i++) assert.equal(handle(token(i), { type: 'queue', profile }, now).queue.roomCode, null);
  const queued = handle(token(15), { type: 'queue', profile }, now).queue;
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
  // Someone who waits too long gets computer frogs in the empty seats.
  const alone = handle(token(20), { type: 'queue', profile }, now + 10).queue;
  assert.equal(alone.roomCode, null);
  let later = alone;
  for (let at = now + 5010; at <= now + 60010; at += 5000) later = handle(token(20), { type: 'queue', profile }, at).queue; // checking in, like the search screen
  assert.ok(later.roomCode);
  delete globalThis.__jinxFillMs;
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

test('autocorrection drops stray symbols, and only when it is switched on', () => {
  for (const [typed, fixed] of [['grease]', 'grease'], ['[grease', 'grease'], ['gre]ase', 'grease'], ['grease1', 'grease'], ['árbol.', 'árbol'], ['ice-cream!', 'ice-cream'], ['hot  dog?', 'hot dog'], ['rock\u2019n roll', "rock'n roll"], ['h3llo', 'h3llo'], ['!!', '']])
    assert.equal(words.dropSymbols(typed), fixed, typed);

  reset();
  const a = token(1), b = token(2), now = 2000000;
  const { code } = handle(a, { type: 'create', profile }, now);
  handle(a, { type: 'settings', code, settings: { mode: 'duo' } }, now);
  handle(b, { type: 'join', code, profile }, now);
  handle(a, { type: 'start', code }, now);
  view(a, code, now + 5001);
  const submit = (word, autocorrect) => handle(a, { type: 'submit', code, word, autocorrect }, now + 5100);
  assert.throws(() => submit('grease]', false), (error) => error.key === 'game.errLetters');
  assert.throws(() => submit('!!', true), (error) => error.key === 'game.errLetters');
  assert.throws(() => submit('sh]it', true), (error) => error.key === 'game.errRude');
  assert.equal(submit('grease]', true).view.teams[0].yourWord, 'grease');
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

/* A private 2v2 tournament (just a final) with four real players, already in
   its round. `jinx(side, word, at)` makes one of the teams Jinx. */
function twoTeams() {
  reset();
  const ids = [81, 82, 83, 84].map(token);
  const now = 1_200_000;
  const { code } = handle(ids[0], { type: 'create', profile }, now);
  handle(ids[0], { type: 'settings', code, settings: { mode: 'tournament', maxTeams: 2, isPublic: false } }, now);
  for (const id of ids.slice(1)) handle(id, { type: 'join', code, profile }, now + 1);
  handle(ids[0], { type: 'start', code }, now + 2);
  const everyone = (at) => ids.map((id) => view(id, code, at));
  let start = now + 2;
  while (everyone(start)[0].phase !== 'play') start += 1000;
  const teamOf = (room) => room.teams.find((team) => team.members.includes(room.you));
  const first = teamOf(view(ids[0], code, start)).id;
  const sides = [ids.filter((id) => teamOf(view(id, code, start)).id === first), ids.filter((id) => teamOf(view(id, code, start)).id !== first)];
  const jinx = (side, word, at) => { for (const id of sides[side]) handle(id, { type: 'submit', code, word }, at); };
  // One try that misses: each teammate says a different word.
  const say = (side, a, b, at) => [a, b].forEach((word, i) => handle(sides[side][i], { type: 'submit', code, word }, at));
  // Everybody keeps checking in until the phase changes.
  const until = (phase, from) => { let at = from; while (everyone(at)[0].phase !== phase) { at += 1000; assert.ok(at < from + 400000, phase); } return at; };
  return { code, sides, start, jinx, say, until, see: (side, at) => { const room = view(sides[side][0], code, at); return { room, team: teamOf(room), match: room.stages[0].matches[0] }; } };
}

test('nobody is out before the round ends, and more Jinxes beats a faster first Jinx', () => {
  const game = twoTeams();
  game.jinx(0, 'moon', game.start + 1000);
  for (const side of [0, 1]) {
    const seen = game.see(side, game.start + 1100);
    assert.equal(seen.room.phase, 'play');
    assert.equal(seen.team.status, 'playing');
    assert.equal(seen.match.winner, null);
    assert.equal(seen.room.leaveCost, 'game');
  }
  // The slower team still plays, and makes two.
  game.jinx(1, 'sun', game.start + 5000);
  game.jinx(1, 'star', game.start + 9000);
  const end = game.until('tally', game.start + 9000);
  const [lost, won] = [game.see(0, end), game.see(1, end)];
  assert.equal(won.match.winner, won.team.id);
  assert.equal(won.match.reason, 'more');
  assert.equal(lost.team.status, 'out');
  // Rewards wait until the results have been shown.
  assert.equal(won.team.rewards, null);
  const done = game.until('done', end);
  assert.equal(game.see(1, done).team.placement, 1);
  assert.equal(game.see(0, done).team.placement, 2);
  assert.ok(game.see(0, done).team.rewards);
});

test('with the same number of Jinxes, the team that Jinxed first passes', () => {
  const game = twoTeams();
  game.jinx(1, 'moon', game.start + 2000);
  game.jinx(0, 'sun', game.start + 3000);
  game.jinx(0, 'star', game.start + 6000);
  game.jinx(1, 'tree', game.start + 20000);
  const { match, team } = game.see(1, game.until('tally', game.start + 20000));
  assert.equal(match.winner, team.id);
  assert.equal(match.reason, 'faster');
});

test('the same number of Jinxes: fewer tries beats a faster first Jinx', () => {
  const game = twoTeams();
  game.say(0, 'moon', 'pizza', game.start + 1000);
  game.jinx(0, 'sun', game.start + 5000); // first, but it took two tries
  game.jinx(1, 'tree', game.start + 20000);
  game.say(1, 'dog', 'shoe', game.start + 25000); // tries after the last Jinx are free
  game.say(1, 'sea', 'sock', game.start + 29000);
  const { match, team } = game.see(1, game.until('tally', game.start + 29000));
  assert.equal(match.winner, team.id);
  assert.equal(match.reason, 'fewerTries');
});

test('nobody Jinxes, not even in overtime: warm is 1 point, hot is 2, more points passes', () => {
  const { pointsIn, tallyPlan } = require('../app/lib/game/tally.ts');
  const play = (round, overtime) => {
    const game = twoTeams();
    round(game);
    const over = game.until('overtime', game.until('tally', game.start + 30000));
    overtime(game, over);
    const end = game.until('tally', over + 5000);
    const seen = [game.see(0, end), game.see(1, end)];
    // The results last exactly as long as their steps need.
    const teams = seen[0].match.teams.map((id) => seen[0].room.teams.find((team) => team.id === id));
    const plan = tallyPlan(seen[0].match.reason, teams);
    assert.equal(seen[0].room.phaseEndsAt - seen[0].room.tallyStartedAt, plan.total);
    assert.ok(plan.verdictAt + 3000 < plan.total);
    const done = game.until('done', end);
    assert.equal(seen.filter((side) => side.match.winner === side.team.id).length, 1);
    assert.ok(game.see(0, done).team.rewards);
    return { match: seen[0].match, won: seen.findIndex((side) => side.match.winner === side.team.id), points: seen.map((side) => pointsIn(side.team.attempts).points) };
  };
  const none = () => {};
  // Links made in overtime count too.
  const more = play((g) => g.say(0, 'dog', 'cat', g.start + 3000), (g, at) => { g.say(1, 'dog', 'cat', at + 2000); g.say(1, 'moon', 'sun', at + 5000); });
  assert.deepEqual([more.match.reason, more.won, more.points], ['points', 1, [2, 4]]);
  const same = play((g) => { g.say(1, 'dog', 'cat', g.start + 3000); g.say(0, 'dog', 'cat', g.start + 9000); }, none);
  assert.deepEqual([same.match.reason, same.won], ['pointsFirst', 1]);
  const cold = play((g) => g.say(0, 'pizza', 'sock', g.start + 9000), none);
  assert.deepEqual([cold.match.reason, cold.won, cold.points], ['wordsFirst', 0, [0, 0]]);
  assert.equal(play(none, none).match.reason, 'coin');
});

test('no Jinxes at all: results first, then overtime, where the first Jinx wins', () => {
  const game = twoTeams();
  const tie = game.until('tally', game.start + 1000);
  assert.equal(game.see(0, tie).match.winner, null);
  const over = game.until('overtime', tie);
  assert.equal(game.see(0, over).team.status, 'playing');
  game.jinx(1, 'moon', over + 3000);
  assert.throws(() => game.jinx(0, 'sun', over + 3100), (error) => error.key === 'game.errNotNow');
  // The Jinx is celebrated, and then the results come, well before time is up.
  assert.equal(game.see(0, over + 3200).room.phase, 'overtime');
  const end = game.until('tally', over + 3200);
  assert.ok(end < over + 10000);
  const { match, team } = game.see(1, end);
  assert.equal(match.winner, team.id);
  assert.equal(match.reason, 'overtime');
  game.until('done', end);
});

test('pop culture names are real words, stay as typed, and can be hot', () => {
  for (const name of ['Dr House', 'Dr. House', 'Mr Bean', 'JK Rowling', 'Jay Z', 'Samuel L Jackson', 'Goku', 'BTS', 'Tom & Jerry', 'Hannibal Lecter', 'R2-D2', '007', 'U2', 'St Elsewhere', 'Dr Zoidberg'])
    assert.equal(words.checkWord(name, []), null, name);
  for (const name of ['Godzilla', 'Zoro', 'Squirtle', 'Dr Evil', 'Goku']) assert.equal(words.autocorrect(name, 'en'), null, name);
  for (const mash of ['asdfgh', 'xkqzt', 'dr', 'dfg', 'hjkl jkl', 'kjsdhf house', '99', '4 moon']) assert.notEqual(words.checkWord(mash, []), null, mash);
  for (const [a, b] of [['Dr. House', 'doctor house'], ['R2-D2', 'r2d2'], ['007', 'James Bond'], ['mother', 'mom']]) assert.ok(words.sameWord(a, b), a);
  for (const [a, b] of [['Goku', 'Vegeta'], ['007', 'R2-D2']]) assert.ok(!words.sameWord(a, b), a);
  assert.equal(words.closeness('Dr House', 'hospital'), 2);
  assert.equal(words.closeness('Shakira', 'Rihanna'), 1);
  // Through the game itself, with autocorrect on: the numbers survive.
  const game = twoTeams();
  const id = token(81);
  handle(id, { type: 'submit', code: game.code, word: 'R2-D2', autocorrect: true }, game.start + 1000);
  const room = view(id, game.code, game.start + 1100);
  assert.equal(room.teams.find((team) => team.members.includes(room.you)).yourWord, 'R2-D2');
});

test('daily missions: three a day, they count games, and start again the next day', () => {
  const missions = require('../app/lib/missions.ts');
  const game = { kind: 'casual', mode: 'tournament', placement: 1, jinxes: 20, firstTryJinxes: 5, fastestJinx: 3000 };
  const seen = new Set();
  for (let i = 0; i < 60; i++) {
    const day = new Date(Date.UTC(2026, 11, 1 + i)).toISOString().slice(0, 10);
    const list = missions.missionsFor(day);
    assert.equal(new Set(list.map((m) => m.id)).size, 3);
    seen.add(list.map((m) => m.id).join());
    // Every mission can be completed, and is never counted past its goal.
    let progress = { day, have: {}, claimed: [] };
    for (let n = 0; n < 5; n++) for (const kind of ['casual', 'ranked']) for (const mode of ['duo', 'tournament']) progress = missions.countGame(progress, { ...game, kind, mode });
    assert.equal(missions.unclaimed(progress).length, 3, day);
    for (const m of list) assert.equal(progress.have[m.id], m.need);
    assert.equal(missions.unclaimed({ ...progress, claimed: [list[0].id] }).length, 2);
  }
  assert.equal(seen.size, 60);
  // A save from another day, or a damaged one, starts clean.
  const save = normalizeSave({ missions: { day: '2026-12-01', have: { win: 1, duo: 'x' }, claimed: ['win', 5] } });
  assert.deepEqual(save.missions, { day: '2026-12-01', have: { win: 1, duo: 0 }, claimed: ['win'] });
  assert.deepEqual(missions.progressOn(save, '2026-12-02'), { day: '2026-12-02', have: {}, claimed: [] });
  assert.deepEqual(normalizeSave({ missions: 'broken' }).missions, { day: '', have: {}, claimed: [] });
});

test('telling a teammate the word is turned down in both languages', () => {
  const caught = [
    'say moon', 'Say moon', 'SAY MOON', 'say the moon', 'say: moon', 'say-moon', 'saaay moon', 's4y moon', 's a y moon', 's a y m o o n', 'saymoon',
    'just say moon', "let's say moon", 'ok now say moon', 'you say moon', 'moon say it', 'type moon', 'write moon', 'guess moon', 'pick moon', 'put moon',
    'next word moon', 'next word is moon', 'ok next word moon', 'the word is moon', 'answer is moon',
    'di luna', 'dí luna', 'dime luna', 'digan luna', 'digamos luna', 'escribe luna', 'pon luna', 'ahora di luna', 'vamos a decir luna', 'luna dilo',
    'la palabra es luna', 'siguiente palabra luna', 'escribeluna',
  ];
  for (const word of caught) assert.equal(words.checkWord(word, []), 'game.errCheat', word);
  const fair = [
    'say', 'moon', 'type', 'write', 'decir', 'escribe', 'saying', 'sayonara', 'simon says', 'never say never', 'guess who', 'write off', 'pick axe', 'pick up truck', 'typewriter',
    'di caprio', 'diamond', 'dime', 'dinosaurio', 'decir adiós', 'ice cream', 'next door', 'word search', 'essay', 'ponytail', 'you', 'estrella de mar',
  ];
  for (const word of fair) assert.equal(words.checkWord(word, []), null, word);
});

test('a hint never reaches the teammate, and the player can try again', () => {
  for (const autocorrect of [true, false]) {
    reset();
    const a = token(1), b = token(2), now = 500000;
    const { code } = handle(a, { type: 'create', profile }, now);
    handle(a, { type: 'settings', code, settings: { mode: 'duo' } }, now);
    handle(b, { type: 'join', code, profile }, now);
    handle(a, { type: 'start', code }, now);
    view(a, code, now + 5001);
    assert.throws(() => handle(a, { type: 'submit', code, word: 'say moon', autocorrect }, now + 5100), (error) => error.key === 'game.errCheat');
    const other = view(b, code, now + 5200);
    assert.deepEqual(other.teams[0].ready, []);
    assert.equal(JSON.stringify(other).includes('moon'), false);
    handle(a, { type: 'submit', code, word: 'water', autocorrect }, now + 5300);
    assert.equal(view(b, code, now + 5400).teams[0].ready.length, 1);
  }
});
