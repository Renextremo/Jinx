/*
 * word-data.ts
 * ------------
 * Everything the computer frogs know about words, as plain text so it is
 * easy to read and extend. app/lib/words.ts turns it into the "brain".
 *
 * Each line is a TOPIC: a topic word, a colon, then words that go with it.
 * Every word is written "english|español". Topic words count as words too,
 * so "beach" is both a topic and a member of "summer".
 *
 *   EVERYDAY   ordinary things. Bots also pick their opening words here.
 *   POP        movies, games, songs, brands, characters and memes. These let
 *              a bot answer "wizard + glasses" with "Harry Potter".
 *   COMPOUNDS  words made of two words ("sun" + "flower" = "sunflower"), so
 *              a bot can join the two words it just saw.
 *   ALIASES    other ways of saying a word ("sofa" = "couch"). They count as
 *              the same word for a Jinx. Format: word: english | español
 *
 * To teach the bots something new, add a line. Letters and spaces only.
 */

export const EVERYDAY = `
ocean|océano: fish|pez, wave|ola, water|agua, blue|azul, shark|tiburón, whale|ballena, boat|barco, salt|sal, beach|playa, sand|arena, swim|nadar, island|isla
beach|playa: sand|arena, sun|sol, summer|verano, water|agua, wave|ola, towel|toalla, shell|concha, swim|nadar, ice cream|helado, ocean|océano, vacation|vacaciones
summer|verano: sun|sol, hot|calor, beach|playa, vacation|vacaciones, ice cream|helado, pool|piscina, swim|nadar, school|escuela, july|julio
winter|invierno: snow|nieve, cold|frío, ice|hielo, christmas|navidad, coat|abrigo, december|diciembre, ski|esquí, fireplace|chimenea, white|blanco
snow|nieve: white|blanco, cold|frío, ice|hielo, winter|invierno, mountain|montaña, ski|esquí, snowman|muñeco, flake|copo
sky|cielo: blue|azul, cloud|nube, sun|sol, bird|pájaro, star|estrella, moon|luna, rain|lluvia, plane|avión, rainbow|arcoíris, flying|volar
space|espacio: star|estrella, moon|luna, rocket|cohete, planet|planeta, sun|sol, alien|alien, earth|tierra, astronaut|astronauta, dark|oscuro, galaxy|galaxia
night|noche: moon|luna, star|estrella, dark|oscuro, sleep|dormir, dream|sueño, owl|búho, bed|cama, black|negro
sleep|dormir: bed|cama, night|noche, dream|sueño, pillow|almohada, tired|cansado, snore|roncar, blanket|manta
rain|lluvia: water|agua, cloud|nube, umbrella|paraguas, storm|tormenta, wet|mojado, puddle|charco, rainbow|arcoíris, frog|rana
storm|tormenta: rain|lluvia, thunder|trueno, lightning|rayo, wind|viento, cloud|nube, dark|oscuro
weather|clima: rain|lluvia, sun|sol, snow|nieve, wind|viento, cloud|nube, storm|tormenta, hot|calor, cold|frío
fire|fuego: hot|calor, red|rojo, smoke|humo, burn|quemar, dragon|dragón, candle|vela, wood|madera, firefighter|bombero
color|color: red|rojo, blue|azul, green|verde, yellow|amarillo, purple|morado, orange|naranja, pink|rosa, black|negro, white|blanco, rainbow|arcoíris, paint|pintura
red|rojo: apple|manzana, fire|fuego, blood|sangre, heart|corazón, rose|rosa, strawberry|fresa, tomato|tomate, love|amor, stop|alto
green|verde: grass|césped, tree|árbol, frog|rana, leaf|hoja, money|dinero, apple|manzana, forest|bosque, lime|lima
yellow|amarillo: sun|sol, banana|plátano, lemon|limón, gold|oro, cheese|queso, star|estrella, bee|abeja, corn|maíz
blue|azul: sky|cielo, ocean|océano, water|agua, sad|triste, jeans|jeans, whale|ballena
purple|morado: grape|uva, wizard|mago, magic|magia, plum|ciruela, king|rey, violet|violeta
fruit|fruta: apple|manzana, banana|plátano, orange|naranja, grape|uva, strawberry|fresa, lemon|limón, watermelon|sandía, pear|pera, cherry|cereza, mango|mango
food|comida: pizza|pizza, bread|pan, cheese|queso, rice|arroz, soup|sopa, burger|hamburguesa, egg|huevo, chicken|pollo, pasta|pasta, eat|comer, hungry|hambre
breakfast|desayuno: egg|huevo, bread|pan, coffee|café, milk|leche, cereal|cereal, pancake|panqueque, morning|mañana, juice|jugo
dessert|postre: cake|pastel, ice cream|helado, chocolate|chocolate, cookie|galleta, sugar|azúcar, candy|dulce, sweet|dulce
birthday|cumpleaños: cake|pastel, party|fiesta, gift|regalo, candle|vela, balloon|globo, song|canción, age|edad
party|fiesta: music|música, dance|bailar, balloon|globo, friend|amigo, birthday|cumpleaños, cake|pastel, night|noche
music|música: song|canción, guitar|guitarra, piano|piano, drum|tambor, dance|bailar, sing|cantar, radio|radio, concert|concierto, headphones|audífonos
movie|película: cinema|cine, popcorn|palomitas, actor|actor, screen|pantalla, star|estrella, ticket|boleto, hollywood|hollywood
school|escuela: teacher|maestro, book|libro, student|estudiante, class|clase, pencil|lápiz, homework|tarea, test|examen, learn|aprender, desk|pupitre
book|libro: read|leer, page|página, story|cuento, library|biblioteca, word|palabra, author|autor, paper|papel
write|escribir: pen|pluma, pencil|lápiz, paper|papel, letter|carta, word|palabra, book|libro, story|cuento
animal|animal: dog|perro, cat|gato, bird|pájaro, fish|pez, horse|caballo, cow|vaca, lion|león, frog|rana, monkey|mono, zoo|zoológico
pet|mascota: dog|perro, cat|gato, fish|pez, hamster|hámster, bird|pájaro, rabbit|conejo, turtle|tortuga
dog|perro: bark|ladrar, bone|hueso, puppy|cachorro, walk|pasear, ball|pelota, cat|gato, wolf|lobo, tail|cola
cat|gato: meow|miau, mouse|ratón, milk|leche, kitten|gatito, dog|perro, lion|león, tail|cola
farm|granja: cow|vaca, pig|cerdo, horse|caballo, chicken|pollo, sheep|oveja, tractor|tractor, milk|leche, egg|huevo, barn|establo
jungle|selva: monkey|mono, tiger|tigre, snake|serpiente, tree|árbol, lion|león, parrot|loro, banana|plátano
forest|bosque: tree|árbol, wood|madera, bear|oso, deer|ciervo, owl|búho, leaf|hoja, green|verde, mushroom|hongo, wolf|lobo
tree|árbol: leaf|hoja, wood|madera, branch|rama, forest|bosque, apple|manzana, green|verde, root|raíz, bird|pájaro
flower|flor: rose|rosa, garden|jardín, bee|abeja, spring|primavera, petal|pétalo, sunflower|girasol, smell|oler, pink|rosa
spring|primavera: flower|flor, rain|lluvia, bird|pájaro, green|verde, april|abril, garden|jardín, bee|abeja
pond|estanque: frog|rana, water|agua, lily|lirio, fish|pez, duck|pato, fly|mosca, green|verde
frog|rana: green|verde, jump|saltar, pond|estanque, fly|mosca, prince|príncipe, toad|sapo, lily|lirio, croak|croar, tadpole|renacuajo
insect|insecto: fly|mosca, bee|abeja, ant|hormiga, spider|araña, butterfly|mariposa, mosquito|mosquito, bug|bicho
magic|magia: wizard|mago, wand|varita, spell|hechizo, witch|bruja, potion|poción, hat|sombrero, rabbit|conejo, trick|truco, fairy|hada
wizard|mago: magic|magia, wand|varita, hat|sombrero, beard|barba, spell|hechizo, castle|castillo, merlin|merlín, robe|túnica, purple|morado
castle|castillo: king|rey, queen|reina, knight|caballero, dragon|dragón, princess|princesa, tower|torre, crown|corona, sword|espada
king|rey: queen|reina, crown|corona, castle|castillo, throne|trono, prince|príncipe, gold|oro, lion|león
halloween|halloween: pumpkin|calabaza, ghost|fantasma, witch|bruja, candy|dulce, costume|disfraz, scary|miedo, bat|murciélago, october|octubre
christmas|navidad: tree|árbol, gift|regalo, santa|santa, snow|nieve, december|diciembre, star|estrella, family|familia, winter|invierno
family|familia: mom|mamá, dad|papá, brother|hermano, sister|hermana, baby|bebé, home|casa, grandma|abuela, love|amor
home|casa: house|casa, family|familia, bed|cama, door|puerta, kitchen|cocina, room|cuarto, roof|techo, window|ventana
kitchen|cocina: cook|cocinar, food|comida, oven|horno, knife|cuchillo, fridge|refrigerador, spoon|cuchara, plate|plato, chef|chef
sport|deporte: ball|pelota, soccer|fútbol, basketball|baloncesto, run|correr, team|equipo, win|ganar, game|juego, tennis|tenis, goal|gol
soccer|fútbol: ball|pelota, goal|gol, team|equipo, messi|messi, field|cancha, kick|patear, world cup|mundial
game|juego: play|jugar, win|ganar, lose|perder, video game|videojuego, card|carta, board|tablero, fun|divertido, dice|dado, team|equipo
video game|videojuego: controller|control, mario|mario, console|consola, play|jugar, screen|pantalla, level|nivel, minecraft|minecraft
computer|computadora: screen|pantalla, keyboard|teclado, mouse|ratón, internet|internet, code|código, laptop|laptop, email|correo
phone|teléfono: call|llamar, text|mensaje, screen|pantalla, app|app, camera|cámara, selfie|selfie, battery|batería
internet|internet: website|página web, google|google, video|video, wifi|wifi, email|correo, social|redes, meme|meme
travel|viajar: plane|avión, car|carro, train|tren, map|mapa, suitcase|maleta, passport|pasaporte, vacation|vacaciones, hotel|hotel, trip|viaje
car|carro: road|carretera, drive|manejar, wheel|rueda, fast|rápido, gas|gasolina, red|rojo, race|carrera, garage|garaje
city|ciudad: building|edificio, street|calle, car|carro, people|gente, traffic|tráfico, bus|autobús, new york|nueva york, park|parque
money|dinero: gold|oro, bank|banco, rich|rico, coin|moneda, dollar|dólar, buy|comprar, shop|tienda, green|verde
shop|tienda: buy|comprar, money|dinero, clothes|ropa, store|tienda, mall|centro comercial, sale|oferta
clothes|ropa: shirt|camisa, pants|pantalón, shoe|zapato, hat|sombrero, sock|calcetín, dress|vestido, jacket|chaqueta, coat|abrigo
body|cuerpo: head|cabeza, hand|mano, foot|pie, eye|ojo, heart|corazón, nose|nariz, mouth|boca, arm|brazo, hair|pelo
doctor|doctor: hospital|hospital, sick|enfermo, nurse|enfermera, medicine|medicina, heart|corazón, health|salud
love|amor: heart|corazón, kiss|beso, rose|rosa, valentine|san valentín, hug|abrazo, red|rojo, couple|pareja, wedding|boda
feeling|sentimiento: happy|feliz, sad|triste, angry|enojado, love|amor, scared|miedo, tired|cansado, smile|sonrisa, cry|llorar
happy|feliz: smile|sonrisa, laugh|reír, fun|divertido, joy|alegría, party|fiesta, sun|sol, yellow|amarillo
time|tiempo: clock|reloj, hour|hora, minute|minuto, day|día, year|año, watch|reloj, calendar|calendario, late|tarde
day|día: sun|sol, morning|mañana, night|noche, week|semana, today|hoy, light|luz
light|luz: sun|sol, lamp|lámpara, bright|brillante, candle|vela, star|estrella, dark|oscuro, white|blanco
mountain|montaña: snow|nieve, climb|escalar, rock|roca, high|alto, hill|colina, volcano|volcán, everest|everest
water|agua: drink|beber, ocean|océano, rain|lluvia, river|río, ice|hielo, wet|mojado, blue|azul, swim|nadar, bottle|botella, fish|pez
cold|frío: ice|hielo, snow|nieve, winter|invierno, freeze|congelar, fridge|refrigerador, penguin|pingüino
hot|calor: sun|sol, fire|fuego, summer|verano, desert|desierto, coffee|café, spicy|picante, oven|horno
desert|desierto: sand|arena, camel|camello, hot|calor, cactus|cactus, sun|sol, dry|seco
zoo|zoológico: lion|león, elephant|elefante, giraffe|jirafa, monkey|mono, zebra|cebra, penguin|pingüino, tiger|tigre
bird|pájaro: flying|volar, wing|ala, nest|nido, egg|huevo, feather|pluma, sky|cielo, tweet|pío, parrot|loro, eagle|águila
superhero|superhéroe: hero|héroe, cape|capa, batman|batman, superman|superman, power|poder, mask|máscara, flying|volar, spider|araña
art|arte: paint|pintura, draw|dibujar, picture|dibujo, museum|museo, color|color, brush|pincel, artist|artista
work|trabajo: job|empleo, office|oficina, boss|jefe, money|dinero, computer|computadora, meeting|reunión, tired|cansado
vehicle|vehículo: car|carro, bus|autobús, train|tren, plane|avión, boat|barco, bike|bicicleta, truck|camión, taxi|taxi, motorcycle|moto, helicopter|helicóptero, wheel|rueda
sea creature|animal marino: fish|pez, shark|tiburón, whale|ballena, octopus|pulpo, dolphin|delfín, crab|cangrejo, jellyfish|medusa, starfish|estrella de mar, turtle|tortuga, seal|foca
pirate|pirata: ship|barco, treasure|tesoro, parrot|loro, island|isla, sword|espada, map|mapa, gold|oro, hook|garfio, flag|bandera, ocean|océano
treasure|tesoro: gold|oro, chest|cofre, map|mapa, pirate|pirata, diamond|diamante, jewel|joya, coin|moneda, hidden|escondido
jewel|joya: diamond|diamante, ring|anillo, gold|oro, necklace|collar, crown|corona, ruby|rubí, emerald|esmeralda, pearl|perla
wedding|boda: ring|anillo, bride|novia, dress|vestido, cake|pastel, love|amor, church|iglesia, kiss|beso, flower|flor, dance|bailar
hospital|hospital: doctor|doctor, nurse|enfermera, sick|enfermo, bed|cama, ambulance|ambulancia, medicine|medicina, surgery|cirugía
police|policía: cop|policía, car|carro, siren|sirena, jail|cárcel, thief|ladrón, badge|placa, crime|crimen, detective|detective
crime|crimen: thief|ladrón, steal|robar, police|policía, jail|cárcel, detective|detective, mystery|misterio, clue|pista, gun|pistola
mystery|misterio: detective|detective, clue|pista, secret|secreto, puzzle|rompecabezas, question|pregunta, sherlock|sherlock, dark|oscuro
science|ciencia: lab|laboratorio, experiment|experimento, atom|átomo, chemistry|química, biology|biología, physics|física, scientist|científico, robot|robot
robot|robot: machine|máquina, metal|metal, computer|computadora, ai|ia, future|futuro, laser|láser, android|androide
future|futuro: robot|robot, space|espacio, flying car|carro volador, time machine|máquina del tiempo, tomorrow|mañana, technology|tecnología
camping|acampar: tent|tienda de campaña, fire|fuego, forest|bosque, marshmallow|malvavisco, stars|estrellas, sleeping bag|saco de dormir, hike|caminata
garden|jardín: flower|flor, plant|planta, grass|césped, seed|semilla, rose|rosa, gnome|gnomo, shovel|pala, water|agua, bee|abeja
plant|planta: leaf|hoja, seed|semilla, root|raíz, grow|crecer, green|verde, flower|flor, cactus|cactus, tree|árbol, sun|sol
egypt|egipto: pyramid|pirámide, pharaoh|faraón, mummy|momia, desert|desierto, nile|nilo, sphinx|esfinge, sand|arena, camel|camello
monster|monstruo: dragon|dragón, vampire|vampiro, zombie|zombi, ghost|fantasma, werewolf|hombre lobo, scary|miedo, bigfoot|pie grande, alien|alien
vampire|vampiro: blood|sangre, bat|murciélago, night|noche, dracula|drácula, fangs|colmillos, coffin|ataúd, garlic|ajo, cape|capa
dragon|dragón: fire|fuego, wings|alas, castle|castillo, knight|caballero, scales|escamas, treasure|tesoro, egg|huevo, monster|monstruo
fairy tale|cuento de hadas: princess|princesa, castle|castillo, dragon|dragón, prince|príncipe, witch|bruja, fairy|hada, frog|rana, happy ending|final feliz, once upon a time|había una vez
princess|princesa: crown|corona, castle|castillo, prince|príncipe, dress|vestido, tiara|tiara, pink|rosa, queen|reina, cinderella|cenicienta
circus|circo: clown|payaso, tent|carpa, juggle|malabares, elephant|elefante, lion|león, acrobat|acróbata, popcorn|palomitas, ringmaster|maestro de ceremonias
clown|payaso: circus|circo, red nose|nariz roja, funny|gracioso, joke|chiste, balloon|globo, makeup|maquillaje, scary|miedo
funny|gracioso: joke|chiste, laugh|reír, clown|payaso, comedy|comedia, meme|meme, smile|sonrisa, silly|tonto
coffee|café: cup|taza, morning|mañana, black|negro, starbucks|starbucks, milk|leche, sugar|azúcar, hot|calor, bean|grano, energy|energía
drink|bebida: water|agua, juice|jugo, soda|refresco, coffee|café, tea|té, milk|leche, beer|cerveza, wine|vino, cup|taza
italy|italia: pizza|pizza, pasta|pasta, rome|roma, venice|venecia, gelato|helado, mario|mario, tower|torre
france|francia: paris|parís, eiffel tower|torre eiffel, bread|pan, cheese|queso, wine|vino, croissant|cruasán, fashion|moda
mexico|méxico: taco|taco, burrito|burrito, spicy|picante, mariachi|mariachi, sombrero|sombrero, avocado|aguacate, chili|chile, piñata|piñata
japan|japón: sushi|sushi, anime|anime, ninja|ninja, samurai|samurái, tokyo|tokio, ramen|ramen, robot|robot, cherry blossom|flor de cerezo
fast food|comida rápida: burger|hamburguesa, fries|papas fritas, pizza|pizza, hot dog|hot dog, soda|refresco, mcdonalds|mcdonalds, chicken|pollo, drive thru|autoservicio
vegetable|verdura: carrot|zanahoria, potato|papa, tomato|tomate, onion|cebolla, broccoli|brócoli, lettuce|lechuga, corn|maíz, pepper|pimiento, green|verde
ice|hielo: cold|frío, cube|cubo, skate|patinar, freeze|congelar, glacier|glaciar, snow|nieve, winter|invierno, cream|crema
rock|roca: stone|piedra, mountain|montaña, music|música, guitar|guitarra, hard|duro, metal|metal, band|banda, cave|cueva
band|banda: guitar|guitarra, drum|tambor, singer|cantante, concert|concierto, rock|roca, music|música, stage|escenario, fans|fans
dance|bailar: music|música, party|fiesta, ballet|ballet, salsa|salsa, disco|disco, shoes|zapatos, tiktok|tiktok, club|club
famous|famoso: star|estrella, celebrity|celebridad, actor|actor, singer|cantante, fans|fans, red carpet|alfombra roja, hollywood|hollywood, paparazzi|paparazzi
social media|redes sociales: instagram|instagram, tiktok|tiktok, youtube|youtube, twitter|twitter, like|me gusta, follow|seguir, influencer|influencer, viral|viral, meme|meme, selfie|selfie
youtube|youtube: video|video, subscribe|suscribirse, channel|canal, mrbeast|mrbeast, vlog|vlog, like|me gusta, red|rojo
money|dinero: dollar|dólar, rich|rico, bank|banco, coin|moneda, cash|efectivo, gold|oro, wallet|cartera, bitcoin|bitcoin
sleepy|soñoliento: yawn|bostezo, bed|cama, pillow|almohada, night|noche, tired|cansado, nap|siesta, coffee|café
baby|bebé: cry|llorar, milk|leche, diaper|pañal, cute|lindo, small|pequeño, crib|cuna, bottle|biberón, toy|juguete
toy|juguete: lego|lego, doll|muñeca, ball|pelota, teddy bear|osito de peluche, robot|robot, car|carro, play|jugar, kid|niño
weather|clima: tornado|tornado, hurricane|huracán, fog|niebla, hail|granizo, thunder|trueno, rainbow|arcoíris
sea monster|monstruo marino: sea|mar, monster|monstruo, ocean|océano, water|agua, dragon|dragón, kraken|kraken, loch ness|lago ness, tentacle|tentáculo, giant|gigante, sea serpent|serpiente marina, leviathan|leviatán
sea serpent|serpiente marina: sea|mar, snake|serpiente, dragon|dragón, water|agua, ocean|océano, monster|monstruo, leviathan|leviatán, gyarados|gyarados
chinese dragon|dragón chino: dragon|dragón, china|china, rain|lluvia, water|agua, red|rojo, new year|año nuevo, parade|desfile, luck|suerte
dragon boat|barco dragón: dragon|dragón, boat|barco, water|agua, river|río, race|carrera, china|china, paddle|remo
mermaid|sirena: ocean|océano, fish|pez, tail|cola, sea|mar, water|agua, little mermaid|la sirenita, shell|concha, swim|nadar, princess|princesa
phoenix|fénix: fire|fuego, bird|pájaro, rebirth|renacer, ash|ceniza, red|rojo, harry potter|harry potter, feather|pluma, immortal|inmortal
unicorn|unicornio: horse|caballo, horn|cuerno, rainbow|arcoíris, magic|magia, white|blanco, fairy tale|cuento de hadas, sparkle|brillo
pegasus|pegaso: horse|caballo, wings|alas, flying|volar, greek|griego, myth|mito, white|blanco
myth|mito: dragon|dragón, unicorn|unicornio, phoenix|fénix, mermaid|sirena, pegasus|pegaso, zeus|zeus, greek|griego, legend|leyenda, monster|monstruo
greek|griego: zeus|zeus, olympus|olimpo, myth|mito, god|dios, hercules|hércules, athens|atenas, medusa|medusa, statue|estatua
zeus|zeus: lightning|rayo, god|dios, greek|griego, thunder|trueno, sky|cielo, olympus|olimpo, king|rey
steam|vapor: water|agua, fire|fuego, hot|calor, cloud|nube, kettle|tetera, train|tren, boil|hervir, sauna|sauna
lava|lava: fire|fuego, volcano|volcán, rock|roca, hot|calor, red|rojo, magma|magma, floor is lava|el piso es lava, orange|naranja
volcano|volcán: lava|lava, fire|fuego, mountain|montaña, eruption|erupción, hawaii|hawái, hot|calor, rock|roca, ash|ceniza, smoke|humo
mud|lodo: water|agua, dirt|tierra, earth|tierra, pig|cerdo, rain|lluvia, wet|mojado, brown|café, swamp|pantano
swamp|pantano: frog|rana, mud|lodo, water|agua, shrek|shrek, alligator|caimán, green|verde, mosquito|mosquito, wet|mojado, toad|sapo
elements|elementos: water|agua, fire|fuego, earth|tierra, air|aire, avatar|avatar, nature|naturaleza, ice|hielo, lightning|rayo
lightning|rayo: storm|tormenta, thunder|trueno, electric|eléctrico, flash|destello, zeus|zeus, pikachu|pikachu, bolt|relámpago, sky|cielo, fast|rápido
electric|eléctrico: lightning|rayo, power|energía, battery|batería, light|luz, plug|enchufe, shock|descarga, pikachu|pikachu, eel|anguila
snake|serpiente: hiss|silbido, venom|veneno, cobra|cobra, slytherin|slytherin, reptile|reptil, scales|escamas, jungle|selva, long|largo, sea serpent|serpiente marina
reptile|reptil: snake|serpiente, lizard|lagartija, crocodile|cocodrilo, turtle|tortuga, scales|escamas, dragon|dragón, dinosaur|dinosaurio, komodo dragon|dragón de komodo, cold blooded|sangre fría
komodo dragon|dragón de komodo: dragon|dragón, lizard|lagartija, island|isla, indonesia|indonesia, reptile|reptil, big|grande
crocodile|cocodrilo: alligator|caimán, river|río, teeth|dientes, swamp|pantano, reptile|reptil, green|verde, nile|nilo, tears|lágrimas
river|río: water|agua, fish|pez, bridge|puente, boat|barco, nile|nilo, amazon|amazonas, flow|corriente, bank|orilla, crocodile|cocodrilo
lake|lago: water|agua, fish|pez, boat|barco, swim|nadar, loch ness|lago ness, duck|pato, swan|cisne, mountain|montaña, ice|hielo
boat|barco: sail|vela, ocean|océano, water|agua, captain|capitán, anchor|ancla, titanic|titanic, pirate|pirata, row|remar, ship|barco, river|río
tea|té: hot|calor, water|agua, cup|taza, green|verde, england|inglaterra, leaf|hoja, kettle|tetera, queen|reina, party|fiesta
bath|baño: water|agua, soap|jabón, bubbles|burbujas, rubber duck|patito de hule, tub|tina, clean|limpio, towel|toalla, shower|regadera
witch|bruja: broom|escoba, cauldron|caldero, black cat|gato negro, halloween|halloween, spell|hechizo, hat|sombrero, potion|poción, magic|magia, green|verde
knight|caballero: sword|espada, armor|armadura, horse|caballo, castle|castillo, dragon|dragón, shield|escudo, king|rey, princess|princesa, medieval|medieval
sword|espada: knight|caballero, blade|filo, fight|pelear, pirate|pirata, samurai|samurái, excalibur|excalibur, zelda|zelda, sharp|afilado, lightsaber|sable de luz
egg|huevo: chicken|pollo, breakfast|desayuno, easter|pascua, dragon|dragón, dinosaur|dinosaurio, nest|nido, omelet|omelet, yolk|yema, bird|pájaro
gold|oro: treasure|tesoro, coin|moneda, medal|medalla, yellow|amarillo, rich|rico, dragon|dragón, king|rey, crown|corona, ring|anillo, pirate|pirata
cave|cueva: dark|oscuro, bat|murciélago, bear|oso, rock|roca, dragon|dragón, treasure|tesoro, explore|explorar, caveman|cavernícola
wings|alas: bird|pájaro, flying|volar, angel|ángel, dragon|dragón, butterfly|mariposa, plane|avión, feather|pluma, fairy|hada, bat|murciélago
angel|ángel: wings|alas, halo|aureola, heaven|cielo, white|blanco, harp|arpa, cupid|cupido, good|bueno
heaven|cielo: angel|ángel, cloud|nube, god|dios, white|blanco, sky|cielo, gate|puerta, peace|paz
fly|mosca: insect|insecto, frog|rana, buzz|zumbido, wings|alas, trash|basura, annoying|molesto, spider|araña
air|aire: wind|viento, breathe|respirar, sky|cielo, oxygen|oxígeno, balloon|globo, plane|avión, bird|pájaro, fresh|fresco
wind|viento: air|aire, storm|tormenta, kite|papalote, blow|soplar, hurricane|huracán, sail|vela, cold|frío, windmill|molino
earth|tierra: planet|planeta, ground|suelo, dirt|tierra, world|mundo, globe|globo terráqueo, nature|naturaleza, green|verde, blue|azul
world|mundo: earth|tierra, globe|globo terráqueo, map|mapa, country|país, travel|viajar, world cup|mundial, people|gente
gray|gris: elephant|elefante, rock|roca, cloud|nube, rain|lluvia, mouse|ratón, old|viejo, wolf|lobo, steel|acero
brown|café: chocolate|chocolate, coffee|café, dirt|tierra, bear|oso, wood|madera, mud|lodo, dog|perro
orange|naranja: fruit|fruta, carrot|zanahoria, pumpkin|calabaza, sunset|atardecer, tiger|tigre, fire|fuego, juice|jugo, nemo|nemo
sunset|atardecer: sun|sol, orange|naranja, evening|tarde, beach|playa, sky|cielo, red|rojo, romantic|romántico
night sky|cielo nocturno: moon|luna, star|estrella, dark|oscuro, night|noche, galaxy|galaxia, owl|búho
cold drink|bebida fría: ice|hielo, soda|refresco, lemonade|limonada, summer|verano, juice|jugo
lemonade|limonada: lemon|limón, water|agua, sugar|azúcar, summer|verano, sour|ácido, yellow|amarillo, stand|puesto
sour|ácido: lemon|limón, lime|lima, candy|dulce, vinegar|vinagre, grapefruit|toronja
sweet|dulce: sugar|azúcar, candy|dulce, honey|miel, cake|pastel, chocolate|chocolate, dessert|postre, cute|lindo
honey|miel: bee|abeja, sweet|dulce, yellow|amarillo, winnie the pooh|winnie pooh, bear|oso, honeymoon|luna de miel, hive|colmena
bear|oso: honey|miel, forest|bosque, brown|café, teddy bear|osito de peluche, polar bear|oso polar, panda|panda, cave|cueva, grizzly|grizzly, winnie the pooh|winnie pooh
polar bear|oso polar: bear|oso, white|blanco, ice|hielo, arctic|ártico, snow|nieve, cold|frío, coca cola|coca cola
penguin|pingüino: ice|hielo, cold|frío, antarctica|antártida, black|negro, white|blanco, bird|pájaro, tuxedo|esmoquin, happy feet|happy feet, fish|pez
arctic|ártico: ice|hielo, snow|nieve, polar bear|oso polar, cold|frío, north pole|polo norte, igloo|iglú, penguin|pingüino
north pole|polo norte: santa claus|santa claus, ice|hielo, cold|frío, arctic|ártico, snow|nieve, compass|brújula
alien|alien: ufo|ovni, space|espacio, green|verde, planet|planeta, mars|marte, spaceship|nave espacial, et|et, little green men|hombrecitos verdes
mars|marte: red|rojo, planet|planeta, space|espacio, alien|alien, rover|rover, elon musk|elon musk, rocket|cohete
ninja|ninja: japan|japón, black|negro, sword|espada, stealth|sigilo, star|estrella, ninja turtles|tortugas ninja, fortnite|fortnite
spider|araña: web|telaraña, eight legs|ocho patas, insect|insecto, spider man|hombre araña, scary|miedo, halloween|halloween, tarantula|tarántula
web|telaraña: spider|araña, internet|internet, spider man|hombre araña, net|red, website|página web
hero|héroe: superhero|superhéroe, save|salvar, brave|valiente, cape|capa, firefighter|bombero, zelda|zelda, legend|leyenda
villain|villano: joker|joker, darth vader|darth vader, evil|malvado, bad|malo, voldemort|voldemort, thanos|thanos, grinch|grinch
evil|malvado: villain|villano, devil|diablo, dark|oscuro, witch|bruja, bad|malo, voldemort|voldemort, red|rojo
devil|diablo: red|rojo, horns|cuernos, fire|fuego, hell|infierno, evil|malvado, pitchfork|tridente, tail|cola
hell|infierno: devil|diablo, fire|fuego, hot|calor, red|rojo, evil|malvado, lava|lava
horn|cuerno: unicorn|unicornio, rhino|rinoceronte, bull|toro, devil|diablo, music|música, trumpet|trompeta, car|carro
bull|toro: red|rojo, horn|cuerno, spain|españa, cow|vaca, angry|enojado, rodeo|rodeo, red bull|red bull
spain|españa: madrid|madrid, barcelona|barcelona, paella|paella, flamenco|flamenco, bull|toro, spanish|español, beach|playa
treehouse|casa del árbol: tree|árbol, house|casa, kid|niño, wood|madera, ladder|escalera, club|club, forest|bosque
doghouse|casa del perro: dog|perro, house|casa, bone|hueso, yard|patio, trouble|problemas
mousetrap|ratonera: mouse|ratón, trap|trampa, cheese|queso, rat|rata
rat|rata: mouse|ratón, cheese|queso, sewer|alcantarilla, ratatouille|ratatouille, gray|gris, tail|cola, city|ciudad
cheese|queso: mouse|ratón, yellow|amarillo, pizza|pizza, milk|leche, cow|vaca, holes|agujeros, france|francia, sandwich|sándwich, rat|rata, moon|luna
milk and cookies|leche con galletas: milk|leche, cookie|galleta, santa claus|santa claus, christmas|navidad, snack|botana, dunk|remojar
cookie|galleta: chocolate|chocolate, milk|leche, oreo|oreo, sweet|dulce, bake|hornear, cookie monster|monstruo come galletas, dessert|postre, jar|frasco
baseball|béisbol: bat|bate, ball|pelota, base|base, glove|guante, home run|jonrón, sport|deporte, team|equipo, hot dog|hot dog
blueberry|arándano: blue|azul, berry|baya, fruit|fruta, muffin|panquecito, pie|pay
strawberry|fresa: straw|popote, berry|baya, red|rojo, fruit|fruta, jam|mermelada, cake|pastel, cream|crema
pineapple|piña: pine|pino, apple|manzana, fruit|fruta, yellow|amarillo, hawaii|hawái, pizza|pizza, spongebob|bob esponja
sandwich|sándwich: bread|pan, cheese|queso, ham|jamón, lunch|almuerzo, peanut butter|mantequilla de maní, subway|subway
bread|pan: toast|pan tostado, bakery|panadería, butter|mantequilla, sandwich|sándwich, flour|harina, wheat|trigo, france|francia
butter|mantequilla: bread|pan, toast|pan tostado, popcorn|palomitas, yellow|amarillo, milk|leche, peanut butter|mantequilla de maní
breakfast in bed|desayuno en la cama: breakfast|desayuno, bed|cama, mom|mamá, tray|bandeja
bedtime story|cuento para dormir: bed|cama, story|cuento, sleep|dormir, night|noche, book|libro, kid|niño
night light|lamparita: night|noche, light|luz, dark|oscuro, kid|niño, sleep|dormir
rainbow|arcoíris: sun|sol, rain|lluvia, leprechaun|duende, gold|oro, pride|orgullo
leprechaun|duende irlandés: gold|oro, rainbow|arcoíris, ireland|irlanda, green|verde, luck|suerte, clover|trébol
luck|suerte: clover|trébol, horseshoe|herradura, lucky|afortunado, seven|siete, dice|dado, casino|casino, ladybug|mariquita
horseshoe|herradura: horse|caballo, luck|suerte, metal|metal, shoe|zapato
football player|jugador de fútbol americano: football|fútbol americano, helmet|casco, touchdown|touchdown
helmet|casco: head|cabeza, bike|bicicleta, motorcycle|moto, safe|seguro, football|fútbol americano, knight|caballero, astronaut|astronauta
astronaut|astronauta: space|espacio, moon|luna, helmet|casco, rocket|cohete, nasa|nasa, float|flotar, suit|traje
nasa|nasa: space|espacio, rocket|cohete, astronaut|astronauta, moon|luna, mars|marte, america|américa
clock|reloj: time|tiempo, tick|tictac, alarm|alarma, wall|pared, hand|mano, cuckoo|cucú, midnight|medianoche
alarm|alarma: clock|reloj, morning|mañana, wake up|despertar, fire|fuego, police|policía, loud|ruidoso
morning|mañana: sun|sol, breakfast|desayuno, coffee|café, alarm|alarma, wake up|despertar, early|temprano, rooster|gallo
rooster|gallo: morning|mañana, chicken|pollo, farm|granja, egg|huevo, red|rojo, sunrise|amanecer
sunrise|amanecer: sun|sol, morning|mañana, orange|naranja, rooster|gallo, sky|cielo, early|temprano
window|ventana: glass|cristal, house|casa, view|vista, curtain|cortina, microsoft|microsoft, open|abrir
glass|cristal: window|ventana, cup|taza, mirror|espejo, cinderella|cenicienta, clear|transparente, break|romper
mirror|espejo: reflection|reflejo, glass|cristal, snow white|blancanieves, selfie|selfie, bathroom|baño, vampire|vampiro
bathroom|baño: toilet|inodoro, shower|regadera, toothbrush|cepillo de dientes, mirror|espejo, soap|jabón, towel|toalla
orange|naranja: red|rojo, yellow|amarillo
green|verde: blue|azul, yellow|amarillo
pink|rosa: red|rojo, white|blanco, flamingo|flamenco, pig|cerdo, barbie|barbie, bubblegum|chicle, princess|princesa
purple|morado: red|rojo, blue|azul
gray|gris: black|negro, white|blanco
season|estación: winter|invierno, summer|verano, spring|primavera, fall|otoño, autumn|otoño, weather|clima, year|año
round|redondo: ball|pelota, moon|luna, sun|sol, pizza|pizza, coin|moneda, wheel|rueda, clock|reloj, orange|naranja, earth|tierra, bubble|burbuja, donut|dona, plate|plato, circle|círculo, cookie|galleta
big|grande: elephant|elefante, whale|ballena, giant|gigante, mountain|montaña, dinosaur|dinosaurio, huge|enorme, house|casa, ocean|océano, bear|oso, giraffe|jirafa
small|pequeño: mouse|ratón, ant|hormiga, baby|bebé, bug|bicho, seed|semilla, kitten|gatito, puppy|cachorro, tiny|diminuto, insect|insecto
wet|mojado: water|agua, rain|lluvia, umbrella|paraguas, swim|nadar, towel|toalla, splash|salpicar, puddle|charco, ocean|océano, shower|regadera
cold|frío: water|agua, ice cream|helado, drink|bebida
spice|especia: salt|sal, pepper|pimienta, spicy|picante, cinnamon|canela, food|comida, kitchen|cocina, seasoning|sazón, chili|chile, curry|curry
honey|miel: flower|flor, pollen|polen
dessert|postre: strawberry|fresa, ice cream|helado, pie|pay, pudding|pudín
night|noche: sky|cielo, star|estrella, owl|búho, bat|murciélago
drive|manejar: car|carro, road|carretera, driver|conductor, license|licencia, steering wheel|volante, traffic|tráfico, truck|camión, bus|autobús
traffic|tráfico: car|carro, road|carretera, city|ciudad, jam|atasco, light|semáforo, honk|claxon
school bus|autobús escolar: school|escuela, bus|autobús, yellow|amarillo, kid|niño, ride|viaje
eiffel tower|torre eiffel: paris|parís, tower|torre, france|francia, iron|hierro, tall|alto
adam and eve|adán y eva: apple|manzana, snake|serpiente, garden|jardín, eden|edén, bible|biblia, eve|eva, adam|adán
eden|edén: garden|jardín, apple|manzana, snake|serpiente, paradise|paraíso, adam and eve|adán y eva
cowboy|vaquero: rider|jinete, ride|montar, saddle|silla de montar, lasso|lazo, boots|botas
ride|montar: horse|caballo, rider|jinete, bike|bicicleta, roller coaster|montaña rusa, car|carro
breakfast|desayuno: bacon|tocino, toast|pan tostado, orange juice|jugo de naranja
toast|pan tostado: bread|pan, butter|mantequilla, toaster|tostadora, breakfast|desayuno, jam|mermelada
farm|granja: farmer|granjero, cheese|queso, egg|huevo, milk|leche
hospital|hospital: doctor|doctor, nurse|enfermera, patient|paciente
party|fiesta: music|música, dance|bailar, club|club, dj|dj
band|banda: guitar|guitarra, drum|tambor, music|música
jungle|selva: monkey|mono, banana|plátano, tiger|tigre, lion|león
stripes|rayas: zebra|cebra, tiger|tigre, flag|bandera, shirt|camisa, candy cane|bastón de caramelo, bee|abeja, skunk|zorrillo
zoo|zoológico: tiger|tigre, zebra|cebra, lion|león, monkey|mono, elephant|elefante
write|escribir: pen|pluma, paper|papel, pencil|lápiz, book|libro, letter|carta, author|autor, essay|ensayo
read|leer: book|libro, library|biblioteca, story|cuento, glasses|lentes, newspaper|periódico, eyes|ojos
library|biblioteca: book|libro, read|leer, quiet|silencio, shelf|estante, librarian|bibliotecario
melt|derretir: ice|hielo, fire|fuego, snow|nieve, sun|sol, hot|calor, heat|calor, chocolate|chocolate, butter|mantequilla, candle|vela, cheese|queso, snowman|muñeco de nieve, ice cream|helado, wax|cera, glacier|glaciar
steam|vapor: ice|hielo, boil|hervir, shower|regadera
temperature|temperatura: hot|calor, cold|frío, fire|fuego, ice|hielo, thermometer|termómetro, weather|clima, fever|fiebre, degrees|grados
freeze|congelar: ice|hielo, cold|frío, water|agua, snow|nieve, freezer|congelador, frozen|frozen, winter|invierno
boil|hervir: water|agua, fire|fuego, hot|calor, pot|olla, egg|huevo, kettle|tetera, pasta|pasta, stove|estufa
burn|quemar: fire|fuego, sun|sol, hot|calor, wood|madera, paper|papel, candle|vela, toast|pan tostado, match|cerillo
puddle|charco: rain|lluvia, water|agua, ice|hielo, mud|lodo, boots|botas, splash|salpicar
fireplace|chimenea: fire|fuego, wood|madera, winter|invierno, warm|cálido, christmas|navidad, stocking|calcetín, santa|santa claus
rust|óxido: water|agua, metal|metal, iron|hierro, old|viejo, orange|naranja
ski|esquí: snow|nieve, mountain|montaña, winter|invierno, slope|pendiente, boots|botas, cold|frío
`;

