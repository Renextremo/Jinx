/*
 * messages.ts
 * -----------
 * Every piece of text the game shows, in English (en) and Spanish (es).
 *
 * Each line has a short name (the "key") and the text in both languages.
 * Text with {curly} words has a value dropped in when it is shown, for
 * example "Level {n}" becomes "Level 4".
 *
 * To change wording, edit it here. To add a language later, add a third
 * entry (like `fr`) to every line.
 */
export const MESSAGES = {
  // Menu buttons
  "nav.home": { en: "Home", es: "Inicio" },
  "nav.back": { en: "Back", es: "Atrás" },
  "nav.loading": { en: "Leaping in…", es: "Saltando…" },
  "nav.profile": { en: "Profile", es: "Perfil" },
  "nav.friends": { en: "Friends", es: "Amigos" },
  "nav.shop": { en: "Shop", es: "Tienda" },
  "nav.settings": { en: "Settings", es: "Ajustes" },
  "nav.flies": { en: "Flies", es: "Moscas" },

  // Homepage
  "home.play": { en: "PLAY", es: "JUGAR" },
  "home.casual": { en: "CASUAL", es: "CASUAL" },
  "home.ranked": { en: "RANKED", es: "RANGO" },
  "home.back": { en: "← BACK", es: "← VOLVER" },
  "home.taglineStart": { en: "Great minds", es: "Las grandes mentes" },
  "home.taglineWord": { en: "croak", es: "croan" },
  "home.taglineEnd": { en: "alike.", es: "igual." },

  // Casual hub
  "casual.title": { en: "CASUAL", es: "CASUAL" },
  "casual.hostTitle": { en: "Host a room", es: "Crea una sala" },
  "casual.hostButton": { en: "HOST", es: "CREAR" },
  "casual.joinTitle": { en: "Join with a code", es: "Entra con un código" },
  "casual.joinHelp": {
    en: "Got a code from a friend? Type it here.",
    es: "¿Un amigo te dio un código? Escríbelo aquí.",
  },
  "watch.duoHint": {
    en: "Watching live. Words show up once both frogs reveal them.",
    es: "Mirando en vivo. Las palabras aparecen cuando ambas ranas las revelan.",
  },
  "room.fullWatching": {
    en: "This room is full, so you're watching. You'll get a seat as soon as one opens up!",
    es: "Esta sala está llena, así que estás mirando. ¡Tendrás un asiento en cuanto se libere uno!",
  },
  "room.watching": {
    en: "You're watching this game. You'll get a seat when the next one starts!",
    es: "Estás mirando este juego. ¡Tendrás un asiento cuando empiece el siguiente!",
  },
  "casual.codeTitle": { en: "Join by code", es: "Entrar con código" },
  "casual.roomsTitle": { en: "Open rooms", es: "Salas abiertas" },
  "casual.roomsHelp": {
    en: "Tap a room to hop in. If a game is on, you watch and play the next one.",
    es: "Toca una sala para entrar. Si ya están jugando, miras y juegas la siguiente.",
  },
  "casual.roomsEmpty": {
    en: "No open rooms right now. Host one and make it public!",
    es: "No hay salas abiertas ahora. ¡Crea una y hazla pública!",
  },
  "casual.roomOf": { en: "{name}'s room", es: "Sala de {name}" },
  "casual.inLobby": { en: "In lobby", es: "En sala" },
  "casual.playing": { en: "Playing", es: "Jugando" },
  "casual.joinRoom": { en: "Join", es: "Entrar" },
  "casual.watchRoom": { en: "Watch", es: "Mirar" },
  "casual.full": { en: "Full", es: "Llena" },
  "casual.hostCardHelp": {
    en: "Make your own room, pick the rules and invite friends.",
    es: "Haz tu propia sala, elige las reglas e invita a tus amigos.",
  },
  "casual.joinButton": { en: "JOIN", es: "ENTRAR" },
  "casual.codeLabel": { en: "Room code", es: "Código de sala" },
  "casual.codeInvalid": {
    en: "Room codes are 5 letters.",
    es: "Los códigos de sala tienen 5 letras.",
  },

  // Room lobby
  "room.title": { en: "ROOM", es: "SALA" },
  "room.code": { en: "Room code", es: "Código de sala" },
  "room.rules": { en: "Rules", es: "Reglas" },
  "room.leaderOnly": {
    en: "Only the leader can change these.",
    es: "Solo el líder puede cambiar esto.",
  },
  "room.mode": { en: "Mode", es: "Modo" },
  "room.duo": { en: "1v1 Duo", es: "Dúo 1v1" },
  "room.duoHelp": {
    en: "You and one friend try to Jinx as many times as you can.",
    es: "Tú y un amigo intentan hacer Jinx todas las veces que puedan.",
  },
  "room.tournament": { en: "2v2 Tournament", es: "Torneo 2v2" },
  "room.tournamentHelp": {
    en: "Teams of two in a knockout bracket. The most Jinxes wins each round.",
    es: "Equipos de dos en eliminatorias. Gana cada ronda quien haga más Jinx.",
  },
  "room.teams": { en: "Teams", es: "Equipos" },
  "room.roundTime": { en: "Time per round", es: "Tiempo por ronda" },
  "room.public": { en: "Public room", es: "Sala pública" },
  "room.open": { en: "Open seat", es: "Asiento libre" },
  "room.leader": { en: "Leader", es: "Líder" },
  "room.you": { en: "You", es: "Tú" },
  "room.away": { en: "Away", es: "Ausente" },
  "room.kick": { en: "Remove", es: "Quitar" },
  "room.start": { en: "START", es: "EMPEZAR" },
  "room.waitLeader": {
    en: "Waiting for the leader to start…",
    es: "Esperando a que el líder empiece…",
  },
  "room.leave": { en: "Leave", es: "Salir" },
  "room.players": { en: "{n} / {max} frogs", es: "{n} / {max} ranas" },
  "room.loading": { en: "Hopping in…", es: "Entrando de un salto…" },
  "room.home": { en: "Home", es: "Inicio" },
  "lobby.needTwo": {
    en: "You need two players. Invite a friend!",
    es: "Necesitas dos jugadores. ¡Invita a un amigo!",
  },
  "lobby.needPartner": {
    en: "Every frog needs a teammate. Wait for more frogs, or pick fewer teams.",
    es: "Cada rana necesita compañero. Espera a más ranas o elige menos equipos.",
  },
  "lobby.needTeams": {
    en: "You need at least two full teams.",
    es: "Necesitas al menos dos equipos completos.",
  },

  // Problems
  "error.noRoom": {
    en: "That room does not exist, or it has closed.",
    es: "Esa sala no existe o ya cerró.",
  },
  "error.started": {
    en: "That game has already started.",
    es: "Esa partida ya empezó.",
  },
  "error.full": { en: "That room is full.", es: "Esa sala está llena." },
  "error.rankedPrivate": {
    en: "Ranked games are only for the frogs that were matched.",
    es: "Las partidas de rango son solo para las ranas emparejadas.",
  },
  "error.notLeader": {
    en: "Only the leader can do that.",
    es: "Solo el líder puede hacer eso.",
  },
  "error.tooMany": {
    en: "There are too many frogs for that. Remove some first.",
    es: "Hay demasiadas ranas para eso. Quita algunas primero.",
  },
  "error.notInRoom": {
    en: "You are not in this room.",
    es: "No estás en esta sala.",
  },
  "error.network": {
    en: "Connection lost. Trying again…",
    es: "Se perdió la conexión. Reintentando…",
  },
  "error.bad": { en: "Something went wrong.", es: "Algo salió mal." },

  // Playing
  "game.round1": { en: "First round", es: "Primera ronda" },
  "game.round2": { en: "Second round", es: "Segunda ronda" },
  "game.roundFinal": { en: "Final round", es: "Ronda final" },
  "game.quarter": { en: "Quarterfinal", es: "Cuartos de final" },
  "game.semi": { en: "Semifinal", es: "Semifinal" },
  "game.final": { en: "Final", es: "Final" },
  "game.free": { en: "Duo", es: "Dúo" },
  "game.overtime": { en: "Overtime!", es: "¡Tiempo extra!" },
  "game.startsIn": { en: "Starts in {n}", es: "Empieza en {n}" },
  "game.nextIn": { en: "Next round in {n}", es: "Siguiente ronda en {n}" },
  "game.getReady": { en: "Get ready!", es: "¡Prepárate!" },
  "game.teammate": { en: "Your teammate", es: "Tu compañero" },
  "game.vs": { en: "vs", es: "vs" },
  "game.firstWord": {
    en: "Say any word to start!",
    es: "¡Di cualquier palabra para empezar!",
  },
  "game.connect": {
    en: "Find a word that links",
    es: "Busca una palabra que una",
  },
  "game.and": { en: "and", es: "y" },
  "game.typeWord": { en: "Your word", es: "Tu palabra" },
  "game.lock": { en: "Lock in", es: "Listo" },
  "game.locked": { en: "Locked in", es: "Elegida" },
  "game.autocorrected": {
    en: "Fixed from “{word}”",
    es: "Corregida de “{word}”",
  },
  "game.thinking": { en: "Thinking", es: "Pensando" },
  "game.ready": { en: "Ready!", es: "¡Lista!" },
  "game.throughHelp": {
    en: "Keep Jinxing until time runs out for bonus Flies.",
    es: "Sigan haciendo Jinx hasta que acabe el tiempo para ganar Moscas extra.",
  },
  "game.outJinxed": { en: "OUT-JINXED!", es: "¡LES GANARON!" },
  "game.resume": { en: "RESUME", es: "SEGUIR" },
  "game.leaveMatch": { en: "Leave match", es: "Salir de la partida" },
  "game.theyFirst": {
    en: "They Jinxed first!",
    es: "¡Ellos hicieron Jinx primero!",
  },
  "game.youFirst": {
    en: "You Jinxed first!",
    es: "¡Hicieron Jinx primero!",
  },
  "game.resultsSoon": {
    en: "The results are coming up…",
    es: "Ya vienen los resultados…",
  },
  "game.bonus": { en: "Jinxes", es: "Jinx" },
  "game.jinxedAt": { en: "first at {t}", es: "primero en {t}" },
  "game.noJinxYet": { en: "No Jinx yet", es: "Sin Jinx aún" },
  "game.tries": { en: "{n} tries", es: "{n} intentos" },
  "game.overtimeHelp": {
    en: "Nobody Jinxed! First team to Jinx now wins.",
    es: "¡Nadie hizo Jinx! El primer equipo en lograrlo ahora gana.",
  },
  "game.errShort": { en: "Too short.", es: "Muy corta." },
  "game.errLong": { en: "Too long.", es: "Muy larga." },
  "game.errLetters": { en: "Letters only.", es: "Solo letras." },
  "game.errUsed": {
    en: "Already said in this chain.",
    es: "Ya se dijo en esta cadena.",
  },
  "game.errNotNow": {
    en: "You can't play right now.",
    es: "No puedes jugar ahora.",
  },
  "game.errLocked": {
    en: "You already locked a word.",
    es: "Ya elegiste una palabra.",
  },
  "game.watching": {
    en: "Other matches are still playing.",
    es: "Otros partidos siguen jugando.",
  },
  "game.bye": {
    en: "No opponent this round. You go straight through!",
    es: "Sin rival en esta ronda. ¡Pasan directo!",
  },
  "game.history": { en: "Words so far", es: "Palabras hasta ahora" },
  "game.timeUp": { en: "Time!", es: "¡Tiempo!" },

  // Bracket and results
  "bracket.champion": { en: "Winners", es: "Ganadores" },
  "result.advance": { en: "You advance!", es: "¡Avanzan!" },
  "result.out": { en: "Knocked out", es: "Eliminados" },
  "result.faster": { en: "Jinxed first", es: "Hicieron Jinx primero" },
  "result.more": { en: "More Jinxes", es: "Más Jinx" },
  "result.only": { en: "Only team to Jinx", es: "Único equipo en hacer Jinx" },
  "result.overtime": { en: "Won in overtime", es: "Ganaron en tiempo extra" },
  "result.fewerTries": { en: "Fewer tries", es: "Menos intentos" },
  "result.points": {
    en: "More points from warm and hot links",
    es: "Más puntos por palabras tibias y calientes",
  },
  "result.pointsFirst": {
    en: "Same points, but got there first",
    es: "Mismos puntos, pero llegaron primero",
  },
  "result.wordsFirst": {
    en: "No points, but spoke first",
    es: "Sin puntos, pero hablaron primero",
  },
  "result.coin": {
    en: "Nobody said a word, so luck decided",
    es: "Nadie dijo una palabra, así que decidió la suerte",
  },
  "result.bye": { en: "Bye", es: "Pase directo" },
  "result.noRival": {
    en: "No opponent this round",
    es: "Sin rival en esta ronda",
  },

  // The end of a round: counting the Jinxes (Tally.tsx)
  "tally.timeUp": { en: "TIME'S UP!", es: "¡TIEMPO!" },
  "tally.counting": { en: "COUNTING...", es: "CONTANDO..." },
  "tally.tie": { en: "IT'S A TIE!", es: "¡EMPATE!" },
  "tally.whoTries": {
    en: "Who needed fewer tries?",
    es: "¿Quién necesitó menos intentos?",
  },
  "tally.whoFirst": {
    en: "Same tries too! Who Jinxed first?",
    es: "¡Mismos intentos! ¿Quién hizo Jinx primero?",
  },
  "tally.whoPoints": {
    en: "Same points too! Who got there first?",
    es: "¡Mismos puntos! ¿Quién llegó primero?",
  },
  "tally.whoWords": {
    en: "No points! Who spoke first?",
    es: "¡Sin puntos! ¿Quién habló primero?",
  },
  "tally.warmIs": { en: "Warm = 1 point", es: "Tibio = 1 punto" },
  "tally.hotIs": { en: "Hot = 2 points", es: "Caliente = 2 puntos" },
  "tally.point": { en: "point", es: "punto" },
  "tally.points": { en: "points", es: "puntos" },
  "tally.try": { en: "try", es: "intento" },
  "tally.tries": { en: "tries", es: "intentos" },
  "tally.lastPoint": { en: "Last point", es: "Último punto" },
  "tally.firstWords": { en: "First words", es: "Primeras palabras" },
  "tally.youPassed": { en: "YOU PASSED!", es: "¡PASARON!" },
  "tally.youWon": { en: "YOU WON!", es: "¡GANARON!" },
  "tally.soClose": { en: "SO CLOSE!", es: "¡CASI!" },
  "tally.teamPassed": { en: "{team} PASS!", es: "¡PASAN {equipo}!" },
  "tally.teamWon": { en: "{team} WIN!", es: "¡GANAN {equipo}!" },
  "tally.nobody": { en: "NO JINXES!", es: "¡NINGÚN JINX!" },
  "tally.nobodyHelp": {
    en: "Overtime is next: the first team to Jinx wins.",
    es: "Sigue el tiempo extra: gana el primer equipo en hacer Jinx.",
  },
  "tally.yours": { en: "You", es: "Ustedes" },
  "tally.jinx": { en: "Jinx", es: "Jinx" },
  "tally.jinxes": { en: "Jinxes", es: "Jinx" },
  "tally.firstJinx": { en: "First Jinx", es: "Primer Jinx" },
  "tally.passed": { en: "PASSED", es: "PASAN" },
  "tally.out": { en: "OUT", es: "FUERA" },
  "tally.lostMore": {
    en: "The other team made more Jinxes",
    es: "El otro equipo hizo más Jinx",
  },
  "tally.lostOnly": {
    en: "Only the other team made a Jinx",
    es: "Solo el otro equipo hizo Jinx",
  },
  "tally.lostFewerTries": {
    en: "It was a tie, but the other team needed fewer tries",
    es: "Empataron, pero el otro equipo necesitó menos intentos",
  },
  "tally.lostFaster": {
    en: "It was a tie, but the other team Jinxed first",
    es: "Empataron, pero el otro equipo hizo Jinx primero",
  },
  "tally.lostPoints": {
    en: "The other team got more points",
    es: "El otro equipo sacó más puntos",
  },
  "tally.lostPointsFirst": {
    en: "Same points, but the other team got there first",
    es: "Mismos puntos, pero el otro equipo llegó primero",
  },
  "tally.lostWordsFirst": {
    en: "No points, but the other team spoke first",
    es: "Sin puntos, pero el otro equipo habló primero",
  },
  "tally.lostOvertime": {
    en: "The other team Jinxed first in overtime",
    es: "El otro equipo hizo Jinx primero en el tiempo extra",
  },
  "tally.lostCoin": {
    en: "Nobody said a word, and the other team got lucky",
    es: "Nadie dijo una palabra, y el otro equipo tuvo suerte",
  },
  "result.champions": { en: "CHAMPIONS!", es: "¡CAMPEONES!" },
  "result.place": { en: "You finished {place}", es: "Terminaste en {place}" },
  "result.place1": { en: "1st", es: "1.º" },
  "result.place2": { en: "2nd", es: "2.º" },
  "result.place3": { en: "3rd–4th", es: "3.º–4.º" },
  "result.place5": { en: "5th–8th", es: "5.º–8.º" },
  "result.rewards": { en: "Rewards", es: "Recompensas" },
  "result.flies": { en: "Flies", es: "Moscas" },
  "result.xp": { en: "XP", es: "XP" },
  "result.rankPoints": { en: "Rank points", es: "Puntos de rango" },
  "result.again": { en: "PLAY AGAIN", es: "OTRA VEZ" },
  "result.waitAgain": {
    en: "Waiting for the leader…",
    es: "Esperando al líder…",
  },
  "result.leave": { en: "Leave", es: "Salir" },
  "result.watch": { en: "Watch the rest", es: "Ver el resto" },
  "watch.live": { en: "LIVE", es: "EN VIVO" },
  "watch.auto": { en: "AUTO", es: "AUTO" },
  "watch.none": {
    en: "Every match is decided. The next round starts soon!",
    es: "Todos los partidos están decididos. ¡La siguiente ronda empieza pronto!",
  },
  "watch.ahead": { en: "In the lead", es: "Van ganando" },
  "watch.finding": { en: "FINDING...", es: "BUSCANDO..." },
  "watch.firstWord": {
    en: "Picking their first words...",
    es: "Eligiendo sus primeras palabras...",
  },
  "result.duoTitle": { en: "{n} Jinx!", es: "¡{n} Jinx!" },
  "result.duoHelp": { en: "Nice teamwork.", es: "Buen trabajo en equipo." },
  "result.duoZero": { en: "SO CLOSE!", es: "¡CASI!" },
  "result.duoZeroHelp": {
    en: "No Jinx this time. Tip: broad, everyday words meet more often.",
    es: "Esta vez no hubo Jinx. Consejo: las palabras comunes coinciden más seguido.",
  },
  "result.winner": {
    en: "{team} won the tournament",
    es: "{team} ganaron el torneo",
  },

  // Ranked
  "ranked.title": { en: "RANKED", es: "RANGO" },
  "ranked.yourRank": { en: "Your rank", es: "Tu rango" },
  "ranked.infoOpen": { en: "Rewards at your rank", es: "Recompensas de tu rango" },
  "ranked.infoTitle": { en: "Your Rank's Rewards", es: "Recompensas de tu rango" },
  "ranked.infoPlace": { en: "Place", es: "Lugar" },
  "ranked.infoPlace1": { en: "1st place", es: "1.er lugar" },
  "ranked.infoPlace2": { en: "2nd place", es: "2.º lugar" },
  "ranked.infoPlace3": { en: "3rd place", es: "3.er lugar" },
  "ranked.infoPlaceOther": { en: "Other", es: "Otro" },
  "ranked.infoClose": { en: "Agreed", es: "De acuerdo" },
  "ranked.toRankUp": {
    en: "{n} points left to rank up",
    es: "Te faltan {n} puntos para subir de rango",
  },
  "ranked.points": { en: "rank points", es: "puntos de rango" },
  "ranked.rankUp": { en: "RANK UP!", es: "¡SUBES DE RANGO!" },
  "ranked.find": { en: "FIND MATCH", es: "BUSCAR PARTIDA" },
  "ranked.findTitle": { en: "TOURNAMENT", es: "TORNEO" },
  "ranked.findHelp": {
    en: "16 frogs, 8 teams of two, random teammates. Win your matches to climb the ranks and earn more rewards.",
    es: "16 ranas, 8 equipos de dos, compañeros al azar. Gana tus partidas para subir de rango y ganar más premios.",
  },
  "ranked.playersSearching": {
    en: "{n} of {max} players searching",
    es: "{n} de {max} jugadores buscando",
  },
  "ranked.searching": { en: "Finding frogs…", es: "Buscando ranas…" },
  "ranked.cancel": { en: "Cancel", es: "Cancelar" },
  "ranked.matched": { en: "Match found!", es: "¡Partida encontrada!" },

  // Reactions during a game
  "emote.nice": { en: "Nice!", es: "¡Bien!" },
  "emote.close": { en: "So close!", es: "¡Casi!" },
  "emote.hmm": { en: "Hmm…", es: "Mmm…" },
  "emote.hurry": { en: "Hurry!", es: "¡Rápido!" },
  "emote.ribbit": { en: "Ribbit!", es: "¡Croac!" },
  "emote.gg": { en: "GG", es: "GG" },
  "game.hot": { en: "Hot!", es: "¡Caliente!" },
  "game.warm": { en: "Warm", es: "Tibio" },
  "game.cold": { en: "Cold", es: "Frío" },
  "game.leave": { en: "Leave game", es: "Salir del juego" },
  "game.leaveConfirm": {
    en: "Tap again to leave",
    es: "Toca otra vez para salir",
  },
  "game.leaveStrike": {
    en: "Leave? That's a strike!",
    es: "¿Salir? ¡Cuenta como falta!",
  },
  "leave.title": { en: "Leave the match?", es: "¿Salir de la partida?" },
  "leave.game": {
    en: "The game will go on without you, and you won't get any rewards for it.",
    es: "El juego seguirá sin ti y no recibirás premios por él.",
  },
  "leave.points": {
    en: "Leaving a ranked match early will cost you rank points, and you won't get any rewards.",
    es: "Salir antes de una partida clasificatoria te costará puntos de rango, y no recibirás premios.",
  },
  "leave.pointsBeginner": {
    en: "New frogs don't lose rank points for leaving, but you won't get any rewards for this game.",
    es: "Las ranas nuevas no pierden puntos de rango por salir, pero no recibirás premios por este juego.",
  },
  "leave.strike": {
    en: "Leaving early will cost you rank points and give you a strike.",
    es: "Salir antes te costará puntos de rango y recibirás una falta.",
  },
  "leave.strikeMore": {
    en: "Leave again and you'll get a timeout from playing with people.",
    es: "Si vuelves a salir, no podrás jugar con personas por un rato.",
  },
  "leave.teammateLeft": {
    en: "Your teammate already left, so you can go without losing anything.",
    es: "Tu compañero ya se fue, así que puedes irte sin perder nada.",
  },
  "leave.free": {
    en: "You can leave without losing anything.",
    es: "Puedes salir sin perder nada.",
  },
  "leave.stay": { en: "STAY", es: "QUEDARME" },
  "leave.anyway": { en: "Leave anyway", es: "Salir igual" },
  "leave.go": { en: "Leave", es: "Salir" },
  "shop.pads": { en: "Lily Pads", es: "Nenúfares" },
  "common.pad": { en: "Lily pad", es: "Nenúfar" },
  "tier.common": { en: "Common", es: "Común" },
  "tier.rare": { en: "Rare", es: "Raro" },
  "tier.epic": { en: "Epic", es: "Épico" },
  "tier.legendary": { en: "Legendary", es: "Legendario" },
  "game.skip": { en: "SKIP", es: "SALTAR" },
  "ranked.strikeWarn": {
    en: "Warning: you have {n} of 3 strikes for leaving ranked matches. Strikes clear after a day.",
    es: "Aviso: tienes {n} de 3 faltas por salir de partidas de rango. Se borran después de un día.",
  },
  "ranked.banned": {
    en: "You left too many matches. You can play ranked again in {t}.",
    es: "Saliste de demasiadas partidas. Podrás jugar en rango otra vez en {t}.",
  },
  "result.levelUp": { en: "MASTERY UP!", es: "¡MÁS MAESTRÍA!" },
  "result.levelShort": { en: "MASTERY", es: "MAESTRÍA" },
  "result.bonus": { en: "Beginner bonus ×{n}", es: "Bono de novato ×{n}" },
  "game.practice": { en: "Practice", es: "Práctica" },
  "game.errRude": {
    en: "Let's keep it friendly.",
    es: "Mantengámoslo amistoso.",
  },
  // For "say moon", "di luna"... (see cheating.ts)
  "game.errCheat": {
    en: "No cheating!",
    es: "¡Sin trampas!",
  },
  "game.errNotWord": {
    en: "That doesn't look like a real word.",
    es: "Eso no parece una palabra real.",
  },
  "error.chatClosed": {
    en: "Chat is closed during a round.",
    es: "El chat se cierra durante la ronda.",
  },
  "error.slowDown": { en: "Slow down a little.", es: "Más despacio." },

  // Lobby chat
  "chat.title": { en: "Chat", es: "Chat" },
  "chat.placeholder": { en: "Say hi…", es: "Saluda…" },
  "chat.send": { en: "Send", es: "Enviar" },
  "chat.empty": { en: "No messages yet.", es: "Aún no hay mensajes." },

  // Picking a name
  "name.title": {
    en: "What's your frog's name?",
    es: "¿Cómo se llama tu rana?",
  },
  "name.help": {
    en: "Other players will see it.",
    es: "Los demás jugadores lo verán.",
  },
  "name.go": { en: "LET'S GO", es: "¡VAMOS!" },
  "name.rude": {
    en: "Please pick a different name.",
    es: "Elige otro nombre, por favor.",
  },
  "name.random": { en: "Random name", es: "Nombre al azar" },
  "name.short": { en: "At least 2 letters.", es: "Al menos 2 letras." },

  // Practice
  "casual.practice": {
    en: "New here? Practice with a computer frog first.",
    es: "¿Eres nuevo? Practica primero con una rana de la computadora.",
  },
  "casual.practiceButton": { en: "Practice", es: "Practicar" },

  // How to play
  "nav.how": { en: "How to play", es: "Cómo jugar" },
  "how.title": { en: "HOW TO PLAY", es: "CÓMO JUGAR" },
  "how.step1Title": { en: "Think of a word", es: "Piensa una palabra" },
  "how.step1": {
    en: "You and your teammate each type any word.",
    es: "Tú y tu compañero escriben una palabra cualquiera.",
  },
  "how.step2Title": { en: "Reveal together", es: "Revélenla juntos" },
  "how.step2": {
    en: "Both words appear at the same moment. Same word? That's a JINX!",
    es: "Las dos palabras aparecen al mismo tiempo. ¿La misma? ¡Eso es un JINX!",
  },
  "how.step3Title": { en: "Find the link", es: "Encuentren la conexión" },
  "how.step3": {
    en: "No match? Now you both think of ONE word that connects the two you just said. Keep going until your minds meet.",
    es: "¿No coinciden? Ahora ambos piensan UNA palabra que una las dos que dijeron. Sigan hasta que sus mentes se encuentren.",
  },
  "how.step4Title": { en: "No repeats", es: "Sin repetir" },
  "how.step4": {
    en: "Each word can be used once per chain. Plurals, accents and capitals don't matter.",
    es: "Cada palabra se usa una sola vez por cadena. Los plurales, acentos y mayúsculas no importan.",
  },
  "how.example": { en: "Watch an example", es: "Mira un ejemplo" },
  "how.tips": { en: "Rules", es: "Reglas" },
  "how.tip1": {
    en: "After a miss you'll see how close you were: Hot, Warm or Cold.",
    es: "Después de fallar verás qué tan cerca estuvieron: Caliente, Tibio o Frío.",
  },
  "how.tip3": {
    en: "Movies, games and famous names count too.",
    es: "Las películas, juegos y famosos también cuentan.",
  },
  "how.tip4": {
    en: "In a tournament match the team with more Jinxes advances. On a tie, the team that needed fewer tries, then the one that Jinxed first. If nobody Jinxes, warm links give 1 point and hot links 2.",
    es: "En un torneo avanza el equipo con más Jinx. Si empatan, el que necesitó menos intentos y, si no, el que hizo Jinx primero. Si nadie hace Jinx, las palabras tibias dan 1 punto y las calientes 2.",
  },
  "how.tip5": {
    en: "Earn flies from games, daily missions and gaining Mastery, and spend them in the Shop on frog colors, hats, robes and lily pads.",
    es: "Gana moscas en partidas, misiones diarias y al subir de Maestría, y gástalas en la Tienda en colores, sombreros, túnicas y nenúfares.",
  },
  "how.tip6": {
    en: "Leaving a ranked match early costs trophies and gives you a strike. Three strikes and you get a timeout from ranked.",
    es: "Salir antes de una partida de rango te quita trofeos y te da una falta. Con tres faltas no podrás jugar rango por un rato.",
  },

  // Profile: stats, history, achievements
  "profile.stats": { en: "Stats", es: "Estadísticas" },
  "stats.games": { en: "Games", es: "Partidas" },
  "stats.wins": { en: "Tournaments won", es: "Torneos ganados" },
  "stats.jinxes": { en: "Jinxes", es: "Jinx" },
  "stats.firstTry": { en: "First-try Jinxes", es: "Jinx al primer intento" },
  "stats.fastest": { en: "Fastest Jinx", es: "Jinx más rápido" },
  "stats.ranked": { en: "Ranked games", es: "Partidas de rango" },
  "profile.history": { en: "Recent games", es: "Partidas recientes" },
  "history.empty": {
    en: "No games yet. Go play!",
    es: "Aún no hay partidas. ¡A jugar!",
  },
  "history.duo": { en: "Duo", es: "Dúo" },
  "history.casual": { en: "Casual", es: "Casual" },
  "history.ranked": { en: "Ranked", es: "Rango" },
  "profile.achievements": { en: "Achievements", es: "Logros" },
  "achievement.done": { en: "Done", es: "Hecho" },

  // Daily gift
  "daily.title": { en: "Daily gift", es: "Regalo diario" },
  "daily.ready": { en: "Your gift is ready!", es: "¡Tu regalo está listo!" },
  "daily.claim": { en: "OPEN", es: "ABRIR" },
  "daily.come": {
    en: "Come back tomorrow for {n} Flies.",
    es: "Vuelve mañana por {n} Moscas.",
  },
  "daily.streak": { en: "Day {n} in a row", es: "Día {n} seguido" },

  // Daily missions
  "nav.missions": { en: "Missions", es: "Misiones" },
  "missions.title": { en: "DAILY MISSIONS", es: "MISIONES DIARIAS" },
  "missions.refresh": { en: "New missions in", es: "Nuevas misiones en" },
  "missions.claim": { en: "Collect", es: "Recoger" },
  "missions.close": { en: "Close", es: "Cerrar" },

  // Sound
  "settings.sound": { en: "Sound effects", es: "Efectos de sonido" },
  "settings.music": { en: "Music", es: "Música" },
  "settings.musicVolume": { en: "Music volume", es: "Volumen de la música" },

  // Words used on several pages
  "common.level": { en: "Mastery {n}", es: "Maestría {n}" },
  "common.wear": { en: "Wear", es: "Poner" },
  "common.wearing": { en: "Wearing", es: "Puesto" },
  "common.color": { en: "Color", es: "Color" },
  "common.hat": { en: "Hat", es: "Sombrero" },
  "common.costume": { en: "Costume", es: "Disfraz" },
  "common.pattern": { en: "Pattern", es: "Diseño" },
  "common.on": { en: "On", es: "Sí" },
  "common.off": { en: "Off", es: "No" },

  // Profile
  "profile.title": { en: "PROFILE", es: "PERFIL" },
  "profile.namePlaceholder": { en: "Your name", es: "Tu nombre" },
  "profile.nameLabel": { en: "Your name", es: "Tu nombre" },
  "profile.xp": { en: "{a} / {b} XP", es: "{a} / {b} XP" },
  "profile.rank": { en: "Rank", es: "Rango" },
  "profile.rankNext": {
    en: "{n} points to {rank}",
    es: "{n} puntos para {rank}",
  },
  "profile.rankTop": { en: "Top rank reached", es: "Rango máximo alcanzado" },
  "profile.frog": { en: "Your frog", es: "Tu rana" },
  "profile.frames": { en: "Frames", es: "Marcos" },
  "friends.blocked": { en: "Blocked players", es: "Jugadores bloqueados" },
  "card.games": { en: "Matches", es: "Partidas" },
  "card.wins": { en: "Tournaments won", es: "Torneos ganados" },
  "card.winRate": { en: "Win rate", es: "Victorias" },
  "card.jinxes": { en: "Jinxes", es: "Jinxes" },
  "card.firstTry": { en: "First-try Jinxes", es: "Jinx al primer intento" },
  "card.fastest": { en: "Fastest Jinx", es: "Jinx más rápido" },
  "card.achievements": { en: "Achievements", es: "Logros" },
  "card.bot": { en: "Computer frog", es: "Rana de la computadora" },
  "card.you": { en: "This is you!", es: "¡Eres tú!" },
  "card.isFriend": { en: "Friends", es: "Amigos" },
  "card.addFriend": { en: "Add friend", es: "Agregar amigo" },
  "card.block": { en: "Block", es: "Bloquear" },
  "card.unblock": { en: "Unblock", es: "Desbloquear" },
  "card.blockedNote": {
    en: "Blocked: you won't see their chat messages or reactions.",
    es: "Bloqueado: no verás sus mensajes ni reacciones.",
  },

  // Shop
  "shop.title": { en: "SHOP", es: "TIENDA" },
  "shop.colors": { en: "Frog colors", es: "Colores" },
  "shop.hats": { en: "Hats", es: "Sombreros" },
  "shop.costumes": { en: "Costumes", es: "Disfraces" },
  "shop.buy": { en: "Buy", es: "Comprar" },
  "shop.owned": { en: "Owned", es: "Tuyo" },
  "shop.free": { en: "Free", es: "Gratis" },
  "shop.need": { en: "Need {n} more", es: "Faltan {n}" },
  "shop.tryingOn": { en: "Trying on", es: "Probando" },
  "shop.bought": { en: "Bought!", es: "¡Comprado!" },
  // Outfits that are given, not sold (catalog.ts, "reward").
  "reward.signup": { en: "Sign-up reward", es: "Premio de registro" },
  "reward.streak5": { en: "5-day streak", es: "Racha de 5 días" },
  "reward.streak10": { en: "10-day streak", es: "Racha de 10 días" },
  "reward.how.signup": {
    en: "Free when you sign in with email on your profile.",
    es: "Gratis al iniciar sesión con tu correo en tu perfil.",
  },
  "reward.how.streak5": {
    en: "Free when you collect the daily gift 5 days in a row.",
    es: "Gratis al recoger el regalo diario 5 días seguidos.",
  },
  "reward.how.streak10": {
    en: "Free when you collect the daily gift 10 days in a row.",
    es: "Gratis al recoger el regalo diario 10 días seguidos.",
  },

  // Friends
  "friends.title": { en: "FRIENDS", es: "AMIGOS" },
  "friends.invite": { en: "Invite a friend", es: "Invita a un amigo" },
  "friends.yourCode": { en: "Your friend code", es: "Tu código de amigo" },
  "friends.copy": { en: "Copy link", es: "Copiar enlace" },
  "friends.copied": { en: "Copied!", es: "¡Copiado!" },
  "friends.add": { en: "Add a friend", es: "Agregar un amigo" },
  "friends.addPlaceholder": {
    en: "Paste a link or code",
    es: "Pega un enlace o código",
  },
  "friends.addButton": { en: "Add", es: "Agregar" },
  "friends.wants": {
    en: "{name} wants to be your friend",
    es: "{name} quiere ser tu amigo",
  },
  "friends.accept": { en: "Add friend", es: "Agregar amigo" },
  "friends.list": { en: "Your friends", es: "Tus amigos" },
  "friends.empty": {
    en: "No friends yet. Send your link to get started.",
    es: "Aún no tienes amigos. Envía tu enlace para empezar.",
  },
  "friends.remove": { en: "Remove", es: "Quitar" },
  "friends.profile": { en: "Profile", es: "Perfil" },
  "friends.added": { en: "Friend added!", es: "¡Amigo agregado!" },
  "friends.exists": { en: "Already your friend.", es: "Ya es tu amigo." },
  "friends.self": {
    en: "That is your own code.",
    es: "Ese es tu propio código.",
  },
  "friends.invalid": {
    en: "That does not look like a friend code.",
    es: "Eso no parece un código de amigo.",
  },
  "friends.unnamed": { en: "A frog", es: "Una rana" },

  // Settings
  "settings.title": { en: "SETTINGS", es: "AJUSTES" },
  "settings.language": { en: "Language", es: "Idioma" },
  "settings.lowPower": { en: "Low power mode", es: "Modo de bajo consumo" },
  "settings.autocorrect": { en: "Autocorrect", es: "Autocorrección" },
  "settings.testing": { en: "Testing tools", es: "Herramientas de prueba" },
  "settings.testBattle": {
    en: "Win a test battle",
    es: "Ganar batalla de prueba",
  },
  "settings.testLevel": { en: "+1 mastery", es: "+1 maestría" },
  "settings.testRank": { en: "+1 rank", es: "+1 rango" },
  "settings.testFlies": { en: "+250 Flies", es: "+250 Moscas" },
  "settings.reset": { en: "Reset my save", es: "Borrar mi partida" },
  "settings.resetConfirm": {
    en: "Tap again to erase",
    es: "Toca otra vez para borrar",
  },
} as const;

export type MessageKey = keyof typeof MESSAGES;

/* Drops values into the {curly} spots of a text. */
export function fill(text: string, values?: Record<string, string | number>) {
  if (!values) return text;
  return text.replace(/\{(\w+)\}/g, (whole, name) =>
    name in values ? String(values[name]) : whole,
  );
}
