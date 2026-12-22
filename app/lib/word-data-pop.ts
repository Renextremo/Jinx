/*
 * word-data-pop.ts
 * ----------------
 * Pop culture: shows, movies, anime, games, music, sports stars, brands,
 * internet people and characters. Knowing a name does three things: the
 * game never says it is not a real word, autocorrect never changes it into
 * another word, and it can be warm or hot ("Dr House" + "hospital").
 *
 *   POP_WORDS   ordinary words used below that the game did not know yet, with
 *               their Spanish.
 *   POP_TOPICS  a name and the words people think of with it. Same format as
 *               word-data.ts: "topic: word, word, word".
 *   POP_KINDS   kinds of things and names that are one of them.
 *   POP_ALIASES other ways of writing a name. Format: name: other, other
 *   POP_NUMBERS names with numbers in them, which would otherwise be refused.
 *               Format: what people type = the name in the lists above
 *
 * Names are the same in both languages. Write "english|español" only when they
 * are not. Letters and spaces only (except in POP_NUMBERS).
 */

export const POP_WORDS = `
survive|sobrevivir, drug|droga, laboratory|laboratorio, airplane|avión, prison|prisión, demon|demonio, invention|invento, murder|asesinato, answer|respuesta, barrel|barril, soap opera|telenovela, grandfather|abuelo, platypus|ornitorrinco, notebook|cuaderno, name|nombre, hunter|cazador, eyebrows|cejas, eyebrow|ceja, butt|trasero, digital|digital, comet|cometa, fat|gordo, bomb|bomba, terrorist|terrorista, virus|virus, titan|titán, crazy|loco, lantern|linterna, revenge|venganza, bicycle|bicicleta, feet|pies, father|padre, mother|madre, sheriff|sheriff, infinity|infinito, red hair|pelirrojo, balcony|balcón, prize|premio, chill|relajarse, sweden|suecia, chips|papitas, spread|untar, top hat|sombrero de copa, reverse|reversa, bass|bajo, yesterday|ayer, hello|hola, weird|raro, espresso|expreso, chandelier|candelabro, bullet|bala, glitter|brillantina, cuba|cuba, commercial|comercial, norway|noruega, handsome|guapo, croatia|croacia, goalkeeper|portero, cannon|cañón, europe|europa, wrestling|lucha libre, bandana|paliacate, switzerland|suiza, serbia|serbia, slap|cachetada, austria|austria, nice|amable, click|clic, blindfold|venda, director|director, hope|esperanza, revolution|revolución, nun|monja, emperor|emperador, wheelchair|silla de ruedas, light bulb|foco, telescope|telescopio, underwear|ropa interior, lid|tapa, orc|orco, crowbar|palanca, pose|pose, pony|poni, texas|texas, jamaica|jamaica, prime|prime, chat|chat, gangster|gángster, trivia|trivia, virgin|virgen, dancing queen|dancing queen, philadelphia|filadelfia, strange|extraño, detective|detective
`;