export const POP = `
harry potter|harry potter: wizard|mago, magic|magia, wand|varita, owl|búho, glasses|lentes, school|escuela, hogwarts|hogwarts, broom|escoba, scar|cicatriz, spell|hechizo, voldemort|voldemort, book|libro
star wars|star wars: space|espacio, star|estrella, war|guerra, jedi|jedi, lightsaber|sable de luz, darth vader|darth vader, yoda|yoda, force|fuerza, galaxy|galaxia, robot|robot, sword|espada
spider man|hombre araña: spider|araña, man|hombre, web|telaraña, superhero|superhéroe, red|rojo, marvel|marvel, new york|nueva york, mask|máscara
batman|batman: bat|murciélago, man|hombre, night|noche, dark|oscuro, cape|capa, joker|joker, gotham|gotham, superhero|superhéroe, black|negro, rich|rico
superman|superman: super|súper, man|hombre, flying|volar, cape|capa, red|rojo, blue|azul, strong|fuerte, hero|héroe, krypton|kriptón
iron man|iron man: iron|hierro, man|hombre, metal|metal, robot|robot, marvel|marvel, suit|traje, red|rojo, gold|oro, rich|rico
marvel|marvel: avengers|vengadores, spider man|hombre araña, iron man|iron man, hulk|hulk, thor|thor, superhero|superhéroe, comic|cómic, captain america|capitán américa
hulk|hulk: green|verde, angry|enojado, strong|fuerte, smash|aplastar, giant|gigante, marvel|marvel, monster|monstruo
thor|thor: hammer|martillo, thunder|trueno, lightning|rayo, god|dios, marvel|marvel, viking|vikingo, strong|fuerte
pokemon|pokémon: pikachu|pikachu, ball|pelota, yellow|amarillo, electric|eléctrico, ash|ash, trainer|entrenador, catch|atrapar, game|juego, card|carta, monster|monstruo
pikachu|pikachu: yellow|amarillo, electric|eléctrico, mouse|ratón, lightning|rayo, pokemon|pokémon, cute|lindo, cheek|mejilla
mario|mario: plumber|plomero, mushroom|hongo, red|rojo, hat|sombrero, jump|saltar, princess|princesa, nintendo|nintendo, pipe|tubo, italy|italia, mustache|bigote, coin|moneda, video game|videojuego
minecraft|minecraft: block|bloque, cube|cubo, pixel|píxel, build|construir, creeper|creeper, pickaxe|pico, diamond|diamante, game|juego, video game|videojuego
fortnite|fortnite: battle|batalla, dance|bailar, build|construir, game|juego, bus|autobús, storm|tormenta, skin|skin, video game|videojuego
sonic|sonic: blue|azul, fast|rápido, hedgehog|erizo, ring|anillo, sega|sega, run|correr, speed|velocidad
zelda|zelda: link|link, sword|espada, princess|princesa, triforce|trifuerza, nintendo|nintendo, green|verde, shield|escudo, hero|héroe
frozen|frozen: ice|hielo, snow|nieve, elsa|elsa, anna|anna, olaf|olaf, cold|frío, princess|princesa, let it go|libre soy, disney|disney, snowman|muñeco de nieve
disney|disney: mickey mouse|mickey mouse, castle|castillo, princess|princesa, magic|magia, cartoon|caricatura, frozen|frozen, lion king|el rey león, movie|película
mickey mouse|mickey mouse: mouse|ratón, ears|orejas, disney|disney, black|negro, cartoon|caricatura, minnie|minnie, gloves|guantes
lion king|el rey león: lion|león, king|rey, simba|simba, africa|áfrica, disney|disney, hakuna matata|hakuna matata, jungle|selva, pride|orgullo
toy story|toy story: toy|juguete, story|historia, woody|woody, buzz lightyear|buzz lightyear, cowboy|vaquero, space|espacio, pixar|pixar
finding nemo|buscando a nemo: fish|pez, nemo|nemo, ocean|océano, dory|dory, orange|naranja, clownfish|pez payaso, sea|mar, pixar|pixar
shrek|shrek: ogre|ogro, green|verde, swamp|pantano, donkey|burro, onion|cebolla, princess|princesa, fiona|fiona
spongebob|bob esponja: sponge|esponja, yellow|amarillo, ocean|océano, pineapple|piña, patrick star|patricio estrella, krabby patty|cangreburger, sea|mar, square|cuadrado, cartoon|caricatura
the simpsons|los simpson: yellow|amarillo, homer|homero, bart|bart, donut|dona, springfield|springfield, cartoon|caricatura, family|familia, duff|duff
scooby doo|scooby doo: dog|perro, mystery|misterio, ghost|fantasma, van|camioneta, snack|botana, shaggy|shaggy, cartoon|caricatura
titanic|titanic: ship|barco, ice|hielo, iceberg|iceberg, ocean|océano, sink|hundirse, love|amor, jack|jack, rose|rosa, leonardo dicaprio|leonardo dicaprio
jurassic park|jurassic park: dinosaur|dinosaurio, park|parque, t rex|t rex, island|isla, jungle|selva, fossil|fósil
dinosaur|dinosaurio: t rex|t rex, fossil|fósil, extinct|extinto, big|grande, egg|huevo, jurassic park|jurassic park, meteor|meteorito, bone|hueso
the lord of the rings|el señor de los anillos: ring|anillo, hobbit|hobbit, wizard|mago, gandalf|gandalf, elf|elfo, mountain|montaña, journey|viaje, precious|tesoro
avatar|avatar: blue|azul, alien|alien, tree|árbol, planet|planeta, jungle|selva, james cameron|james cameron
the matrix|matrix: code|código, green|verde, computer|computadora, neo|neo, pill|pastilla, red|rojo, blue|azul, glasses|lentes, simulation|simulación
barbie|barbie: pink|rosa, doll|muñeca, ken|ken, dream house|casa de los sueños, fashion|moda, blonde|rubia, movie|película
wizard of oz|el mago de oz: wizard|mago, rainbow|arcoíris, tornado|tornado, witch|bruja, dorothy|dorothy, yellow brick road|camino amarillo, emerald|esmeralda, lion|león, scarecrow|espantapájaros
pinocchio|pinocho: nose|nariz, lie|mentira, wood|madera, puppet|títere, boy|niño, cricket|grillo
snow white|blancanieves: snow|nieve, white|blanco, apple|manzana, dwarf|enano, mirror|espejo, princess|princesa, poison|veneno, queen|reina
cinderella|cenicienta: shoe|zapato, glass|cristal, midnight|medianoche, pumpkin|calabaza, princess|princesa, ball|baile, fairy|hada, stepmother|madrastra
little mermaid|la sirenita: mermaid|sirena, ocean|océano, fish|pez, ariel|ariel, red|rojo, voice|voz, sea|mar, princess|princesa
jaws|tiburón: shark|tiburón, beach|playa, ocean|océano, teeth|dientes, movie|película, scary|miedo, boat|barco
ghostbusters|cazafantasmas: ghost|fantasma, slime|baba, proton|protón, new york|nueva york, who you gonna call|a quién vas a llamar
the beatles|the beatles: band|banda, music|música, john lennon|john lennon, yellow submarine|submarino amarillo, liverpool|liverpool, rock|roca
taylor swift|taylor swift: singer|cantante, music|música, pop|pop, swifties|swifties, guitar|guitarra, love|amor, eras tour|eras tour, cat|gato
michael jackson|michael jackson: singer|cantante, moonwalk|moonwalk, dance|bailar, glove|guante, thriller|thriller, pop|pop, king|rey
bad bunny|bad bunny: rabbit|conejo, bunny|conejito, reggaeton|reggaetón, puerto rico|puerto rico, singer|cantante, music|música
shakira|shakira: singer|cantante, hips|caderas, colombia|colombia, dance|bailar, music|música, waka waka|waka waka
messi|messi: soccer|fútbol, argentina|argentina, goal|gol, barcelona|barcelona, world cup|mundial, ten|diez, goat|cabra
cristiano ronaldo|cristiano ronaldo: soccer|fútbol, portugal|portugal, goal|gol, siu|siu, real madrid|real madrid, seven|siete
michael jordan|michael jordan: basketball|baloncesto, bulls|bulls, jump|saltar, shoes|tenis, nike|nike, legend|leyenda
olympics|olimpiadas: gold|oro, medal|medalla, rings|anillos, sport|deporte, run|correr, swim|nadar, torch|antorcha, world|mundo
nike|nike: shoes|tenis, sport|deporte, just do it|just do it, swoosh|swoosh, run|correr, jordan|jordan
apple|apple: iphone|iphone, mac|mac, computer|computadora, phone|teléfono, steve jobs|steve jobs, fruit|fruta, red|rojo
iphone|iphone: phone|teléfono, apple|apple, screen|pantalla, app|app, camera|cámara, selfie|selfie
google|google: search|buscar, internet|internet, computer|computadora, map|mapa, email|correo, youtube|youtube
mcdonalds|mcdonalds: burger|hamburguesa, fries|papas fritas, clown|payaso, golden arches|arcos dorados, happy meal|cajita feliz, fast food|comida rápida, ronald|ronald
starbucks|starbucks: coffee|café, green|verde, cup|taza, latte|latte, mermaid|sirena, frappuccino|frappuccino
coca cola|coca cola: soda|refresco, red|rojo, bubbles|burbujas, sugar|azúcar, bottle|botella, christmas|navidad, drink|bebida
lego|lego: block|bloque, build|construir, toy|juguete, brick|ladrillo, color|color, ouch|ay, kid|niño
among us|among us: impostor|impostor, space|espacio, sus|sospechoso, spaceship|nave espacial, vote|votar, game|juego, red|rojo
tiktok|tiktok: video|video, dance|bailar, viral|viral, phone|teléfono, trend|tendencia, music|música, short|corto
meme|meme: funny|gracioso, internet|internet, viral|viral, joke|chiste, cat|gato, image|imagen, doge|doge, rickroll|rickroll
santa claus|santa claus: christmas|navidad, gift|regalo, reindeer|reno, beard|barba, red|rojo, north pole|polo norte, chimney|chimenea, elf|elfo, sleigh|trineo
easter|pascua: egg|huevo, bunny|conejito, chocolate|chocolate, spring|primavera, basket|canasta, rabbit|conejo
valentine|san valentín: love|amor, heart|corazón, red|rojo, rose|rosa, chocolate|chocolate, kiss|beso, cupid|cupido, card|carta
zombie|zombi: dead|muerto, brain|cerebro, walking dead|walking dead, apocalypse|apocalipsis, monster|monstruo, slow|lento, green|verde
pirates of the caribbean|piratas del caribe: pirate|pirata, jack sparrow|jack sparrow, ship|barco, caribbean|caribe, treasure|tesoro, johnny depp|johnny depp
indiana jones|indiana jones: hat|sombrero, whip|látigo, treasure|tesoro, adventure|aventura, snake|serpiente, archaeologist|arqueólogo, temple|templo
james bond|james bond: spy|espía, seven|siete, gun|pistola, car|carro, martini|martini, secret|secreto, agent|agente, tuxedo|esmoquin
sherlock|sherlock: detective|detective, mystery|misterio, london|londres, clue|pista, watson|watson, pipe|pipa, magnifying glass|lupa
pac man|pac man: yellow|amarillo, ghost|fantasma, game|juego, maze|laberinto, dots|puntos, arcade|arcade, eat|comer
tetris|tetris: block|bloque, game|juego, line|línea, russia|rusia, puzzle|rompecabezas, falling|caer
angry birds|angry birds: bird|pájaro, angry|enojado, pig|cerdo, slingshot|resortera, game|juego, red|rojo
kung fu panda|kung fu panda: panda|panda, kung fu|kung fu, china|china, bear|oso, fight|pelear, noodles|fideos
the little prince|el principito: prince|príncipe, planet|planeta, rose|rosa, fox|zorro, star|estrella, book|libro, desert|desierto
ninja turtles|tortugas ninja: turtle|tortuga, ninja|ninja, pizza|pizza, sewer|alcantarilla, green|verde, leonardo|leonardo, raphael|rafael, michelangelo|miguel ángel, new york|nueva york
ice age|la era de hielo: ice|hielo, age|edad, mammoth|mamut, sloth|perezoso, acorn|bellota, snow|nieve, cold|frío, scrat|scrat
minions|minions: yellow|amarillo, banana|plátano, goggles|gafas, despicable me|mi villano favorito, gru|gru, small|pequeño, cartoon|caricatura
the avengers|los vengadores: avengers|vengadores, marvel|marvel, iron man|iron man, thor|thor, hulk|hulk, captain america|capitán américa, team|equipo, superhero|superhéroe
captain america|capitán américa: captain|capitán, america|américa, shield|escudo, star|estrella, marvel|marvel, red|rojo, blue|azul, hero|héroe
the incredibles|los increíbles: family|familia, superhero|superhéroe, red|rojo, super|súper, pixar|pixar, mask|máscara
cars|cars: car|carro, race|carrera, lightning mcqueen|rayo mcqueen, red|rojo, pixar|pixar, fast|rápido, road|carretera
up|up: balloon|globo, house|casa, flying|volar, old man|anciano, pixar|pixar, adventure|aventura
coco|coco: guitar|guitarra, mexico|méxico, skeleton|esqueleto, family|familia, music|música, day of the dead|día de muertos, pixar|pixar
the grinch|el grinch: green|verde, christmas|navidad, steal|robar, grumpy|gruñón, dog|perro, dr seuss|dr seuss
squid game|el juego del calamar: squid|calamar, game|juego, green|verde, red light|luz roja, money|dinero, korea|corea
wednesday|merlina: black|negro, braids|trenzas, addams family|familia addams, dance|bailar, school|escuela, hand|mano
stranger things|stranger things: upside down|mundo del revés, eleven|once, waffles|waffles, monster|monstruo, eighties|ochentas, bike|bicicleta
loch ness|lago ness: lake|lago, monster|monstruo, scotland|escocia, nessie|nessie, water|agua, dinosaur|dinosaurio, mystery|misterio
gyarados|gyarados: pokemon|pokémon, water|agua, dragon|dragón, angry|enojado, blue|azul, fish|pez, magikarp|magikarp
kraken|kraken: sea|mar, monster|monstruo, octopus|pulpo, tentacle|tentáculo, ship|barco, giant|gigante, pirates of the caribbean|piratas del caribe
avatar the last airbender|avatar la leyenda de aang: avatar|avatar, water|agua, fire|fuego, earth|tierra, air|aire, aang|aang, bending|control, arrow|flecha
king arthur|rey arturo: sword|espada, stone|piedra, knight|caballero, round table|mesa redonda, merlin|merlín, excalibur|excalibur, castle|castillo
winnie the pooh|winnie pooh: bear|oso, honey|miel, yellow|amarillo, piglet|piglet, tigger|tigger, forest|bosque, disney|disney
elon musk|elon musk: tesla|tesla, spacex|spacex, rocket|cohete, mars|marte, twitter|twitter, rich|rico, car|carro
tesla|tesla: car|carro, electric|eléctrico, elon musk|elon musk, battery|batería, fast|rápido
ratatouille|ratatouille: rat|rata, chef|chef, cook|cocinar, paris|parís, france|francia, pixar|pixar, kitchen|cocina
sesame street|plaza sésamo: elmo|elmo, cookie monster|monstruo come galletas, big bird|abelardo, muppets|muppets, kids|niños, letters|letras
game of thrones|juego de tronos: dragon|dragón, throne|trono, king|rey, winter|invierno, sword|espada, egg|huevo, ice|hielo, fire|fuego, wolf|lobo
the cat in the hat|el gato con sombrero: cat|gato, hat|sombrero, dr seuss|dr seuss, red|rojo, book|libro
`;

