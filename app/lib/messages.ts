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
  "home.casualNote": { en: "with friends", es: "con amigos" },
  "home.rankedNote": { en: "for glory", es: "por la gloria" },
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
    en: "Teams of two race each other in a knockout bracket.",
    es: "Equipos de dos compiten en eliminatorias.",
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
  "lobby.publicTip": {
    en: "Tip: make the room public and strangers will fill the empty seats.",
    es: "Consejo: haz la sala pública y los desconocidos llenarán los asientos.",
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
  "settings.autocorrectPreview": {
    en: "Would lock in: {word}",
    es: "Se elegiría: {word}",
  },
  "game.thinking": { en: "Thinking", es: "Pensando" },
  "game.ready": { en: "Ready!", es: "¡Lista!" },
  "game.through": { en: "You're through!", es: "¡Pasaron!" },
  "game.throughHelp": {
    en: "Keep Jinxing until time runs out for bonus Flies.",
    es: "Sigan haciendo Jinx hasta que acabe el tiempo para ganar Moscas extra.",
  },
  "game.outJinxed": { en: "OUT-JINXED!", es: "¡LES GANARON!" },
  "game.outJinxedHelp": {
    en: "The other team jinxed first",
    es: "El otro equipo hizo Jinx primero",
  },
  "game.spectate": { en: "SPECTATE", es: "MIRAR" },
  "game.resume": { en: "RESUME", es: "SEGUIR" },
  "game.leaveMatch": { en: "Leave match", es: "Salir de la partida" },
  "game.leaveNow": { en: "LEAVE", es: "SALIR" },
  "game.theyFirst": {
    en: "They Jinxed first!",
    es: "¡Ellos hicieron Jinx primero!",
  },
  "game.theyFirstHelp": {
    en: "You can still Jinx for bonus Flies before time runs out.",
    es: "Aún pueden hacer Jinx para ganar Moscas extra antes de que acabe el tiempo.",
  },
  "game.bonus": { en: "Bonus chain", es: "Cadena extra" },
  "game.jinxedAt": { en: "Jinx at {t}", es: "Jinx en {t}" },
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
  "game.waitingOvertime": {
    en: "Some matches went to overtime.",
    es: "Algunos partidos están en tiempo extra.",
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
  "result.only": { en: "Only team to Jinx", es: "Único equipo en hacer Jinx" },
  "result.overtime": { en: "Won in overtime", es: "Ganaron en tiempo extra" },
  "result.coin": { en: "Won the lily-pad flip", es: "Ganaron el volado" },
  "result.bye": { en: "Bye", es: "Pase directo" },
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
    es: "{team} ganó el torneo",
  },

  // Ranked
  "ranked.title": { en: "RANKED", es: "RANGO" },
  "ranked.yourRank": { en: "Your rank", es: "Tu rango" },
  "ranked.toRankUp": {
    en: "{n} points to rank up",
    es: "{n} puntos para subir de rango",
  },
  "ranked.points": { en: "rank points", es: "puntos de rango" },
  "ranked.find": { en: "FIND MATCH", es: "BUSCAR PARTIDA" },
  "ranked.vsBots": { en: "VS BOTS", es: "CONTRA BOTS" },
  "ranked.vsBotsHelp": {
    en: "Starts right away. Your teammate is a sharp computer frog, and the other teams get tougher as your rank goes up.",
    es: "Empieza al instante. Tu compañero es una rana de la computadora muy lista, y los otros equipos se vuelven más difíciles al subir de rango.",
  },
  "ranked.vsBotsButton": { en: "PLAY NOW", es: "JUGAR YA" },
  "ranked.vsBotsButtonSmall": {
    en: "Play vs bots instead",
    es: "Mejor jugar contra bots",
  },
  "ranked.vsPlayers": { en: "VS PLAYERS", es: "CONTRA JUGADORES" },
  "ranked.vsPlayersHelp": {
    en: "Real people only, with random teammates. A tournament starts when 16 frogs are searching at once.",
    es: "Solo personas reales, con compañeros al azar. El torneo empieza cuando 16 ranas buscan a la vez.",
  },
  "ranked.vsPlayersButton": { en: "FIND PLAYERS", es: "BUSCAR JUGADORES" },
  "ranked.searchingPlayers": {
    en: "Looking for real players…",
    es: "Buscando jugadores reales…",
  },
  "ranked.playersSearching": {
    en: "{n} of {max} players searching",
    es: "{n} de {max} jugadores buscando",
  },
  "ranked.notEnough": {
    en: "Not many frogs are online yet. Keep searching, or play against bots in the meantime.",
    es: "Aún no hay muchas ranas conectadas. Sigue buscando o juega contra bots mientras tanto.",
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
    en: "Your teammate is a real person! Leaving early will cost you rank points and give you a strike.",
    es: "¡Tu compañero es una persona real! Salir antes te costará puntos de rango y recibirás una falta.",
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
  "ranked.strikeTitle": { en: "Strike {n}!", es: "¡Falta {n}!" },
  "ranked.strikeToast": {
    en: "You left a match against real players. 3 strikes and you get a timeout from playing with people.",
    es: "Saliste de una partida con jugadores reales. Con 3 faltas no podrás jugar con personas por un rato.",
  },
  "ranked.bannedToast": {
    en: "Too many matches left early. You can't play against people for a while. Bots are still open!",
    es: "Saliste de demasiadas partidas. No puedes jugar con personas por un rato. ¡Los bots siguen abiertos!",
  },
  "ranked.strikeWarn": {
    en: "Warning: you have {n} of 3 strikes for leaving matches against players. Strikes clear after a day.",
    es: "Aviso: tienes {n} de 3 faltas por salir de partidas con jugadores. Se borran después de un día.",
  },
  "ranked.banned": {
    en: "You left too many matches. You can play against people again in {t}.",
    es: "Saliste de demasiadas partidas. Podrás jugar con personas otra vez en {t}.",
  },
  "result.levelUp": { en: "LEVEL UP!", es: "¡SUBISTE DE NIVEL!" },
  "result.levelShort": { en: "LVL", es: "NIV" },
  "result.bonus": { en: "Beginner bonus ×{n}", es: "Bono de novato ×{n}" },
  "game.practice": { en: "Practice", es: "Práctica" },
  "game.errRude": {
    en: "Let's keep it friendly.",
    es: "Mantengámoslo amistoso.",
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
    en: "You and your teammate each type any word, in secret.",
    es: "Tú y tu compañero escriben una palabra cualquiera, en secreto.",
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
    en: "Each word can be used once per chain. Plurals, accents and capitals don't matter, and English matches Spanish.",
    es: "Cada palabra se usa una sola vez por cadena. Los plurales, acentos y mayúsculas no importan, y el inglés coincide con el español.",
  },
  "how.example": { en: "Watch an example", es: "Mira un ejemplo" },
  "how.modes": { en: "Ways to play", es: "Formas de jugar" },
  "how.duo": {
    en: "1v1 Duo — you and a friend, just for fun.",
    es: "Dúo 1v1 — tú y un amigo, solo por diversión.",
  },
  "how.tournament": {
    en: "2v2 Tournament — up to 8 teams in a casual knockout.",
    es: "Torneo 2v2 — hasta 8 equipos en eliminatorias casuales.",
  },
  "how.ranked": {
    en: "Ranked — play vs bots right away, or vs real players with random teammates. Jinx first to advance.",
    es: "Rango — juega contra bots al instante, o contra jugadores reales con compañeros al azar. El primero en hacer Jinx avanza.",
  },
  "how.tips": { en: "Good to know", es: "Bueno saber" },
  "how.tip1": {
    en: "After a miss you'll see how close you were: Hot, Warm or Cold.",
    es: "Después de fallar verás qué tan cerca estuvieron: Caliente, Tibio o Frío.",
  },
  "how.tip2": {
    en: "In a game you can send quick reactions, but there's no chat. No telling your teammate the word!",
    es: "En la partida puedes enviar reacciones rápidas, pero no hay chat. ¡Nada de decirle la palabra a tu compañero!",
  },
  "how.tip3": {
    en: "Movies, games and famous names count too: wizard + glasses could be Harry Potter. Small typos are forgiven.",
    es: "Las películas, juegos y famosos también cuentan: mago + lentes podría ser Harry Potter. Se perdonan los errores pequeños.",
  },
  "how.tryIt": { en: "PRACTICE NOW", es: "PRACTICAR YA" },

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

  // Sound
  "settings.sound": { en: "Sound effects", es: "Efectos de sonido" },
  "settings.soundHelp": {
    en: "Little beeps and fanfares while you play.",
    es: "Pequeños sonidos y fanfarrias mientras juegas.",
  },
  "settings.music": { en: "Music", es: "Música" },
  "settings.musicHelp": {
    en: "A song that plays during matches.",
    es: "Una canción que suena durante las partidas.",
  },
  "settings.musicVolume": { en: "Music volume", es: "Volumen de la música" },

  // Words used on several pages
  "common.level": { en: "Level {n}", es: "Nivel {n}" },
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
  "profile.rankHelp": {
    en: "Win Ranked games to climb.",
    es: "Gana partidas de Rango para subir.",
  },
  "profile.frog": { en: "Your frog", es: "Tu rana" },
  "profile.moreInShop": {
    en: "Get more in the shop",
    es: "Consigue más en la tienda",
  },
  "profile.banner": { en: "Banner", es: "Banner" },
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
  "profile.unlockHelp": {
    en: "New banners and frames unlock as you level up. The moving frames are the hardest to get!",
    es: "Los banners y marcos nuevos se desbloquean al subir de nivel. ¡Los marcos animados son los más difíciles de conseguir!",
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
  "shop.earn": {
    en: "Earn Flies by leveling up and winning battles.",
    es: "Gana Moscas al subir de nivel y ganar batallas.",
  },
  "shop.bought": { en: "Bought!", es: "¡Comprado!" },

  // Friends
  "friends.title": { en: "FRIENDS", es: "AMIGOS" },
  "friends.invite": { en: "Invite a friend", es: "Invita a un amigo" },
  "friends.inviteHelp": {
    en: "Send your link with any app. When your friend opens it, they can add you.",
    es: "Envía tu enlace con cualquier app. Cuando tu amigo lo abra, podrá agregarte.",
  },
  "friends.yourCode": { en: "Your friend code", es: "Tu código de amigo" },
  "friends.copy": { en: "Copy link", es: "Copiar enlace" },
  "friends.copied": { en: "Copied!", es: "¡Copiado!" },
  "friends.more": { en: "More", es: "Más" },
  "friends.shareText": {
    en: "Join me on JINX! Add me as a friend:",
    es: "¡Juega JINX! conmigo. Agrégame como amigo:",
  },
  "friends.pasteHelp": {
    en: "Link copied. Paste it into a message in {app}.",
    es: "Enlace copiado. Pégalo en un mensaje de {app}.",
  },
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
  "friends.localNote": {
    en: "Friends are saved on this device for now. Playing together online arrives with multiplayer.",
    es: "Por ahora los amigos se guardan en este dispositivo. Jugar en línea llegará con el multijugador.",
  },

  // Settings
  "settings.title": { en: "SETTINGS", es: "AJUSTES" },
  "settings.language": { en: "Language", es: "Idioma" },
  "settings.lowPower": { en: "Low power mode", es: "Modo de bajo consumo" },
  "settings.lowPowerHelp": {
    en: "Fewer animations. Easier on batteries and older devices.",
    es: "Menos animaciones. Mejor para la batería y los dispositivos antiguos.",
  },
  "settings.colorblind": { en: "Colorblind mode", es: "Modo daltónico" },
  "settings.colorblindHelp": {
    en: "Adds a shape to every frog color, so nothing depends on color alone.",
    es: "Añade una figura a cada color de rana, para no depender solo del color.",
  },
  "settings.autocorrect": { en: "Autocorrect", es: "Autocorrección" },
  "settings.autocorrectHelp": {
    en: "Fixes likely typos before your word is locked in, so a slip of the finger never costs you a Jinx.",
    es: "Corrige posibles errores antes de elegir tu palabra, para que un dedazo nunca te cueste un Jinx.",
  },
  "settings.tryIt": { en: "Try it here", es: "Pruébalo aquí" },
  "settings.tryPlaceholder": { en: "Type a word", es: "Escribe una palabra" },
  "settings.testing": { en: "Testing tools", es: "Herramientas de prueba" },
  "settings.testingHelp": {
    en: "Shortcuts for trying levels, the shop and ranks without playing. Remove before launch.",
    es: "Atajos para probar niveles, la tienda y los rangos sin jugar. Quitar antes del lanzamiento.",
  },
  "settings.testBattle": {
    en: "Win a test battle",
    es: "Ganar batalla de prueba",
  },
  "settings.testLevel": { en: "+1 level", es: "+1 nivel" },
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