export const POP_TOPICS = `
dr house: doctor, house, hospital, medicine, cane|bastón, pill, sarcasm|sarcasmo, hugh laurie, vicodin, diagnosis|diagnóstico, lupus, wilson, tv show
breaking bad: walter white, jesse pinkman, heisenberg, chemistry|química, teacher, saul goodman, blue, desert, crystal|cristal, gus fring, los pollos hermanos, tv show
better call saul: saul goodman, lawyer, breaking bad, jimmy mcgill, kim wexler, tv show
the office: office, michael scott, dwight schrute, jim halpert, pam beesly, paper, boss, dunder mifflin, stapler|engrapadora, tv show
friends: ross, rachel, monica, chandler, joey, phoebe, coffee, couch, central perk, new york, tv show
the big bang theory: sheldon cooper, science, physics|física, bazinga, nerd, penny, leonard, tv show
how i met your mother: barney stinson, ted mosby, umbrella, legendary|legendario, bar, suit, tv show
modern family: family, gloria, funny, tv show
brooklyn nine nine: police, jake peralta, new york, captain holt, tv show
seinfeld: jerry seinfeld, kramer, george costanza, new york, soup, tv show
two and a half men: charlie sheen, beach, jake, tv show
malcolm in the middle: family, brother, bryan cranston, school, tv show
the fresh prince|el príncipe del rap: will smith, carlton, prince, bel air, rap, tv show
full house|tres por tres: family, uncle jesse, michelle tanner, tv show
greys anatomy: doctor, hospital, surgery|cirugía, meredith grey, love, tv show
the walking dead: zombie, apocalypse, rick grimes, daryl, negan, brain, survive|sobrevivir, tv show
the last of us: zombie, joel, ellie, mushroom, survive, video game, tv show
black mirror: mirror, black, technology|tecnología, future, phone, tv show
money heist|la casa de papel: money, mask, red, bank, robbery|robo, dali, tokyo, the professor, bella ciao, tv show
peaky blinders: tommy shelby, hat, gangster, england, razor|navaja, smoke, tv show
the sopranos: mafia, tony soprano, gangster, italy, new jersey, tv show
narcos: pablo escobar, drug, colombia, police, money, tv show
dexter: serial killer|asesino serial, blood, knife, police, laboratory, miami, tv show
lost: island, airplane, survive, jungle, tv show
prison break: prison, escape, tattoo, michael scofield, brother, tv show
house of the dragon: dragon, targaryen, throne, game of thrones, fire, tv show
jon snow: winter, sword, wolf, game of thrones, snow, know nothing
daenerys targaryen: dragon, queen, fire, game of thrones, blonde
the witcher: geralt, sword, monster, witch, magic, medal, video game, tv show
the mandalorian: baby yoda, star wars, helmet|casco, space, bounty hunter|cazarrecompensas, tv show
the boys: superhero, homelander, billy butcher, blood, laser, tv show
bridgerton: love, dance, dress, duke|duque, queen, england, tv show
euphoria: zendaya, glitter|brillantina, makeup, school, drug, tv show
gossip girl: new york, blair waldorf, serena, fashion, secret, rich, tv show
the vampire diaries: vampire, damon, stefan, elena, blood, love, tv show
twilight|crepúsculo: vampire, werewolf, bella swan, edward cullen, jacob, apple, love, forest, blood
riverdale: archie, jughead, betty, veronica, tv show
glee: sing, school, music, choir|coro, tv show
the crown: queen, crown, england, queen elizabeth, tv show
supernatural: demon, sam winchester, dean winchester, car, brother, ghost, tv show
the x files|los expedientes secretos x: alien, mulder, scully, ufo, mystery, tv show
doctor who: doctor, tardis, time travel|viaje en el tiempo, england, dalek, space, tv show
star trek: spaceship, space, spock, captain kirk, enterprise, ears, planet
twin peaks: mystery, forest, coffee, owl, tv show
the twilight zone: mystery, strange|extraño, tv show
alf: alien, cat, melmac, puppet, family, tv show
baywatch|guardianes de la bahía: beach, red, lifeguard|salvavidas, swim, pamela anderson, tv show
macgyver: knife, invention, tape, tv show
columbo: detective, coat, tv show
csi: detective, murder, laboratory, police, tv show
the good doctor: doctor, hospital, autism|autismo, tv show
the bear: chef, kitchen, restaurant, sandwich, chicago, tv show
ted lasso: soccer, coach, mustache, england, tv show
succession: money, family, company|empresa, tv show
the umbrella academy: umbrella, superhero, tv show
cobra kai: karate, snake, karate kid, johnny lawrence, tv show
karate kid: karate, mr miyagi, daniel larusso, crane kick, wax|cera, movie
keeping up with the kardashians: kim kardashian, kylie jenner, family, rich, tv show
shark tank: shark, money, business|negocio, invention, tv show
masterchef: chef, kitchen, cook, gordon ramsay, food, tv show
saturday night live: comedy|comedia, new york, funny, night, tv show
jeopardy: question, answer, trivia, tv show
wheel of fortune|la rueda de la fortuna: wheel, luck, money, letter, tv show
el chavo del ocho: barrel, quico, don ramon, la chilindrina, chespirito, neighborhood|vecindario, mexico, doña florinda, profesor jirafales, tv show
el chapulin colorado: red, grasshopper, hammer, chespirito, hero, mexico, superhero, heart
la rosa de guadalupe: rose, virgin|virgen, mexico, wind, miracle|milagro, tv show
la familia peluche: plush|peluche, ludovico, family, pink, tv show
rebelde: rbd, school, uniform, music, mexico, tv show
betty la fea: ugly, glasses, colombia, office, braces|frenos, tv show
la usurpadora: twin|gemelo, mexico, soap opera|telenovela
pasion de gavilanes: horse, brother, colombia, soap opera
cantinflas: mexico, mustache, movie, funny, pants
rick and morty: portal, rick sanchez, science, grandfather, pickle rick, space, cartoon
family guy|padre de familia: peter griffin, stewie, brian griffin, dog, family, cartoon
south park: cartman, kenny, colorado, snow, kyle, cartoon
american dad: stan smith, roger, alien, flag, cartoon
futurama: bender, fry, leela, robot, future, spaceship, cartoon
bojack horseman: horse, actor, hollywood, sad, cartoon
adventure time|hora de aventura: finn, jake the dog, princess bubblegum, ice king, marceline, sword, cartoon
gravity falls|un verano de misterios: dipper, mabel, bill cipher, triangle, mystery, forest, pig, cartoon
regular show|un show más: mordecai, rigby, bird, raccoon, park, cartoon
the amazing world of gumball|el increíble mundo de gumball: gumball, darwin, cat, fish, cartoon
phineas and ferb|phineas y ferb: perry the platypus, doofenshmirtz, summer, candace, invention, triangle, cartoon
perry the platypus|perry el ornitorrinco: platypus, hat, agent, secret, green
ed edd n eddy: jawbreaker, candy, cartoon
courage the cowardly dog|coraje el perro cobarde: dog, pink, scary, farm, cartoon
the powerpuff girls|las chicas superpoderosas: blossom, bubbles, buttercup, mojo jojo, girl, cartoon
dexters laboratory|el laboratorio de dexter: laboratory, science, sister, glasses, cartoon
johnny bravo: muscle, hair, mama, cartoon
the fairly oddparents|los padrinos mágicos: cosmo, wanda, timmy turner, wish, wand, fairy, cartoon
jimmy neutron: science, hair, goddard, sheen, rocket, cartoon
danny phantom: ghost, portal, cartoon
hey arnold|oye arnold: football, helga, hat, city, cartoon
rugrats: baby, tommy pickles, angelica, diaper|pañal, cartoon
bluey: dog, bingo, australia, family, blue, cartoon
peppa pig: pig, pink, mud|lodo, george pig, england, jump, cartoon
paw patrol|patrulla canina: dog, police, chase, marshall, rescue|rescate, cartoon
dora the explorer|dora la exploradora: backpack, map, boots, monkey, swiper, spanish, cartoon
thomas the tank engine|thomas el tren: train, blue, smoke, cartoon
teletubbies: tinky winky, sun, baby, dipsy, laa laa, rabbit
barney: dinosaur, purple, hug, sing, kid
bob the builder|bob el constructor: hammer, helmet, build, truck, cartoon
pocoyo: duck, elly, blue, hat, cartoon
caillou: bald, yellow, boy, cartoon
the smurfs|los pitufos: blue, mushroom, gargamel, smurfette, small, cartoon
looney tunes: bugs bunny, daffy duck, porky pig, tweety, sylvester, cartoon, warner bros
bugs bunny: rabbit, carrot, whats up doc, looney tunes, ears, gray
the road runner|el correcaminos: wile e coyote, bird, desert, fast, acme, beep beep, looney tunes
tweety|piolín: yellow, bird, cage, sylvester, looney tunes
tom and jerry|tom y jerry: cat, mouse, cheese, chase, cartoon
popeye: spinach, sailor, muscle, pipe, olive oyl, cartoon
the pink panther|la pantera rosa: pink, panther, detective, cartoon
the flintstones|los picapiedra: fred flintstone, caveman|cavernícola, dinosaur, rock, yabba dabba doo, cartoon
the jetsons|los supersónicos: future, space, robot, cartoon
garfield: cat, lasagna|lasaña, orange, monday, lazy, odie, cartoon
snoopy: dog, charlie brown, peanuts, red, woodstock, cartoon
hello kitty: cat, bow, pink, sanrio, japan, cute
squidward|calamardo: clarinet|clarinete, spongebob, squid, grumpy, krusty krab
mr krabs|don cangrejo: crab, money, krusty krab, spongebob, red
plankton: spongebob, small, krabby patty, evil, green
patrick star|patricio estrella: star, pink, starfish, spongebob, rock, dumb|tonto
homer simpson: donut, beer, the simpsons, yellow, bald, doh
bart simpson: skateboard, the simpsons, yellow, school, spiky
teen titans|los jóvenes titanes: robin, raven, starfire, cyborg, beast boy, superhero, cartoon
totally spies|tres espías sin límite: spy, girl, cartoon
he man: sword, skeletor, castle, tiger, cartoon
thundercats: cat, sword, cartoon
transformers: robot, car, optimus prime, bumblebee, megatron, truck, toy
my little pony|mi pequeño pony: pony, rainbow, unicorn, friendship|amistad, cartoon
monster high: doll, frankenstein, draculaura, vampire, school
miraculous ladybug: ladybug, paris, cat, superhero, cartoon
arcane: jinx, vi, league of legends, blue, cartoon
invincible: superhero, omni man, blood, cartoon
goku: dragon ball, kamehameha, saiyan, hair, strong, fight, orange, vegeta, monkey
vegeta: dragon ball, prince, saiyan, goku, proud|orgulloso, bulma
dragon ball: goku, vegeta, piccolo, gohan, krillin, frieza, ball, dragon, saiyan, anime
kamehameha: goku, wave, energy, dragon ball, blue
naruto: ninja, sasuke, ramen, fox, orange, kakashi, sakura, headband|bandana, hokage, anime
sasuke uchiha: naruto, sharingan, ninja, itachi, revenge|venganza
one piece: pirate, luffy, zoro, treasure, hat, ship, nami, sanji, anime
luffy: one piece, hat, pirate, rubber|goma, meat, captain
attack on titan|ataque a los titanes: giant, wall, eren, mikasa, levi ackerman, sword, anime
demon slayer|guardianes de la noche: tanjiro, nezuko, demon, sword, zenitsu, inosuke, anime
nezuko: demon slayer, bamboo, demon, pink, sister
jujutsu kaisen: gojo, sukuna, yuji itadori, curse|maldición, finger, anime
gojo satoru: jujutsu kaisen, blue, eyes, blindfold|venda, strong
my hero academia: deku, all might, bakugo, superhero, school, todoroki, anime
death note: notebook, light yagami, ryuk, apple, name, dead, anime
fullmetal alchemist: edward elric, alphonse, alchemy|alquimia, metal, armor, brother, anime
hunter x hunter: gon, killua, hisoka, hunter, anime
bleach: ichigo, sword, soul, anime
one punch man: saitama, bald, punch, superhero, hero, anime
chainsaw man: denji, chainsaw|motosierra, demon, pochita, makima, anime
spy x family: anya, spy, family, peanut, anime
tokyo ghoul: kaneki, mask, blood, anime
jojos bizarre adventure: jotaro, dio, pose, stand, anime
saint seiya|los caballeros del zodiaco: pegasus, zodiac, armor, anime
sailor moon: moon, usagi, cat, tuxedo mask, girl, anime, uniform
captain tsubasa|supercampeones: soccer, ball, oliver atom, anime
haikyuu: volleyball, hinata, jump, anime
evangelion: robot, shinji, rei ayanami, asuka, anime
cowboy bebop: spike spiegel, space, cowboy, jazz, anime
astro boy: robot, boy, anime
doraemon: cat, robot, blue, nobita, pocket|bolsillo, anime
shin chan: boy, eyebrows, butt, funny, anime
yugioh: card, pharaoh, blue eyes white dragon, dark magician, yugi, anime
beyblade: spinning top|trompo, spin, toy, anime
digimon: digital, monster, agumon, tai, anime
studio ghibli: totoro, spirited away, miyazaki, anime, howls moving castle, ponyo
spirited away|el viaje de chihiro: chihiro, no face, studio ghibli, bath, dragon, pig, witch
my neighbor totoro|mi vecino totoro: totoro, studio ghibli, forest, umbrella, cat bus, rain
totoro: studio ghibli, gray, forest, umbrella, soft
howls moving castle|el increíble castillo vagabundo: castle, studio ghibli, wizard, fire
your name: comet, love, japan, anime
akira: motorcycle, red, tokyo, anime
charizard: pokemon, fire, dragon, orange, wing
charmander: pokemon, fire, tail, orange
bulbasaur: pokemon, grass, green, plant
squirtle: pokemon, water, turtle, blue
eevee: pokemon, fox, cute, brown
mewtwo: pokemon, purple, psychic|psíquico, strong, mew
jigglypuff: pokemon, pink, sing, sleep
snorlax: pokemon, sleep, fat, eat
gengar: pokemon, ghost, purple, smile
psyduck: pokemon, duck, yellow, headache|dolor de cabeza
ash ketchum: pokemon, hat, trainer, pikachu
team rocket|equipo rocket: pokemon, meowth, jessie, james, rocket
luigi: mario, green, ghost, brother, mustache, nintendo
bowser: mario, turtle, fire, spiky, castle, nintendo
princess peach|princesa peach: mario, pink, princess, castle, nintendo
yoshi: mario, dinosaur, green, egg, tongue, nintendo
toad: mario, mushroom, kart, nintendo
mario kart: car, race, banana, blue shell, rainbow, nintendo, mario
donkey kong: monkey, banana, barrel, gorilla, nintendo
kirby: pink, eat, round, star, nintendo
animal crossing: animal, island, tom nook, house, nintendo
super smash bros: fight, mario, nintendo, video game
metroid: samus, space, armor, nintendo
nintendo switch: nintendo, video game, controller, zelda, mario
playstation: video game, controller, sony, console, god of war
xbox: video game, controller, microsoft, console, halo, green
halo: master chief, alien, xbox, shoot, video game
god of war: kratos, axe, god, greece, video game
call of duty: war, gun, soldier, shoot, video game
counter strike: gun, bomb, terrorist, shoot, video game
valorant: gun, jett, shoot, riot games, video game
overwatch: tracer, gun, hero, video game
league of legends: jinx, teemo, yasuo, riot games, champion, video game
dota: hero, tower, video game
world of warcraft: orc, elf, sword, horde, video game
skyrim: dragon, sword, snow, dovahkiin, video game
elden ring: ring, sword, boss, hard, video game
dark souls: sword, hard, boss, dead, video game
grand theft auto: car, police, gun, los santos, crime, video game
red dead redemption: cowboy, arthur morgan, horse, gun, desert, video game
the sims: house, family, pool, green, diamond, video game
roblox: block, kid, game, build, robux, video game
clash royale: card, king, tower, video game
clash of clans: village, barbarian|bárbaro, build, video game
candy crush: candy, phone, color, sugar, video game
fall guys: jelly, race, fall, crown, video game
five nights at freddys: freddy fazbear, pizza, night, robot, scary, chica, foxy, video game
undertale: sans, papyrus, skeleton, flowey, video game
hollow knight: knight, bug, sword, video game
cuphead: cup, boss, cartoon, video game
portal: cake, glados, blue, orange, video game
half life: gordon freeman, crowbar, science, video game
resident evil: zombie, virus, leon kennedy, umbrella, mansion, video game
silent hill: fog, pyramid head, scary, nurse, video game
metal gear solid: solid snake, box, spy, video game
final fantasy: sword, cloud strife, sephiroth, chocobo, magic, video game
street fighter: ryu, hadouken, chun li, fight, ken, video game
mortal kombat: scorpion, sub zero, fight, blood, fatality, video game
tekken: fight, video game
guitar hero: guitar, music, rock, video game
just dance: dance, music, video game
crash bandicoot: apple, box, orange, video game
lara croft: tomb raider, gun, archaeologist, adventure, video game
tomb raider: lara croft, tomb|tumba, treasure, video game
assassins creed: ezio, knife, hood|capucha, jump, video game
the avengers: ant man, black widow, hawkeye, scarlet witch, vision, thanos, loki, doctor strange, black panther, marvel
thanos: marvel, glove, purple, snap|chasquido, titan, stone
loki: thor, marvel, god, green, trick, brother
black widow|viuda negra: spider, marvel, spy, red, scarlett johansson
doctor strange: doctor, magic, cape, marvel, time, benedict cumberbatch
black panther|pantera negra: wakanda, marvel, panther, king, africa
wakanda: black panther, africa, marvel
scarlet witch|bruja escarlata: wanda maximoff, red, witch, marvel, magic, vision
guardians of the galaxy|guardianes de la galaxia: groot, rocket raccoon, star lord, gamora, drax, marvel, space, music
groot: tree, i am groot, marvel, guardians of the galaxy, baby
deadpool: red, marvel, sword, mask, ryan reynolds, chimichanga, funny, wolverine
wolverine: claws, marvel, x men, yellow, hugh jackman, metal
x men: professor x, magneto, mutant|mutante, cyclops, storm, wolverine, marvel
venom: black, tongue, spider man, alien, teeth, marvel
green goblin|duende verde: spider man, green, marvel, bomb, crazy
peter parker: spider man, photo, aunt may, web
fantastic four|los cuatro fantásticos: four, human torch, the thing, marvel, doctor doom
daredevil: devil, blind|ciego, red, marvel, lawyer
tony stark: iron man, rich, marvel, robert downey jr, beard
stan lee: marvel, comic, glasses, spider man
wonder woman|mujer maravilla: woman, gal gadot, rope, shield, superhero, crown
aquaman: water, sea, trident|tridente, jason momoa, superhero
flash: fast, lightning, red, run, superhero
green lantern|linterna verde: green, ring, lantern, superhero
justice league|liga de la justicia: superman, batman, wonder woman, flash, aquaman, superhero
joker: clown, batman, laugh, crazy, joaquin phoenix, heath ledger, green, card, smile
harley quinn: joker, batman, bat, margot robbie, crazy, clown
catwoman|gatúbela: cat, batman, black, thief, whip
robin: batman, bird, mask, red
gotham: batman, city, dark, joker, night
the dark knight|el caballero de la noche: batman, joker, heath ledger, christopher nolan, movie
teenage mutant ninja turtles: splinter, shredder, pizza, turtle, ninja, sewer
godzilla: monster, japan, tokyo, dinosaur, giant, king kong, city, lizard
king kong: gorilla, giant, new york, tower, monster, godzilla
terminator: robot, arnold schwarzenegger, sunglasses, future, gun, ill be back
rocky balboa: boxing, sylvester stallone, philadelphia, stairs, glove, raw egg|huevo crudo
rambo: war, sylvester stallone, knife, jungle, gun
gladiator|gladiador: rome, sword, arena, russell crowe, lion, fight
troy|troya: horse, brad pitt, war, greece, achilles
the godfather|el padrino: mafia, vito corleone, horse, gangster, italy, al pacino, offer|oferta
scarface: tony montana, al pacino, gun, miami, money
pulp fiction: quentin tarantino, burger, samuel l jackson, john travolta, dance, gun
kill bill: sword, yellow, blood, uma thurman, quentin tarantino, revenge
fight club|el club de la pelea: soap, fight, brad pitt, secret
forrest gump: run, chocolate, tom hanks, bench, shrimp, feather
back to the future|volver al futuro: marty mcfly, doc brown, delorean, time, clock, car, lightning, future
et: alien, bicycle, moon, phone home, finger, steven spielberg
alien: xenomorph, spaceship, space, sigourney weaver, scary
predator|depredador: alien, jungle, hunter, arnold schwarzenegger
blade runner: robot, future, rain, harrison ford, unicorn
dune|duna: sand, worm, desert, timothee chalamet, spice, zendaya
interstellar|interestelar: space, time, black hole|agujero negro, planet, christopher nolan, astronaut, matthew mcconaughey
inception|el origen: dream, leonardo dicaprio, christopher nolan, spin, city
oppenheimer: bomb, atomic bomb|bomba atómica, science, hat, christopher nolan, cillian murphy
the hunger games|los juegos del hambre: katniss everdeen, arrow, fire, peeta, bread, bird, capitol
katniss everdeen: the hunger games, arrow, bow, braids, jennifer lawrence
divergent|divergente: tris, future, book
maze runner: maze, run, thomas
percy jackson: sea, god, trident, poseidon, book, camp
the chronicles of narnia|las crónicas de narnia: lion, aslan, closet, witch, snow, book
the hobbit|el hobbit: bilbo baggins, dragon, smaug, ring, gandalf, dwarf
gandalf: wizard, beard, you shall not pass, the lord of the rings, staff|bastón mágico
gollum: ring, precious, the lord of the rings, cave, bald
frodo: ring, hobbit, the lord of the rings, sam, feet
legolas: elf, arrow, the lord of the rings, blonde
hermione granger: harry potter, book, witch, emma watson, smart
ron weasley: harry potter, red hair|pelirrojo, rat, wizard, spider
dumbledore: harry potter, wizard, beard, hogwarts, old man
severus snape: harry potter, potion, black, hair, always|siempre
draco malfoy: harry potter, blonde, slytherin, rich
hagrid: harry potter, giant, beard, dragon, egg
dobby: harry potter, elf, sock, free|libre
hogwarts: harry potter, castle, school, magic, gryffindor, slytherin, train
gryffindor: harry potter, lion, red, brave
quidditch: harry potter, broom, ball, golden snitch, flying
darth vader: star wars, black, father, helmet, breathe, luke skywalker, red, mask
luke skywalker: star wars, jedi, lightsaber, darth vader, father
han solo: star wars, chewbacca, harrison ford, spaceship, millennium falcon
chewbacca: star wars, hair, han solo, bear, roar
princess leia|princesa leia: star wars, princess, bun|chongo, hair
artoo detoo|arturito: star wars, robot, blue, small
see threepio|citripio: star wars, robot, gold
baby yoda|bebé yoda: star wars, green, cute, ears, the mandalorian
boba fett: star wars, helmet, hunter
death star|estrella de la muerte: star wars, space, star, laser
buzz lightyear: toy story, space, astronaut, wing, infinity
woody: toy story, cowboy, hat, boots, sheriff
monsters inc: monster, sully, mike wazowski, boo, door, scream, pixar
mike wazowski: monsters inc, green, eye, round
inside out|intensamente: joy, sadness|tristeza, anger|enojo, brain, pixar, feelings|sentimientos
soul: piano, jazz, pixar, music
brave|valiente: merida, arrow, red hair, bear, scotland, pixar
a bugs life|bichos: ant, grasshopper, pixar
luca: sea, italy, vespa, pixar
turning red: red panda|panda rojo, pixar
moana: ocean, maui, heart, boat, island, disney, rooster
encanto: bruno, colombia, mirabel, family, butterfly, house, disney
tangled|enredados: rapunzel, hair, tower, lantern, disney
rapunzel: hair, tower, long, princess, disney
mulan: china, sword, dragon, mushu, war, disney
aladdin: genie, lamp, carpet, jasmine, monkey, desert, disney
beauty and the beast|la bella y la bestia: rose, castle, beast, book, clock, disney
sleeping beauty|la bella durmiente: sleep, kiss, maleficent, princess, disney
maleficent|maléfica: horn, witch, angelina jolie, sleeping beauty, disney
peter pan: captain hook, tinker bell, neverland, flying, green, disney
tinker bell|campanita: fairy, peter pan, green, wing, disney
alice in wonderland|alicia en el país de las maravillas: rabbit, tea, mad hatter, cheshire cat, queen of hearts, hole, disney
dumbo: elephant, ears, flying, circus, disney
bambi: deer, forest, mother, sad, disney
one hundred and one dalmatians|ciento un dálmatas: cruella de vil, dog, spots, coat, disney
lilo and stitch|lilo y stitch: stitch, hawaii, alien, ohana, blue, disney
stitch: alien, blue, lilo and stitch, hawaii, ears
donald duck|pato donald: duck, angry, sailor, disney, mickey mouse
goofy|tribilín: dog, clumsy|torpe, disney, mickey mouse
tarzan|tarzán: jungle, monkey, scream, swing, disney
the jungle book|el libro de la selva: mowgli, baloo, jungle, bear, tiger, disney
pocahontas: river, raccoon, wind, disney
hercules|hércules: strong, god, greece, hades, disney
zootopia: rabbit, fox, police, judy hopps, sloth, disney
big hero six|grandes héroes: baymax, robot, white, balloon, disney
baymax: big hero six, robot, white, doctor
wall e: robot, trash, plant, space, eva, pixar
high school musical: basketball, troy bolton, sing, school, zac efron, disney
hannah montana: miley cyrus, wig, singer, disney
madagascar: lion, penguin, zebra, king julien, alex, dance
how to train your dragon|cómo entrenar a tu dragón: toothless, hiccup, dragon, viking
toothless|chimuelo: dragon, black, how to train your dragon
rio: bird, blue, brazil, parrot
sing: pig, sing, gorilla, music
the lorax: tree, orange, mustache, dr seuss
trolls: hair, sing, color, poppy
the nightmare before christmas|el extraño mundo de jack: jack skellington, halloween, christmas, skeleton, sally, tim burton
corpse bride|el cadáver de la novia: bride, dead, tim burton, wedding
beetlejuice: ghost, stripes, tim burton, dead
edward scissorhands|el joven manos de tijera: scissors, johnny depp, tim burton, hair
charlie and the chocolate factory|charlie y la fábrica de chocolate: willy wonka, chocolate, golden ticket|boleto dorado, oompa loompa, candy
willy wonka: chocolate, candy, hat, johnny depp, factory
coraline: button, door, doll, cat, scary
home alone|mi pobre angelito: kevin mccallister, christmas, house, thief, scream
elf: christmas, will ferrell, green, syrup|jarabe
the polar express|el expreso polar: train, christmas, snow, tom hanks
mean girls|chicas pesadas: regina george, pink, school, wednesday
clueless: cher horowitz, yellow, fashion
legally blonde|legalmente rubia: elle woods, pink, blonde, lawyer, dog
the devil wears prada|el diablo viste a la moda: fashion, miranda priestly, devil, meryl streep
dirty dancing: dance, watermelon, patrick swayze
grease|vaselina: john travolta, dance, sandy, car, sing
la la land: dance, emma stone, ryan gosling, piano, hollywood
mamma mia: abba, greece, wedding, meryl streep
bohemian rhapsody: queen, freddie mercury, song
the greatest showman|el gran showman: circus, hugh jackman, sing
les miserables|los miserables: france, bread, sing
the phantom of the opera|el fantasma de la ópera: mask, opera, rose, sing
hamilton: rap, history, theater
the notebook|diario de una pasión: love, rain, ryan gosling, kiss
romeo and juliet|romeo y julieta: love, poison, shakespeare, balcony, dead
shakespeare: romeo and juliet, theater, book, hamlet, england
it: clown, balloon, pennywise, red, scary, stephen king
pennywise: clown, it, balloon, red, sewer
the exorcist|el exorcista: demon, head, priest, vomit|vómito, scary
the conjuring|el conjuro: annabelle, demon, ghost, scary
annabelle: doll, scary, demon
chucky: doll, knife, scary, red hair
freddy krueger: dream, claws, scary, sleep, hat
jason voorhees: mask, knife, friday|viernes, lake, scary
michael myers: mask, halloween, knife, scary
scream: ghostface, mask, knife, phone, scary
saw|el juego del miedo: puzzle, blood, jigsaw, scary
the shining|el resplandor: hotel, axe, jack nicholson, twin, stephen king
the ring|el aro: well, samara, phone, scary, tape
stephen king: book, scary, it, the shining
hannibal lecter: cannibal|caníbal, brain, wine, anthony hopkins, mask
dracula|drácula: vampire, bat, blood, transylvania, castle, cape
frankenstein: monster, green, lightning, laboratory
the addams family: wednesday, morticia, gomez, uncle fester, hand
fast and furious|rápido y furioso: car, race, vin diesel, family, paul walker, toretto
mission impossible|misión imposible: tom cruise, spy, rope, mask, bomb
top gun: tom cruise, airplane, sunglasses, pilot, maverick
john wick: keanu reeves, gun, dog, suit, pencil
men in black|hombres de negro: will smith, alien, suit, sunglasses, black
the mask|la máscara: green, jim carrey, mask, dog
ace ventura: animal, jim carrey, dolphin, detective
mr bean: bear, rowan atkinson, car, funny, england, turkey
austin powers: spy, dr evil, glasses, teeth
borat: kazakhstan, mustache, funny
napoleon dynamite: llama, dance, vote for pedro
jumanji: game, jungle, robin williams, the rock, board
night at the museum|una noche en el museo: museum, ben stiller, dinosaur, night
the truman show: jim carrey, tv, camera
life of pi|una aventura extraordinaria: tiger, boat, sea
cast away|náufrago: tom hanks, island, wilson, ball
the green mile|milagros inesperados: prison, mouse, stephen king, tom hanks
the shawshank redemption|sueño de fuga: prison, escape, hammer
schindlers list|la lista de schindler: war, list, steven spielberg
the wolf of wall street|el lobo de wall street: money, leonardo dicaprio, wolf, rich
parasite|parásitos: korea, rich, house, stone, oscar
everything everywhere all at once: bagel, rock, multiverse|multiverso
planet of the apes|el planeta de los simios: monkey, caesar, planet
independence day|día de la independencia: alien, will smith, spaceship
percy: percy jackson
oscar: gold, movie, actor, prize, hollywood
grammy: music, prize, singer, gold
hollywood: movie, actor, los angeles, star, famous|famoso, sign|letrero
netflix: movie, tv show, red, watch, chill, couch, popcorn
tudum: netflix
youtube: video, internet, red, subscribe|suscribirse, mr beast, google
mr beast: youtube, money, chocolate, challenge|reto, rich, video
pewdiepie: youtube, sweden, chair, video
logan paul: youtube, boxing, prime
ishowspeed: youtube, cristiano ronaldo, bark
kai cenat: twitch, video
ibai: twitch, spain, boxing, bald
auronplay: twitch, spain, youtube
el rubius: youtube, spain, cat
luisito comunica: youtube, travel, mexico
german garmendia: youtube, chile
markiplier: youtube, mustache, pink, five nights at freddys
twitch: video game, purple, internet, ibai
instagram: photo, like, selfie, phone, story, influencer
facebook: mark zuckerberg, internet, blue, like, friend
mark zuckerberg: facebook, robot, rich, internet
twitter: bird, blue, elon musk, internet
whatsapp: message|mensaje, phone, green, chat
snapchat: ghost, yellow, photo, filter|filtro
discord: chat, video game, internet, purple
spotify: music, green, song, headphones
amazon: box, shop, river, jeff bezos, prime, internet
jeff bezos: amazon, rich, bald, rocket
bill gates: microsoft, rich, computer, windows
steve jobs: apple, iphone, black, glasses
microsoft: computer, bill gates, windows, xbox
chatgpt: robot, question, internet, computer
walmart: shop, cheap|barato, blue, big
costco: shop, big, hot dog, pizza
target: shop, red, circle
ikea: furniture, sweden, blue, yellow, meatball|albóndiga, build
oxxo: mexico, shop, red
burger king: burger, king, crown, whopper, fries
kfc: chicken, colonel sanders, bucket|cubeta, red
subway: sandwich, bread, green, train
taco bell: taco, bell, purple, burrito
dominos: pizza, blue, dice
pizza hut: pizza, red, hat
dunkin donuts: donut, coffee, orange, pink
wendys: burger, red hair, girl
pepsi: soda, blue, coca cola
red bull: wing, energy, bull, drink, formula one
monster energy: green, energy, drink
doritos: chips, orange, cheese, triangle
cheetos: cheese, orange, cheetah, chips, finger
takis: spicy, purple, chips, mexico
pringles: chips, mustache, can
oreo: cookie, milk, black, white
kit kat: chocolate, break|descanso, red
snickers: chocolate, peanut, hungry
nutella: chocolate, hazelnut|avellana, bread, spread
m and m: chocolate, color, candy
skittles: candy, rainbow, color
haribo: bear, jelly, candy
adidas: shoes, stripes, sport, germany
puma: shoes, cat, sport
converse: shoes, star
crocs: shoes, holes, ugly, rubber
gucci: bag, rich, fashion, italy
louis vuitton: bag, rich, fashion, brown, paris
chanel: perfume, bag, fashion, black, paris
supreme: red, skateboard, fashion
rolex: clock, gold, rich, crown
ferrari: car, red, fast, italy, horse, formula one
lamborghini: car, bull, fast, yellow, italy
bugatti: car, fast, rich
porsche: car, fast, germany
bmw: car, germany, blue
toyota: car, japan
volkswagen: car, germany, beetle
harley davidson: motorcycle, eagle, beard
rubiks cube|cubo de rubik: cube, color, puzzle, fast
hot wheels: car, toy, fire, orange
nerf: gun, toy, orange
play doh: color, toy, smell
monopoly|monopolio: money, board, dice, house, top hat
uno: card, color, game, four, reverse
jenga: wood, tower, fall
twister: color, foot, hand
scrabble: letter, word, board
dungeons and dragons|calabozos y dragones: dice, dragon, elf, wizard, game
funko pop: toy, head, big, collection|colección
labubu: toy, bag, teeth, doll
pop it: bubble, toy, color
fidget spinner: spin, toy, finger
beanie babies: toy, teddy bear
tamagotchi: egg, pet, toy, digital
furby: toy, owl, scary, eyes
ozzy osbourne: bat, rock, black sabbath, dark, metal, singer
freddie mercury: queen, mustache, teeth, singer, bohemian rhapsody, yellow
queen: freddie mercury, we will rock you, rock, band
elvis presley: rock, hair, dance, king, las vegas, singer, hips
david bowie: lightning, space, singer, rock
john lennon: the beatles, glasses, peace, imagine
paul mccartney: the beatles, bass, yesterday
ringo starr: the beatles, drum
the rolling stones: tongue, rock, stone, mick jagger, band
led zeppelin: rock, band, stairway to heaven
pink floyd: rock, band, prism|prisma, moon, wall, rainbow
metallica: metal, band, guitar, rock
iron maiden: metal, band, rock
guns n roses: gun, rose, rock, slash, band, hat
ac dc: rock, lightning, band, school, guitar, highway to hell
kiss: kiss, makeup, rock, tongue, band
nirvana: kurt cobain, rock, smile, baby, band, grunge
kurt cobain: nirvana, rock, guitar, blonde
red hot chili peppers: rock, chili, band, california
green day: rock, green, band, punk
linkin park: rock, band, numb
my chemical romance: emo, black, rock, band
fall out boy: rock, band
coldplay: band, yellow, color, concert
u two: rock, band, ireland, bono
gorillaz: band, monkey, cartoon, blue
daft punk: robot, helmet, music, electronic|electrónica, france
abba: dancing queen, sweden, band, mamma mia
bee gees: disco, band, stayin alive
the doors: door, rock, band
radiohead: rock, band, creep
arctic monkeys: monkey, rock, band
imagine dragons: dragon, band, rock
twenty one pilots: pilot, band, number
blink one eighty two: rock, band, punk, rabbit
maroon five: band, adam levine, sugar
one direction: harry styles, band, boy, england
jonas brothers: brother, band, disney
backstreet boys: band, boy, dance
spice girls: girl, band, england, spice
bts: korea, dance, band, purple, jungkook, butter
blackpink: pink, black, korea, dance, jennie, lisa, band
michael jackson: billie jean, neverland, white
madonna: singer, pop, virgin
prince: purple, singer, rain, guitar
whitney houston: singer, i will always love you, voice
bob marley: reggae, jamaica, hair, singer, smoke
bob dylan: guitar, singer, harmonica|armónica
johnny cash: singer, black, country
dolly parton: country, singer, blonde, wig
frank sinatra: singer, new york, suit
stevie wonder: piano, blind, singer, sunglasses
elton john: piano, glasses, singer, rocket man
celine dion: titanic, singer, voice, canada
mariah carey: christmas, singer, voice, high
adele: singer, hello, sad, cry, england
beyonce: singer, queen, bee, dance, jay z
jay z: rap, beyonce, new york, rich
rihanna: umbrella, singer, diamond, barbados, makeup
lady gaga: singer, poker face, meat, dress, weird
katy perry: firework, singer, candy, california
britney spears: singer, snake, baby one more time, pop, toxic
christina aguilera: singer, genie, voice
miley cyrus: singer, wrecking ball, hannah montana, tongue
ariana grande: singer, ponytail|cola de caballo, high, pop, wicked
selena gomez: singer, makeup, disney, justin bieber
selena quintanilla: singer, texas, bidi bidi bom bom, purple
justin bieber: singer, baby, canada, hair, pop
billie eilish: singer, green, bad guy, ocean eyes
olivia rodrigo: singer, purple, drivers license, sour
dua lipa: singer, dance, new rules
sabrina carpenter: singer, espresso, blonde, short
harry styles: singer, watermelon, one direction, england
ed sheeran: singer, guitar, red hair, shape of you, england
bruno mars: singer, uptown funk, dance, hat
the weeknd: singer, blinding lights, red, suit
post malone: singer, tattoo, sunflower, face
lana del rey: singer, sad, summer
lorde: singer, royals, green light
sia: singer, wig, chandelier
shawn mendes: singer, canada, guitar
charli xcx: singer, green, brat
chappell roan: singer, makeup, pink pony club
eminem: rap, spaghetti, slim shady, detroit, white, mom
drake: rap, canada, hotline bling, kendrick lamar
kendrick lamar: rap, not like us, compton, drake
kanye west: rap, shoes, bear, kim kardashian, crazy
snoop dogg: rap, dog, smoke, braids, california
tupac: rap, bandana|paliacate, california
notorious big: rap, new york, crown
fifty cent: rap, money, bullet
travis scott: rap, burger, cactus, concert
nicki minaj: rap, pink, singer, wig
cardi b: rap, nails, singer, new york
doja cat: rap, cat, singer, cow
megan thee stallion: rap, horse, singer
lil nas x: rap, horse, cowboy, old town road
bad bunny: titi me pregunto, sunglasses
daddy yankee: reggaeton, gasolina, puerto rico, singer
don omar: reggaeton, puerto rico, singer
j balvin: reggaeton, colombia, color, singer
maluma: reggaeton, colombia, singer, handsome|guapo
karol g: reggaeton, colombia, singer, pink, mermaid
ozuna: reggaeton, bear, singer
rauw alejandro: reggaeton, puerto rico, singer
feid: reggaeton, colombia, green, singer
peso pluma: corrido, mexico, singer, hair, feather
natanael cano: corrido, mexico, singer
junior h: corrido, mexico, singer, sad
grupo frontera: corrido, mexico, band, hat
luis miguel: singer, mexico, sun, tan|bronceado, love
vicente fernandez: mariachi, mexico, singer, hat, horse
juan gabriel: singer, mexico, querida, glitter
jose jose: singer, mexico, sad, prince
marco antonio solis: singer, mexico, beard, long hair|cabello largo
los tigres del norte: tiger, mexico, band, corrido
mana: rock, mexico, band
cafe tacvba: rock, mexico, band, coffee
caifanes: rock, mexico, band
paquita la del barrio: rat, singer, mexico
thalia: singer, mexico, soap opera
belinda: singer, mexico, love
danna paola: singer, mexico
chayanne: singer, puerto rico, dance, torero
ricky martin: singer, puerto rico, dance, livin la vida loca
enrique iglesias: singer, spain, hero, bailando
julio iglesias: singer, spain, meme
marc anthony: singer, salsa, puerto rico, vivir mi vida
celia cruz: salsa, sugar, cuba, singer, wig
romeo santos: bachata, singer, obsesion
romeo: love, juliet
juanes: singer, colombia, guitar, la camisa negra
carlos santana: guitar, mexico, rock
rosalia: singer, spain, nails, motorcycle, flamenco
jennifer lopez: singer, dance, jenny from the block, hips
carlos rivera: singer, mexico
soda stereo: rock, argentina, gustavo cerati, band
gustavo cerati: soda stereo, rock, argentina
despacito: luis fonsi, song, slow, puerto rico
la macarena: dance, arm, song, wedding
baby shark: shark, song, kid, dance, family
gangnam style: psy, korea, horse, dance, song
bella ciao: song, italy, money heist
happy birthday|feliz cumpleaños: birthday, cake, candle, song
lebron james: basketball, los angeles, king, crown, bald, lakers
kobe bryant: basketball, los angeles, snake, helicopter, lakers
stephen curry: basketball, three, golden state warriors
shaquille oneal: basketball, giant, lakers
lakers: basketball, los angeles, purple, yellow
chicago bulls: basketball, michael jordan, red, bull, chicago
golden state warriors: basketball, stephen curry, california
space jam: michael jordan, bugs bunny, basketball, alien
tom brady: football, seven, goat, quarterback
patrick mahomes: football, kansas city, quarterback
super bowl: football, commercial, halftime show|medio tiempo, february
dallas cowboys: football, star, texas, cowboy
new york yankees: baseball, new york, hat
los angeles dodgers: baseball, los angeles, blue, shohei ohtani
shohei ohtani: baseball, japan
babe ruth: baseball, new york yankees
fernando valenzuela: baseball, mexico, los angeles dodgers
neymar: soccer, brazil, fall, barcelona, hair
kylian mbappe: soccer, france, turtle, fast, real madrid
erling haaland: soccer, norway, manchester city, robot, blonde
lamine yamal: soccer, barcelona, spain, young|joven
vinicius junior: soccer, brazil, real madrid, dance
pele|pelé: soccer, brazil, ten, king
diego maradona: soccer, argentina, hand, ten, hand of god
ronaldinho: soccer, brazil, smile, teeth, barcelona
zinedine zidane: soccer, france, bald, headbutt|cabezazo
david beckham: soccer, england, hair, handsome
zlatan ibrahimovic: soccer, sweden, lion, tall
luka modric: soccer, croatia, real madrid
hugo sanchez: soccer, mexico, real madrid
guillermo ochoa: soccer, mexico, goalkeeper, hair, hand
chicharito: soccer, mexico, pea
cuauhtemoc blanco: soccer, mexico, frog, america
real madrid: soccer, spain, white, champions league
manchester united: soccer, england, red, devil
manchester city: soccer, england, blue
liverpool: soccer, england, red, the beatles
chelsea: soccer, england, blue, london
arsenal: soccer, england, red, cannon, london
juventus: soccer, italy, black, white, zebra
bayern munich|bayern múnich: soccer, germany, red
paris saint germain: soccer, france, paris
boca juniors: soccer, argentina, blue, yellow
river plate: soccer, argentina, river
club america|club américa: soccer, mexico, eagle, yellow
chivas: soccer, mexico, goat, guadalajara
cruz azul: soccer, mexico, blue, cross
pumas: soccer, mexico, puma
champions league: soccer, cup, europe, final
world cup: shakira, four, qatar
muhammad ali: boxing, butterfly, bee, champion
mike tyson: boxing, ear, tiger, tattoo, pigeon
canelo alvarez: boxing, mexico, red hair, champion, cinnamon
julio cesar chavez: boxing, mexico, champion
floyd mayweather: boxing, money
conor mcgregor: ireland, fight, beard, tattoo
khabib nurmagomedov: bear, fight, russia, hat
john cena: wrestling, you cant see me, hand, hat
the rock|la roca: wrestling, dwayne johnson, bald, eyebrow, strong
hulk hogan: wrestling, mustache, yellow, bandana
the undertaker: wrestling, dead, coffin|ataúd, black
rey mysterio: wrestling, mask, mexico, small
el santo: wrestling, mask, silver, mexico
blue demon: wrestling, mask, blue, mexico
wwe: wrestling, john cena, champion, the undertaker
serena williams: tennis, tennis racket|raqueta de tenis, champion
roger federer: tennis, switzerland
rafael nadal: tennis, spain, strong, clay|arcilla
novak djokovic: tennis, serbia
carlos alcaraz: tennis, spain
tiger woods: golf, tiger, red
usain bolt: run, fast, jamaica, lightning, gold
michael phelps: swim, pool, gold, medal, olympics
simone biles: gymnastics|gimnasia, jump, gold, olympics
tony hawk: skateboard, video game, trick
formula one|fórmula uno: car, race, fast, checo perez, lewis hamilton, max verstappen, ferrari
checo perez: formula one, mexico, car, race, fast
lewis hamilton: formula one, race, england
max verstappen: formula one, race, champion, lion
charles leclerc: formula one, ferrari, race, piano
lightning mcqueen: cars, red, fast, kachow
tow mater|mate: cars, truck, rust, teeth
brad pitt: actor, handsome, fight club, angelina jolie
angelina jolie: actress, lips, brad pitt, maleficent, lara croft
tom cruise: actor, run, mission impossible, top gun, airplane
tom hanks: actor, forrest gump, toy story, cast away
will smith: actor, slap|cachetada, chris rock, the fresh prince, men in black, genie
chris rock: funny, will smith, slap, madagascar
dwayne johnson: actor, the rock, bald, muscle, eyebrow, jumanji
arnold schwarzenegger: actor, terminator, muscle, austria
sylvester stallone: actor, rocky balboa, rambo
keanu reeves: actor, the matrix, john wick, nice, sad
ryan reynolds: actor, deadpool, funny, canada
ryan gosling: actor, ken, drive, la la land, handsome
hugh jackman: actor, wolverine, australia, claws
robert downey jr: actor, iron man, tony stark, sherlock
chris evans: actor, captain america
chris hemsworth: actor, thor, australia, muscle
tom holland: actor, spider man, zendaya
zendaya: actress, euphoria, spider man, dune, tall
timothee chalamet: actor, dune, curly, willy wonka, kylie jenner
robert pattinson: actor, twilight, batman, vampire
morgan freeman: actor, voice, god, freckle|peca
samuel l jackson: actor, pulp fiction, bald, angry
denzel washington: actor
al pacino: actor, scarface, the godfather
robert de niro: actor, taxi, gangster
jackie chan: actor, kung fu, china, fight, jump
bruce lee: kung fu, yellow, fight, dragon, china, nunchucks|nunchakus
jet li: kung fu, actor, china
chuck norris: beard, kick, meme, strong
jim carrey: actor, the mask, the grinch, funny, face
adam sandler: actor, funny, click, shorts|bermudas
robin williams: actor, genie, jumanji, funny, mrs doubtfire
eddie murphy: actor, donkey, funny, shrek
kevin hart: actor, short, funny
jack black: actor, kung fu panda, school of rock, fat, funny, minecraft
pedro pascal: actor, the last of us, the mandalorian, chile, mustache
eugenio derbez: actor, mexico, donkey, funny, la familia peluche
salma hayek: actress, mexico, frida kahlo
diego luna: actor, mexico, star wars
gael garcia bernal: actor, mexico
antonio banderas: actor, spain, zorro, puss in boots
zorro: mask, sword, horse, black, antonio banderas, fox, letter
puss in boots|el gato con botas: cat, boots, sword, hat, eyes, shrek
javier bardem: actor, spain
penelope cruz: actress, spain
nicolas cage: actor, meme, crazy, bee
willem dafoe: actor, green goblin, face
heath ledger: actor, joker
matthew mcconaughey: actor, car, interstellar
marilyn monroe: blonde, dress, white, actress, diamond, kiss
audrey hepburn: actress, black, dress, breakfast, pearl
charlie chaplin: mustache, hat, cane, silent, black
margot robbie: actress, barbie, harley quinn, australia
scarlett johansson: actress, black widow
emma watson: actress, hermione granger
emma stone: actress, la la land, cruella de vil
jennifer lawrence: actress, katniss everdeen, fall
jennifer aniston: actress, friends, rachel, hair
sandra bullock: actress, bird box, bus
bird box: blindfold, bird, sandra bullock
julia roberts: actress, pretty woman, smile
pretty woman|mujer bonita: love, julia roberts, red, rich
meryl streep: actress, oscar
jenna ortega: actress, wednesday, dance
millie bobby brown: actress, eleven, stranger things
sydney sweeney: actress, euphoria, blonde
kim kardashian: rich, butt, kanye west, famous, selfie
kylie jenner: lips, makeup, rich, famous
paris hilton: rich, pink, dog, blonde, famous
gordon ramsay: chef, angry, idiot sandwich, kitchen, lamb sauce
oprah: tv, rich, car, famous
ellen degeneres: dance, tv, fish
steven spielberg: director, et, jurassic park, shark, movie
quentin tarantino: director, blood, foot, movie
christopher nolan: director, time, movie, inception
tim burton: director, dark, weird, movie
guillermo del toro: director, mexico, monster, pinocchio
alfred hitchcock: director, bird, shower, scary
walt disney: disney, mickey mouse, cartoon, castle
martin scorsese: director, gangster, movie
donald trump: president, orange, hair, wall, rich, hat
barack obama: president, hope
joe biden: president, old man, ice cream
john f kennedy: president, car, moon
abraham lincoln: president, hat, beard, theater
george washington: president, dollar, wig
benito juarez: president, mexico, sheep
pancho villa: mexico, mustache, horse, revolution
emiliano zapata: mexico, mustache, revolution, hat
queen elizabeth|reina isabel: queen, england, dog, crown, hat
princess diana|princesa diana: princess, england, car, dress
pope francis|papa francisco: church, white, argentina, rome
mother teresa|madre teresa: nun, india, help
martin luther king: dream, speech|discurso, peace
nelson mandela: africa, prison, president, peace
mahatma gandhi: india, peace, bald, glasses
napoleon|napoleón: short, france, hat, war, horse
cleopatra: egypt, queen, snake, nose, pyramid
julius caesar|julio césar: rome, knife, salad, emperor
tutankhamun|tutankamón: egypt, mummy, pharaoh, gold
albert einstein: science, hair, tongue, brain, relativity|relatividad, smart
isaac newton: apple, gravity|gravedad, science
stephen hawking: wheelchair, space, science, black hole
nikola tesla: electricity|electricidad, lightning, invention
thomas edison: light bulb, invention
galileo: telescope, star, italy
marie curie: science, radioactive|radiactivo, nobel prize
charles darwin: monkey, evolution|evolución, beard
leonardo da vinci: mona lisa, paint, italy, invention
mona lisa: smile, paint, leonardo da vinci, museum, paris
vincent van gogh: ear, sunflower, starry night, paint, yellow
starry night|la noche estrellada: vincent van gogh, star, night, paint, blue
pablo picasso: paint, square, spain, weird
salvador dali: clock, mustache, paint, spain, melt
frida kahlo: eyebrows, paint, mexico, flower, diego rivera
diego rivera: paint, mexico, frida kahlo, frog, wall
michelangelo: rome, paint, david
andy warhol: soup, banana, paint, pop
banksy: balloon, wall, paint, rat
mozart: piano, music, wig, austria
beethoven: piano, deaf|sordo, dog, music
neil armstrong: moon, astronaut, step
christopher columbus|cristóbal colón: ship, america, egg, spain
anne frank|ana frank: diary|diario, war, book
sigmund freud: dream, mother, beard, couch
agatha christie: book, mystery, train, murder
edgar allan poe: crow, dark, book
jk rowling: harry potter, book, castle
dr seuss: hat, book, cat, the grinch
gabriel garcia marquez: book, colombia, butterfly
don quixote|don quijote: windmill, horse, sancho panza, spain, book, crazy
moby dick: whale, book, sea, white
robin hood: arrow, green, thief, forest, rich, fox
treasure island|la isla del tesoro: pirate, treasure, island, book
goosebumps|escalofríos: scary, book, kid
where is wally|dónde está wally: stripes, red, glasses, hat, search
captain underpants|capitán calzoncillos: underwear, cape, book
diary of a wimpy kid|diario de greg: book, school, boy, diary
curious george|jorge el curioso: monkey, yellow, hat, banana
paddington: bear, hat, london, blue
mary poppins: umbrella, flying, sugar, london, nanny|niñera
cruella de vil: dog, coat, black, white, hair
jack skellington: skeleton, halloween, christmas, pumpkin
slender man: tall, forest, scary, suit
la llorona: ghost, river, cry, mexico, kid, white
el cucuy: scary, kid, monster, bed
bigfoot|pie grande: foot, forest, hair, monster
chupacabras: goat, blood, monster, mexico
cthulhu: octopus, monster, sea, tentacle, book
rickroll: rick astley, never gonna give you up, meme
rick astley: rickroll, never gonna give you up, red hair, dance
nyan cat: cat, rainbow, meme, space
grumpy cat: cat, grumpy, meme
doge: dog, meme, money
pepe the frog|la rana pepe: frog, green, sad, meme
kermit the frog|la rana rené: frog, green, miss piggy, muppets, tea
miss piggy|la cerdita peggy: pig, pink, blonde, muppets, kermit the frog
trollface: meme, smile
wojak: meme, sad
gigachad: meme, muscle, handsome, jaw|mandíbula
skibidi toilet: toilet, head, meme, sing
sigma: meme, wolf, boy
rizz: meme, flirt|coquetear
six seven: meme, number
ohio: meme, weird
harambe: gorilla, meme, zoo, sad
shiba inu: dog, meme, japan
italian brainrot: meme, tralalero tralala, ballerina cappuccina, tung tung tung sahur
tralalero tralala: shark, shoes, italian brainrot, meme
bitcoin: money, coin, internet, gold
tupperware: lid, food, mom
crossfit: gym, strong, box
tesla cybertruck: truck, metal, tesla, triangle
disneyland: disney, castle, mickey mouse, line, princess, rollercoaster|montaña rusa
las vegas: casino, light, money, wedding, desert
times square: new york, light, new year
coachella: music, desert, concert, flower
comic con: comic, costume, superhero
burning man: fire, desert
area fifty one|área cincuenta y uno: alien, secret, desert, ufo
bermuda triangle|triángulo de las bermudas: ship, airplane, mystery, sea
illuminati: triangle, eye, secret
nasa: space, rocket, astronaut, moon
fbi: police, agent, secret, sunglasses
cia: spy, secret, agent
nba: basketball, lebron james, ball, tall
nfl: football, super bowl, helmet
mlb: baseball, bat, hat
fifa: soccer, world cup, video game, ball
ufc: fight, cage, blood
mtv: music, tv, video
hbo: tv show, game of thrones, movie
cnn: news, tv
dc: superman, batman, comic
`;