export const COMPOUNDS = `
sunflower|girasol: sun|sol, flower|flor, yellow|amarillo, seed|semilla, tall|alto
rainbow|arcoíris: rain|lluvia, bow|arco, color|color, sky|cielo, unicorn|unicornio
firefly|luciérnaga: fire|fuego, fly|mosca, light|luz, night|noche, insect|insecto, glow|brillo
snowman|muñeco de nieve: snow|nieve, man|hombre, winter|invierno, carrot|zanahoria, frozen|frozen, olaf|olaf, cold|frío
starfish|estrella de mar: star|estrella, fish|pez, ocean|océano, beach|playa, patrick star|patricio estrella
butterfly|mariposa: butter|mantequilla, fly|mosca, wings|alas, insect|insecto, caterpillar|oruga, flower|flor, color|color
pancake|panqueque: pan|sartén, cake|pastel, breakfast|desayuno, syrup|jarabe, flat|plano
cupcake|cupcake: cup|taza, cake|pastel, dessert|postre, frosting|glaseado, sweet|dulce
popcorn|palomitas: pop|pop, corn|maíz, movie|película, butter|mantequilla, cinema|cine, snack|botana
moonlight|luz de luna: moon|luna, light|luz, night|noche, romantic|romántico
sunshine|luz del sol: sun|sol, shine|brillar, light|luz, summer|verano, happy|feliz, yellow|amarillo
earthquake|terremoto: earth|tierra, quake|temblor, shake|sacudir, ground|suelo, disaster|desastre
football|fútbol americano: foot|pie, ball|pelota, sport|deporte, touchdown|touchdown, super bowl|super bowl
basketball|baloncesto: basket|canasta, ball|pelota, sport|deporte, hoop|aro, jordan|jordan, nba|nba
toothbrush|cepillo de dientes: tooth|diente, brush|cepillo, teeth|dientes, bathroom|baño, clean|limpio
lighthouse|faro: light|luz, house|casa, ocean|océano, boat|barco, tower|torre, beach|playa
fireworks|fuegos artificiales: fire|fuego, work|trabajo, sky|cielo, boom|bum, party|fiesta, new year|año nuevo, color|color
waterfall|cascada: water|agua, fall|caer, river|río, mountain|montaña, nature|naturaleza
watermelon|sandía: water|agua, melon|melón, fruit|fruta, red|rojo, green|verde, summer|verano, seeds|semillas
honeybee|abeja de miel: honey|miel, bee|abeja, yellow|amarillo, insect|insecto, flower|flor
honeymoon|luna de miel: honey|miel, moon|luna, wedding|boda, love|amor, travel|viajar, couple|pareja
dragonfly|libélula: dragon|dragón, fly|mosca, insect|insecto, wings|alas, pond|estanque
ladybug|mariquita: lady|dama, bug|bicho, red|rojo, dots|puntos, insect|insecto
spaceship|nave espacial: space|espacio, ship|barco, rocket|cohete, alien|alien, star wars|star wars, flying|volar
skyscraper|rascacielos: sky|cielo, building|edificio, tall|alto, city|ciudad, new york|nueva york
snowball|bola de nieve: snow|nieve, ball|pelota, winter|invierno, throw|lanzar, fight|pelear, cold|frío
snowflake|copo de nieve: snow|nieve, flake|copo, winter|invierno, cold|frío, white|blanco
hotdog|perro caliente: hot|calor, dog|perro, sausage|salchicha, bun|pan, ketchup|kétchup, mustard|mostaza
cowboy|vaquero: cow|vaca, boy|niño, horse|caballo, hat|sombrero, western|oeste, ranch|rancho, woody|woody
bookworm|ratón de biblioteca: book|libro, worm|gusano, read|leer, library|biblioteca, nerd|nerd
eyeball|globo ocular: eye|ojo, ball|pelota, see|ver, halloween|halloween
backpack|mochila: back|espalda, pack|paquete, school|escuela, bag|bolsa, travel|viajar
birthday cake|pastel de cumpleaños: birthday|cumpleaños, cake|pastel, candle|vela, party|fiesta
hot chocolate|chocolate caliente: hot|calor, chocolate|chocolate, winter|invierno, milk|leche, cup|taza, marshmallow|malvavisco
ice cream|helado: ice|hielo, cream|crema, cold|frío, summer|verano, cone|cono, vanilla|vainilla, chocolate|chocolate, dessert|postre
milkshake|malteada: milk|leche, shake|sacudir, ice cream|helado, straw|popote, sweet|dulce
seashell|concha marina: sea|mar, shell|concha, beach|playa, ocean|océano, sand|arena
sandcastle|castillo de arena: sand|arena, castle|castillo, beach|playa, bucket|cubeta, summer|verano
goldfish|pez dorado: gold|oro, fish|pez, orange|naranja, bowl|pecera, pet|mascota
jellyfish|medusa: jelly|gelatina, fish|pez, ocean|océano, sting|picar, transparent|transparente
werewolf|hombre lobo: wolf|lobo, man|hombre, moon|luna, full moon|luna llena, monster|monstruo, howl|aullar
headphones|audífonos: head|cabeza, phone|teléfono, music|música, listen|escuchar, sound|sonido
keyboard|teclado: key|llave, board|tablero, computer|computadora, piano|piano, type|escribir
password|contraseña: pass|pase, word|palabra, secret|secreto, computer|computadora, lock|candado
mailbox|buzón: mail|correo, box|caja, letter|carta, house|casa, postman|cartero
raincoat|impermeable: rain|lluvia, coat|abrigo, wet|mojado, yellow|amarillo, umbrella|paraguas
sunglasses|lentes de sol: sun|sol, glasses|lentes, summer|verano, beach|playa, cool|genial
moonwalk|moonwalk: moon|luna, walk|caminar, dance|bailar, michael jackson|michael jackson, astronaut|astronauta
nightmare|pesadilla: night|noche, mare|yegua, dream|sueño, scary|miedo, sleep|dormir, monster|monstruo
daydream|soñar despierto: day|día, dream|sueño, imagine|imaginar, cloud|nube, think|pensar
heartbreak|desamor: heart|corazón, break|romper, love|amor, sad|triste, cry|llorar
grasshopper|saltamontes: grass|césped, hopper|saltador, jump|saltar, insect|insecto, green|verde
bullfrog|rana toro: bull|toro, frog|rana, pond|estanque, croak|croar, big|grande
toadstool|hongo venenoso: toad|sapo, stool|banco, mushroom|hongo, forest|bosque, poison|veneno
frog prince|rana príncipe: frog|rana, prince|príncipe, kiss|beso, fairy tale|cuento de hadas, princess|princesa
lily pad|nenúfar: lily|lirio, pad|almohadilla, pond|estanque, frog|rana, green|verde, water|agua
magic wand|varita mágica: magic|magia, wand|varita, wizard|mago, fairy|hada, spell|hechizo, star|estrella
wizard hat|sombrero de mago: wizard|mago, hat|sombrero, purple|morado, star|estrella, magic|magia, pointy|puntiagudo
crystal ball|bola de cristal: crystal|cristal, ball|pelota, future|futuro, magic|magia, fortune|fortuna, witch|bruja
black hole|agujero negro: black|negro, hole|hoyo, space|espacio, galaxy|galaxia, gravity|gravedad, dark|oscuro
shooting star|estrella fugaz: star|estrella, shoot|disparar, wish|deseo, sky|cielo, night|noche, space|espacio
full moon|luna llena: moon|luna, full|lleno, night|noche, werewolf|hombre lobo, round|redondo
time machine|máquina del tiempo: time|tiempo, machine|máquina, future|futuro, past|pasado, travel|viajar, back to the future|volver al futuro
back to the future|volver al futuro: time machine|máquina del tiempo, car|carro, future|futuro, past|pasado, doc|doc, marty|marty, clock|reloj
peanut butter|mantequilla de maní: peanut|maní, butter|mantequilla, jelly|gelatina, sandwich|sándwich, brown|café
french fries|papas fritas: french|francés, fries|papas fritas, potato|papa, ketchup|kétchup, fast food|comida rápida, salt|sal
fire truck|camión de bomberos: fire|fuego, truck|camión, firefighter|bombero, red|rojo, siren|sirena, ladder|escalera
`;