/* Every name in a line IS one of these. Long lists: sharing one of them only
   counts a little (two singers are not "hot" just for being singers). */
export const POP_KINDS = `
tv show|serie: dr house, breaking bad, better call saul, the office, friends, the big bang theory, stranger things, game of thrones, the walking dead, squid game, wednesday, lost, dexter, black mirror, the simpsons, family guy, south park, sherlock, greys anatomy, the crown, chernobyl, true detective, fargo, ozark, mindhunter, yellowstone, severance, the white lotus, downton abbey, outlander, vikings, the mentalist, bones, castle, scrubs, er, chicago fire, law and order, ncis, hawaii five o, magnum, the a team|los magníficos, knight rider|el auto increíble, bewitched|hechizada, i dream of jeannie|mi bella genio, the golden girls, cheers, frasier, the nanny|la niñera, charmed|hechiceras, buffy the vampire slayer|buffy la cazavampiros, smallville, arrow, the flash, gotham, heroes, one tree hill, dawsons creek, beverly hills, pretty little liars, thirteen reasons why, elite, outer banks, emily in paris, the queens gambit, lupin, dark, club de cuervos, la casa de las flores, la reina del sur, icarly, drake and josh, victorious, big time rush, zoey, kenan and kel, sabrina the teenage witch, wizards of waverly place|los hechiceros de waverly place, lizzie mcguire, ninjago, power rangers, ugly betty, desperate housewives|amas de casa desesperadas, americas got talent, the voice|la voz, american idol, survivor, big brother, love island, exatlon, la casa de los famosos, acapulco shore
movie|película: titanic, frozen, barbie, shrek, coco, cars, up, joker, interstellar, inception, oppenheimer, dune, gladiator, parasite, pulp fiction, the godfather, scarface, scream, grease, top gun, braveheart, the green mile, seven, zodiac, psycho|psicosis, vertigo, casablanca, gone with the wind|lo que el viento se llevó, ben hur, gremlins, the goonies, the breakfast club, ferris bueller, dead poets society|la sociedad de los poetas muertos, good will hunting, rain man, the sixth sense|sexto sentido, signs, armageddon, twister, speed, die hard|duro de matar, lethal weapon|arma mortal, rush hour, bad boys, ocean eleven, the hangover|qué pasó ayer, superbad, step brothers, anchorman, zoolander, dumb and dumber|tonto y retonto, white chicks|y dónde están las rubias, scary movie, bruce almighty|todopoderoso, liar liar, get out|huye, us, nope, hereditary, midsommar, the purge|la purga, paranormal activity, a quiet place|un lugar en silencio, the blair witch project, the nun|la monja, poltergeist, carrie, misery, cujo, hellraiser, train to busan, the notebook, a walk to remember, love actually, notting hill, the proposal, ten things i hate about you, the princess diaries|el diario de la princesa, enchanted|encantada, freaky friday, matilda, hook, big, splash, mrs doubtfire, space jam, the sandlot, air bud, free willy, beethoven, marley and me|marley y yo, hachiko, amores perros, roma, rudo y cursi, nosotros los nobles, no se aceptan devoluciones, como agua para chocolate, el laberinto del fauno, whiplash, black swan|el cisne negro, the prestige, memento, tenet, dunkirk, saving private ryan|rescatando al soldado ryan, platoon, full metal jacket, apocalypse now, the pianist, the departed, goodfellas|buenos muchachos, casino, taxi driver, raging bull, reservoir dogs, django, sicario, no country for old men, there will be blood, la vida es bella, amelie, the grand budapest hotel, wicked, despicable me, hotel transylvania, cloudy with a chance of meatballs|lluvia de hamburguesas, the lego movie, megamind, over the hedge, shark tale|el espantatiburones, bee movie, chicken run|pollitos en fuga, wallace and gromit, flow
cartoon|caricatura: rick and morty, adventure time, regular show, gravity falls, steven universe, teen titans, ben ten, code name kids next door, foster home for imaginary friends, chowder, flapjack, we bare bears|escandalosos, samurai jack, the grim adventures of billy and mandy, cow and chicken|la vaca y el pollito, catdog, rocket power, the wild thornberrys, jackie chan adventures, martin mystery, kim possible, lilo and stitch, the proud family, recess|recreo, ducktales|patoaventuras, darkwing duck, inspector gadget, yogi bear|el oso yogui, top cat|don gato, casper, felix the cat|el gato félix, betty boop, woody woodpecker|el pájaro loco, daffy duck|pato lucas, speedy gonzales, pepe le pew, marvin the martian, taz, foghorn leghorn, the care bears|los ositos cariñositos, strawberry shortcake|fresita, rainbow dash, powerpuff girls, winx club, bakugan, gumball, big mouth, king of the hill, beavis and butthead, the owl house, amphibia, star vs the forces of evil, bobs burgers, masha and the bear|masha y el oso, cocomelon, la granja de zenon, blippi, pingu, postman pat, the backyardigans, go diego go, blues clues|las pistas de blue, little bear|el osito, franklin, arthur
anime|anime: naruto, dragon ball, one piece, pokemon, sailor moon, bleach, death note, attack on titan, demon slayer, jujutsu kaisen, my hero academia, fullmetal alchemist, hunter x hunter, one punch man, chainsaw man, spy x family, evangelion, cowboy bebop, saint seiya, captain tsubasa, inuyasha, ranma, sakura card captor, sword art online, fairy tail, black clover, mob psycho, vinland saga, code geass, steins gate, trigun, slam dunk, yuyu hakusho, monster, berserk, solo leveling, blue lock, frieren, dandadan, oshi no ko, boruto, kimetsu no yaiba, shingeki no kyojin, boku no hero, heidi, candy candy, mazinger z, the promised neverland, violet evergarden, ponyo, princess mononoke|la princesa mononoke, kikis delivery service|kiki entregas a domicilio, a silent voice, perfect blue, hello kitty, crayon shin chan, lucky star, konosuba, re zero
video game|videojuego: minecraft, fortnite, roblox, halo, skyrim, overwatch, valorant, league of legends, call of duty, battlefield, rainbow six, apex legends, pubg, free fire, rocket league, genshin impact, stardew valley, terraria, subnautica, no mans sky, cyberpunk, the witcher, bioshock, fallout, doom, quake, diablo, starcraft, warcraft, age of empires, civilization, simcity, spore, plants vs zombies|plantas contra zombis, subway surfers, temple run, fruit ninja, flappy bird, geometry dash, brawl stars, clash royale, pokemon go, wordle, chess, pong, space invaders, frogger, galaga, donkey kong, mega man, castlevania, contra, ghosts n goblins, earthbound, fire emblem, splatoon, pikmin, star fox, banjo kazooie, golden eye, spyro, ratchet and clank, uncharted, horizon zero dawn, death stranding, bloodborne, sekiro, hades, celeste, dead by daylight, phasmophobia, lethal company, left for dead, garrys mod, team fortress, goat simulator, hogwarts legacy, baldurs gate, persona, kingdom hearts, dragon quest, chrono trigger, need for speed, gran turismo, forza, mafia, hitman, max payne, far cry, just cause, saints row, sea of thieves, rust, ark, poppy playtime, bendy, gorilla tag, beat saber, wii sports, ea sports, steam, atari, sega, gamecube, game boy
singer|cantante: adele, beyonce, rihanna, madonna, drake, eminem, shakira, bad bunny, taylor swift, ariana grande, dua lipa, billie eilish, lady gaga, katy perry, justin bieber, bruno mars, ed sheeran, sam smith, john legend, alicia keys, usher, chris brown, ne yo, akon, pitbull, flo rida, jason derulo, nelly furtado, avril lavigne, hilary duff, demi lovato, camila cabello, halsey, sza, tyla, ice spice, doechii, lizzo, meghan trainor, hozier, noah kahan, teddy swims, benson boone, tate mcrae, gracie abrams, conan gray, khalid, frank ocean, tyler the creator, mac miller, juice wrld, xxxtentacion, lil peep, lil wayne, lil uzi vert, lil baby, future, migos, offset, quavo, asap rocky, j cole, nas, dr dre, ice cube, missy elliott, lauryn hill, amy winehouse, janis joplin, jimi hendrix, aretha franklin, tina turner, cher, diana ross, etta james, nina simone, billie holiday, louis armstrong, ray charles, james brown, marvin gaye, chuck berry, little richard, buddy holly, bruce springsteen, billy joel, phil collins, sting, george michael, rod stewart, bryan adams, bon jovi, alanis morissette, bjork, enya, shania twain, willie nelson, garth brooks, carrie underwood, morgan wallen, luke combs, zach bryan, kacey musgraves, lainey wilson, nick jonas, xzibit, zayn malik, louis tomlinson, niall horan, liam payne, natalia lafourcade, julieta venegas, carla morrison, mon laferte, ximena sariñana, gloria trevi, alejandra guzman, yuri, ana gabriel, rocio durcal, rocio jurado, lupita dalessio, pedro infante, jorge negrete, jose alfredo jimenez, antonio aguilar, pepe aguilar, angela aguilar, christian nodal, alejandro fernandez, joan sebastian, jenni rivera, lupillo rivera, chalino sanchez, ariel camacho, gerardo ortiz, carin leon, xavi, ivan cornejo, fuerza regida, eslabon armado, yahritza, becky g, natti natasha, anitta, tini, maria becerra, nicki nicole, bizarrap, duki, trueno, cazzu, quevedo, rels b, c tangana, aitana, david bisbal, alejandro sanz, joaquin sabina, joan manuel serrat, rocio, melendi, pablo alboran, sebastian yatra, camilo, carlos vives, fonseca, morat, reik, sin bandera, jesse y joy, camila, ha ash, pxndx, zoe, molotov, el tri, los angeles azules, la sonora dinamita, bronco, los temerarios, los bukis, banda ms, el recodo, calibre cincuenta, grupo firme, intocable, ramon ayala, wisin, yandel, nicky jam, tego calderon, residente, ivy queen, farruko, anuel aa, arcangel, myke towers, jhayco, mora, young miko, eladio carrion, chencho corleone, plan b, zion y lennox, ricardo arjona, ricardo montaner, franco de vita, diego torres, charly garcia, fito paez, andres calamaro, ruben blades, hector lavoe, willie colon, oscar de leon, juan luis guerra, aventura, prince royce, elvis crespo, olga tañon, gloria estefan, jon secada, laura pausini, eros ramazzotti, andrea bocelli, luciano pavarotti, edith piaf, stromae, psy, jungkook, jimin, lisa, rose, jennie, jisoo
band|banda: the beatles, queen, nirvana, metallica, abba, coldplay, bts, blackpink, one direction, paramore, evanescence, system of a down, slipknot, korn, limp bizkit, rage against the machine, pearl jam, soundgarden, foo fighters, oasis, blur, the cure, depeche mode, new order, joy division, the smiths, the police, the clash, ramones, black sabbath, deep purple, judas priest, motorhead, megadeth, slayer, pantera, rammstein, scorpions, van halen, aerosmith, def leppard, journey, boston, kansas, toto, foreigner, styx, eagles, fleetwood mac, creedence clearwater revival, lynyrd skynyrd, the beach boys, the who, the kinks, the monkees, santana, earth wind and fire, village people, kool and the gang, the jackson five, boyz n the hood, destinys child, tlc, new kids on the block, nsync, westlife, five seconds of summer, big bang, exo, twice, stray kids, newjeans, le sserafim, aespa, itzy, red velvet, enhypen, seventeen, the killers, the strokes, muse, the white stripes, the black keys, tame impala, mgmt, foster the people, florence and the machine, the cranberries, no doubt, garbage, hole, weezer, sum forty one, simple plan, good charlotte, all time low, panic at the disco, thirty seconds to mars, three days grace, nickelback, creed, staind, disturbed, godsmack, avenged sevenfold, bring me the horizon, ghost, sleep token, tool, rush, genesis, yes, king crimson, the velvet underground, talking heads, duran duran, a ha, pet shop boys, eurythmics, run dmc, beastie boys, public enemy, wu tang clan, outkast, black eyed peas, the fugees, cypress hill, lmfao, the chainsmokers, marshmello, david guetta, calvin harris, tiesto, avicii, skrillex, deadmau, martin garrix, swedish house mafia, rbd, timbiriche, magneto, menudo, ov seven, kabah, moderatto, enanitos verdes, hombres g, heroes del silencio, mecano, la oreja de van gogh, el canto del loco, los autenticos decadentes, los fabulosos cadillacs, babasonicos, bersuit vergarabat, los prisioneros, aterciopelados, panteon rococo, cafe tacvba, maldita vecindad, kinky, plastilina mosh, cartel de santa, control machete, akwid, la arrolladora, banda el recodo, kumbia kings, aventura, calle trece
actor|actor: brad pitt, tom cruise, tom hanks, will smith, leonardo dicaprio, johnny depp, keanu reeves, morgan freeman, robert de niro, al pacino, denzel washington, matt damon, ben affleck, george clooney, harrison ford, clint eastwood, mel gibson, bruce willis, russell crowe, christian bale, joaquin phoenix, jake gyllenhaal, bradley cooper, mark wahlberg, channing tatum, jason statham, jason momoa, henry cavill, idris elba, michael caine, anthony hopkins, ian mckellen, patrick stewart, daniel craig, pierce brosnan, sean connery, roger moore, colin firth, hugh grant, jude law, benedict cumberbatch, tom hiddleston, andrew garfield, tobey maguire, paul rudd, mark ruffalo, jeremy renner, samuel l jackson, steve carell, will ferrell, ben stiller, owen wilson, vince vaughn, seth rogen, jonah hill, zach galifianakis, steve martin, bill murray, dan aykroyd, mike myers, rowan atkinson, hugh laurie, bryan cranston, aaron paul, ashton kutcher, charlie sheen, matthew perry, matt leblanc, david schwimmer, jim parsons, neil patrick harris, zac efron, robert pattinson, taylor lautner, daniel radcliffe, rupert grint, elijah wood, orlando bloom, viggo mortensen, austin butler, jacob elordi, glen powell, paul mescal, barry keoghan, cillian murphy, austin, michael b jordan, chadwick boseman, jamie foxx, eddie redmayne, adrien brody, gary oldman, john travolta, nicolas cage, john cusack, jeff goldblum, sam neill, kurt russell, patrick swayze, kevin costner, kevin bacon, kevin spacey, dustin hoffman, jack nicholson, marlon brando, james dean, paul newman, robert redford, clark gable, humphrey bogart, cary grant, john wayne, fred astaire, gene kelly, buster keaton, groucho marx, jean claude van damme, steven seagal, dolph lundgren, danny trejo, george lopez, cheech marin, benicio del toro, oscar isaac, john leguizamo, omar chaparro, adal ramones, tin tan, resortes, damian alcazar, demian bichir, luis gerardo mendez, mauricio ochmann, fernando colunga, william levy, sebastian rulli, gabriel soto, eduardo capetillo
actress|actriz: marilyn monroe, angelina jolie, jennifer aniston, scarlett johansson, emma watson, emma stone, margot robbie, zendaya, meryl streep, julia roberts, sandra bullock, nicole kidman, cate blanchett, kate winslet, natalie portman, anne hathaway, amy adams, jennifer lawrence, charlize theron, halle berry, viola davis, octavia spencer, whoopi goldberg, lupita nyongo, gal gadot, brie larson, elizabeth olsen, zoe saldana, anya taylor joy, florence pugh, saoirse ronan, dakota johnson, dakota fanning, elle fanning, kristen stewart, kirsten dunst, reese witherspoon, cameron diaz, drew barrymore, lindsay lohan, megan fox, jessica alba, jessica biel, jessica chastain, blake lively, mila kunis, sofia vergara, courteney cox, lisa kudrow, sarah jessica parker, winona ryder, helena bonham carter, judi dench, maggie smith, helen mirren, diane keaton, susan sarandon, sigourney weaver, jodie foster, uma thurman, demi moore, sharon stone, kim basinger, michelle pfeiffer, goldie hawn, kate hudson, betty white, lucille ball, elizabeth taylor, grace kelly, sophia loren, brigitte bardot, audrey hepburn, katharine hepburn, bette davis, judy garland, shirley temple, vivien leigh, ingrid bergman, greta garbo, jenna ortega, sydney sweeney, millie bobby brown, emily blunt, emilia clarke, sophie turner, maisie williams, lena headey, rachel mcadams, hailee steinfeld, lily collins, ana de armas, salma hayek, penelope cruz, eva longoria, eva mendes, yalitza aparicio, kate del castillo, maria felix, dolores del rio, silvia pinal, veronica castro, lucero, maite perroni, anahi, dulce maria, adela noriega, itati cantoral, gabriela spanic, angelique boyer, ninel conde, galilea montijo, consuelo duval
athlete|atleta: messi, cristiano ronaldo, neymar, pele, diego maradona, lebron james, kobe bryant, michael jordan, magic johnson, larry bird, kareem abdul jabbar, dennis rodman, scottie pippen, allen iverson, kevin durant, russell westbrook, james harden, giannis antetokounmpo, nikola jokic, luka doncic, victor wembanyama, jayson tatum, kyrie irving, dwyane wade, tim duncan, caitlin clark, tom brady, patrick mahomes, travis kelce, aaron rodgers, peyton manning, joe montana, jerry rice, odell beckham, lamar jackson, josh allen, joe burrow, babe ruth, derek jeter, alex rodriguez, mike trout, aaron judge, mookie betts, david ortiz, barry bonds, mariano rivera, wayne gretzky, sidney crosby, alex ovechkin, luis suarez, andres iniesta, xavi hernandez, carles puyol, gerard pique, sergio ramos, iker casillas, gareth bale, karim benzema, toni kroos, jude bellingham, robert lewandowski, antoine griezmann, paul pogba, kevin de bruyne, harry kane, wayne rooney, steven gerrard, frank lampard, thierry henry, ronaldo nazario, rivaldo, roberto carlos, kaka, roberto baggio, paolo maldini, francesco totti, andrea pirlo, gianluigi buffon, franz beckenbauer, johan cruyff, george best, sergio aguero, angel di maria, lautaro martinez, julian alvarez, emiliano martinez, james rodriguez, radamel falcao, luis diaz, edinson cavani, diego forlan, alexis sanchez, arturo vidal, keylor navas, rafa marquez, raul jimenez, hirving lozano, santiago gimenez, carlos vela, jorge campos, giovani dos santos, mohamed salah, sadio mane, didier drogba, samuel etoo, son heung min, marta, alexia putellas, megan rapinoe, alex morgan, manny pacquiao, evander holyfield, george foreman, sugar ray leonard, oscar de la hoya, juan manuel marquez, jon jones, anderson silva, ronda rousey, israel adesanya, alex pereira, brandon moreno, maria sharapova, venus williams, naomi osaka, coco gauff, iga swiatek, andre agassi, pete sampras, bjorn borg, carl lewis, jesse owens, eliud kipchoge, nadia comaneci, katie ledecky, ian thorpe, paola espinosa, ana guevara, lorena ochoa, shaun white, bethany hamilton, kelly slater, michael schumacher, ayrton senna, fernando alonso, lando norris, sebastian vettel, carlos sainz, valentino rossi, marc marquez, lance armstrong, tadej pogacar, randy orton, triple h, stone cold steve austin, shawn michaels, ric flair, andre the giant|andré el gigante, batista, eddie guerrero, brock lesnar, roman reigns, cm punk, bad news brown, la parka, octagon, cibernetico, perro aguayo
superhero|superhéroe: batman, superman, spider man, iron man, hulk, thor, captain america, wonder woman, aquaman, flash, deadpool, wolverine, black panther, doctor strange, black widow, hawkeye, ant man, the wasp, falcon, winter soldier, captain marvel, war machine, vision, scarlet witch, quicksilver, star lord, gamora, nebula, drax, shang chi, moon knight, she hulk, ms marvel, daredevil, punisher, luke cage, jessica jones, iron fist, ghost rider, blade, hellboy, spawn, the thing, human torch, invisible woman, mister fantastic, silver surfer, professor x, jean grey, cyclops, storm, rogue, gambit, nightcrawler, beast, jubilee, colossus, miles morales, gwen stacy, green lantern, green arrow, martian manhunter, cyborg, shazam, black adam, supergirl, batgirl, nightwing, raven, starfire, beast boy, blue beetle, black canary, static shock, the tick, captain underpants, el chapulin colorado, kaliman, homelander, starlight, omni man, saitama, all might, mr incredible, elastigirl, frozone, darkwing duck, underdog, mighty mouse
villain|villano: joker, thanos, darth vader, voldemort, loki, ultron, magneto, doctor doom, green goblin, doctor octopus, venom, carnage, kingpin, red skull, mysterio, galactus, apocalypse, mystique, sabretooth, bane, the riddler, the penguin, two face, poison ivy, scarecrow, mr freeze, mxyzptlk, ras al ghul, lex luthor, darkseid, general zod, brainiac, captain hook, ursula, scar, jafar, hades, maleficent, cruella de vil, gaston, the evil queen|la reina malvada, yzma, doctor facilier, syndrome, gru, lord farquaad, dr evil, emperor palpatine, kylo ren, jabba the hutt, sauron, saruman, hannibal lecter, norman bates, freddy krueger, jason voorhees, michael myers, pennywise, chucky, leatherface, ghostface, pinhead, dracula, moriarty, the wicked witch, bowser, wario, waluigi, ganondorf, sephiroth, dr robotnik, dr eggman, handsome jack, gargamel, skeletor, megatron, shredder, frieza, cell, majin buu, madara uchiha, orochimaru, itachi, light yagami, sukuna, muzan, dio, team rocket, mojo jojo, him, plankton, dick dastardly|pierre nodoyuna, doofenshmirtz, bill cipher, negan, gus fring, cersei lannister, joffrey, ramsay bolton, the night king, vecna, demogorgon, billy the puppet
character|personaje: mickey mouse, minnie, donald duck, goofy, pluto, daisy duck, bugs bunny, elsa, anna, olaf, kristoff, sven, ariel, flounder, sebastian, belle, aurora, jasmine, genie, abu, tiana, merida, vanellope, wreck it ralph|ralph el demoledor, judy hopps, nick wilde, miguel, hector, ernesto de la cruz, bruno, mirabel, isabela, luisa, woody, jessie, bo peep, rex, hamm, mr potato head|señor cara de papa, slinky, forky, sid, boo, sully, randall, remy, linguini, nemo, dory, marlin, crush, simba, nala, timon, pumba, rafiki, mufasa, hermione granger, ron weasley, sirius black, bellatrix, luna lovegood, neville longbottom, frodo, samwise, aragorn, gimli, boromir, arwen, galadriel, neo, morpheus, trinity, agent smith, obi wan kenobi, anakin skywalker, padme, mace windu, ahsoka, lando calrissian, jar jar binks, rey, finn, poe, grogu, ellen ripley, sarah connor, john connor, marty mcfly, doc brown, ferris, vito corleone, michael corleone, tyler durden, travis bickle, the dude, patrick bateman, jack dawson, jack sparrow, will turner, davy jones, ethan hunt, jason bourne, jack reacher, sherlock holmes, watson, hercule poirot, miss marple, nancy drew, bella swan, edward cullen, jacob black, tyrion lannister, jaime lannister, arya stark, sansa stark, ned stark, bran stark, robb stark, brienne, the hound, hodor, khal drogo, michonne, glenn, carol, maggie, walter white, jesse pinkman, hank schrader, skyler white, don draper, barney stinson, sheldon cooper, ron swanson, leslie knope, gregory house, eleven, dustin, steve harrington, hopper, joyce, will byers, max mayfield, lucas, eddie munson, buffy, spike, angel, morticia, gomez, lurch, pugsley, homer, marge, bart, lisa simpson, maggie simpson, moe, barney gumble, apu, ned flanders, krusty the clown|krusty el payaso, sideshow bob|bob patiño, milhouse, nelson, ralph wiggum, peter griffin, lois griffin, stewie, quagmire, cleveland, squidward, sandy cheeks|arenita, gary the snail, mr krabs, pearl krabs, mrs puff, krusty krab, master chief, kratos, geralt, ezio, nathan drake, lara croft, solid snake, cloud strife, tifa, aerith, sora, samus, link, princess zelda, ness, captain falcon, pikachu, wario, rosalina, princess daisy, diddy kong, tails, knuckles, shadow the hedgehog, amy rose, ryu, chun li, blanka, guile, liu kang, sonya blade, johnny cage, kitana, steve, alex, herobrine, enderman, ender dragon, villager, freddy fazbear, sans, jinx, vi, caitlyn, jayce, viktor, silco, gohan, trunks, krillin, piccolo, bulma, master roshi|maestro roshi, yamcha, android eighteen, beerus, broly, kakashi, sakura, hinata, gaara, jiraiya, tsunade, rock lee, minato, zoro, nami, usopp, sanji, chopper, nico robin, shanks, portgas d ace, tanjiro, zenitsu, inosuke, rengoku, giyu, megumi fushiguro, nobara, eren, mikasa, armin, levi ackerman, saitama, genos, killua, gon, kurapika, spike spiegel, usagi, chibiusa, quico, la chilindrina, don ramon, el chavo, doña florinda, la bruja del setenta y uno, ñoño, la popis, señor barriga, memin pinguin, condorito, mafalda, pepe grillo, cepillin, topo gigio, chabelo, burro socarron, don gato
pokemon|pokémon: pikachu, charizard, bulbasaur, squirtle, charmander, eevee, mewtwo, mew, jigglypuff, snorlax, gengar, psyduck, meowth, gyarados, magikarp, blastoise, venusaur, butterfree, pidgey, rattata, sandshrew, vulpix, ninetales, diglett, growlithe, arcanine, abra, alakazam, machamp, geodude, onix, slowpoke, magnemite, gastly, haunter, cubone, hitmonlee, chansey, scyther, jolteon, flareon, vaporeon, umbreon, espeon, sylveon, leafeon, glaceon, porygon, lapras, ditto, aerodactyl, articuno, zapdos, moltres, dragonite, togepi, chikorita, cyndaquil, totodile, lugia, ho oh, celebi, tyranitar, treecko, torchic, mudkip, blaziken, gardevoir, rayquaza, kyogre, groudon, jirachi, deoxys, turtwig, chimchar, piplup, lucario, garchomp, dialga, palkia, giratina, darkrai, arceus, zoroark, greninja, mimikyu, rowlet, litten, popplio, grookey, scorbunny, sobble, sprigatito, fuecoco, quaxly, squirtle squad, wooper, bidoof
brand|marca: nike, adidas, puma, reebok, vans, converse, new balance, under armour, the north face, patagonia, levis, gap, zara, shein, bershka, pull and bear, uniqlo, victorias secret, calvin klein, tommy hilfiger, ralph lauren, lacoste, hugo boss, versace, prada, hermes, balenciaga, dior, burberry, fendi, dolce and gabbana, ray ban, pandora, swarovski, tiffany, cartier, casio, samsung, huawei, xiaomi, motorola, nokia, lg, panasonic, sony, canon, nikon, kodak, gopro, dell, hp, lenovo, intel, nvidia, android, linux, photoshop, adobe, uber, lyft, airbnb, rappi, didi, mercado libre, ebay, aliexpress, temu, paypal, visa, mastercard, american express, netflix, hulu, disney plus, prime video, hbo max, roku, honda, nissan, mazda, hyundai, kia, ford, chevrolet, dodge, jeep, mustang, camaro, corvette, audi, mercedes benz, volvo, fiat, jaguar, land rover, rolls royce, bentley, aston martin, maserati, mclaren, koenigsegg, yamaha, kawasaki, suzuki, ducati, vespa, michelin, goodyear, shell, pemex, gatorade, powerade, sprite, fanta, dr pepper, mountain dew, seven up, nestle, nescafe, nesquik, milo, kelloggs, frosted flakes|zucaritas, froot loops, cheerios, lucky charms, choco krispis, quaker, heinz, hersheys, reeses, milky way, twix, mars, ferrero rocher, kinder, toblerone, cadbury, lindt, milka, chupa chups, tic tac, mentos, trident, orbit, hubba bubba, lays, sabritas, ruffles, fritos, tostitos, bimbo, gansito, marinela, pinguinos, bubulubu, mazapan de la rosa, pulparindo, vero mango, carlos v, duvalin, jarritos, sidral mundet, boing, jumex, corona, modelo, tecate, heineken, budweiser, jose cuervo, jack daniels, absolut, smirnoff, baileys, chilis, chipotle, popeyes, five guys, in n out, shake shack, panda express, olive garden, papa johns, little caesars, krispy kreme, tim hortons, vips, sanborns, el pollo loco, carls jr, home depot, best buy, seven eleven, walgreens, cvs, sephora, colgate, oral b, gillette, dove, axe, old spice, nivea, vicks, vick vaporub, band aid, tylenol, advil, aspirin, kleenex, charmin, pampers, huggies, clorox, fabuloso, suavitel, windex, tide, crayola, sharpie, bic, post it, play doh, fisher price, mattel, hasbro, playmobil, barbie, bratz, polly pocket, littlest pet shop, squishmallows, build a bear
youtuber|youtuber: mr beast, pewdiepie, markiplier, jacksepticeye, dream, ninja, shroud, pokimane, valkyrae, tfue, dude perfect, smosh, ryans world, unspeakable, preston, dantdm, stampy, jake paul, logan paul, ksi, sidemen, casey neistat, emma chamberlain, james charles, jeffree star, shane dawson, jenna marbles, lilly singh, vsauce, kurzgesagt, veritasium, mark rober, linus tech tips, mkbhd, adin ross, kai cenat, ishowspeed, xqc, asmongold, ludwig, charlie damelio, addison rae, khaby lame, bella poarch, zach king, corpse husband, technoblade, tommyinnit, georgenotfound, sapnap, ibai, auronplay, el rubius, vegetta, willyrex, luzugames, fernanfloo, german garmendia, luisito comunica, juanpa zurita, werevertumorro, yuya, los polinesios, badabun, kimberly loaiza, juan de dios pantoja, domelipa, rod contreras, westcol, alana, the grefg, djmario, illojuan, rivers, mariana, quackity, missasinfonia, roberto mtz, franco escamilla, alex montiel, escorpion dorado, chumel torres, memo aponte, skabeche, dross, alfredito olivas, la divaza, calle y poche, sebastian villalobos, el demente, la mole, lonrot, dalas review, wismichu, jordi wild, dulceida, la segura
`;

export const POP_ALIASES = `
dr house: doctor house, house md, gregory house, dr gregory house
mr beast: mister beast
mr bean: mister bean
mr krabs: mister krabs, eugene krabs, cangrejo
the avengers: avengers
grand theft auto: gta, gta v, gta san andreas, gta five, gta six
call of duty: cod, warzone
league of legends: lol
world of warcraft: wow
counter strike: csgo, cs go
five nights at freddys: fnaf
the lord of the rings: lotr, lord of the rings
game of thrones: got
the big bang theory: big bang theory
how i met your mother: himym
el chavo del ocho: chavo del ocho
teenage mutant ninja turtles: tmnt
jujutsu kaisen: jjk
demon slayer: kimetsu no yaiba
attack on titan: shingeki no kyojin
cristiano ronaldo: cristiano, ronaldo
messi: lionel messi, leo messi, lio messi
lebron james: lebron
kobe bryant: kobe
kylian mbappe: mbappe
erling haaland: haaland
kanye west: kanye, ye
kendrick lamar: kendrick
beyonce: beyonce knowles
leonardo dicaprio: dicaprio, leo dicaprio
arnold schwarzenegger: schwarzenegger, arnold
sylvester stallone: stallone
tupac: tupac shakur
notorious big: biggie smalls, biggie
drake: aubrey graham
eminem: marshall mathers
the rock: la roca
elon musk: elon
mark zuckerberg: zuckerberg
albert einstein: einstein
isaac newton: newton
leonardo da vinci: da vinci
vincent van gogh: van gogh
pablo picasso: picasso
salvador dali: dali
frida kahlo: frida
charles darwin: darwin
donald trump: trump
barack obama: obama
john f kennedy: jfk, kennedy
abraham lincoln: lincoln
jk rowling: rowling
dwayne johnson: dwayne the rock johnson
god of war: kratos
toy story: toystory
spongebob: spongebob squarepants
patrick star: patrick, patricio
squidward: squidward tentacles
sasuke uchiha: sasuke
gojo satoru: gojo, satoru gojo
hermione granger: hermione
ron weasley: ron weasly
severus snape: snape, professor snape
draco malfoy: malfoy
daenerys targaryen: daenerys, khaleesi, mother of dragons
katniss everdeen: katniss
rocky balboa: rocky
hannibal lecter: hannibal, dr lecter
friends: friends show
zlatan ibrahimovic: zlatan
diego maradona: maradona
zinedine zidane: zidane
david beckham: beckham
stephen curry: steph curry
muhammad ali: cassius clay
canelo alvarez: canelo
luis miguel: luismi
vicente fernandez: chente, chente fernandez
bad bunny: el conejo malo, benito
billie eilish: billie
karol g: la bichota, bichota
the weeknd: abel tesfaye
el chapulin colorado: chapulin colorado
artoo detoo: artoo
lilo and stitch: lilo y stitch, lilo
tom and jerry: tom jerry
phineas and ferb: phineas
rick and morty: rick morty
guns n roses: guns and roses
m and m: m m, m y m
dungeons and dragons: dungeons dragons, dnd
wall e: walle
super smash bros: smash bros, super smash
fast and furious: the fast and the furious, rapidos y furiosos
the big bang theory: la teoria del big bang
chatgpt: chat gpt
mcdonalds: mc donalds, maccas
coca cola: coke, coca
doctor who: dr who
doctor strange: dr strange
doctor doom: dr doom
doctor octopus: dr octopus, doc ock
dr evil: doctor evil
dr robotnik: doctor robotnik, robotnik
dr phil: doctor phil
dr dre: doctor dre
st vincent: saint vincent
puss in boots: gato con botas
spider man: peter parker spider man
x men: los x men
`;