export const ALIASES = `
couch: sofa | sofá, sillón
kid: child, children, kiddo | niño, niña, chico, chica
car: auto, automobile | auto, coche
mom: mother, mum, mama, mommy | madre, mami
dad: father, papa, daddy | padre, papi
phone: cellphone, mobile, smartphone, cell phone | celular, móvil
bike: bicycle | bici
movie: film, flick | filme, peli
rabbit: bunny | conejito
dog: puppy, doggy, pup | perrito, cachorro
cat: kitty, kitten | gatito, minino
tv: television | televisión, tele
happy: glad, joyful, cheerful | contento, alegre
sad: unhappy, upset | infeliz
big: large, huge, giant | grande, enorme, gigante
small: little, tiny | pequeño, chiquito
fast: quick, speedy, rapid | veloz
scary: spooky, creepy, frightening | aterrador, espeluznante
love: romance | romance
gift: present | presente
ocean: sea | mar
road: street | calle
fries: french fries, chips | papitas
soda: pop, soft drink | gaseosa
candy: sweets | caramelo, golosina
trash: garbage, rubbish | basura
hello: hi, hey | hola
mountain: mount | monte
spider man: spiderman | spiderman
superhero: super hero | super héroe
t rex: trex, tyrannosaurus | tiranosaurio
mcdonalds: mcdonald's | mcdonald
pokemon: pokémon | pokemon
ice cream: icecream | nieve
forest: woods | monte
`;