export const POP_NUMBERS = `
007 = james bond
agent 007 = james bond
agente 007 = james bond
r2d2 = artoo detoo
r2 d2 = artoo detoo
c3po = see threepio
c3 po = see threepio
2pac = tupac
50 cent = fifty cent
u2 = u two
blink 182 = blink one eighty two
maroon 5 = maroon five
21 pilots = twenty one pilots
sum 41 = sum forty one
f1 = formula one
formula 1 = formula one
gta 5 = grand theft auto
gta 6 = grand theft auto
fifa 23 = fifa
area 51 = area fifty one
ben 10 = ben ten
brooklyn 99 = brooklyn nine nine
7 eleven = seven eleven
7 up = seven up
7up = seven up
101 dalmatians = one hundred and one dalmatians
101 dalmatas = one hundred and one dalmatians
big hero 6 = big hero six
fantastic 4 = fantastic four
los 4 fantasticos = fantastic four
calibre 50 = calibre cincuenta
calle 13 = calle trece
13 reasons why = thirteen reasons why
5 seconds of summer = five seconds of summer
jackson 5 = the jackson five
ocean 11 = ocean eleven
oceans 11 = ocean eleven
hawaii 5 0 = hawaii five o
6 7 = six seven
67 = six seven
ov7 = ov seven
left 4 dead = left for dead
deadmau5 = deadmau
rainbow 6 = rainbow six
rainbow 6 siege = rainbow six
xbox 360 = xbox
ps5 = playstation
ps4 = playstation
ps3 = playstation
ps2 = playstation
playstation 5 = playstation
playstation 4 = playstation
nintendo 64 = nintendo
android 18 = android eighteen
el chavo del 8 = el chavo del ocho
chavo del 8 = el chavo del ocho
100 anos de soledad = gabriel garcia marquez
se7en = seven
toy story 2 = toy story
toy story 3 = toy story
toy story 4 = toy story
shrek 2 = shrek
`;
