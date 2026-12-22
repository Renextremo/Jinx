/*
 * word-data-world.ts
 * ------------------
 * General knowledge for the computer frogs: over 800 topics covering
 * animals, food, the body, people, home, clothes, nature, places, jobs,
 * sports, music, transport, stories and everyday ideas. It is what lets a
 * frog answer "animal" + "pearl" with "oyster", or "bird" + "pink" with
 * "flamingo".
 *
 * Same format as word-data.ts: a topic, a colon, then the words that go
 * with it, each written "english|español". The most typical words come
 * first in each list. A topic that already exists in word-data.ts is simply
 * extended.
 *
 *   WORLD   topics: words that go together.
 *   KINDS   kinds of things: every word in a list IS one of them (an owl is
 *           a bird, a guitar is an instrument). When one clue is a kind,
 *           the frogs look for a member that fits the other clue:
 *           "bird" + "night" = "owl".
 *
 * To teach the frogs something new, add a line (letters and spaces only).
 */

export const WORLD = `
animal|animal: tiger|tigre, elephant|elefante, bear|oso, rabbit|conejo, pig|cerdo, sheep|oveja, mouse|ratón, snake|serpiente, duck|pato, chicken|pollo, wolf|lobo, fox|zorro, deer|ciervo, giraffe|jirafa, zebra|cebra, turtle|tortuga, shark|tiburón, whale|ballena, dolphin|delfín, penguin|pingüino, owl|búho, eagle|águila, bee|abeja, butterfly|mariposa, spider|araña, ant|hormiga, crab|cangrejo, octopus|pulpo, kangaroo|canguro, panda|panda, gorilla|gorila, camel|camello, goat|cabra, donkey|burro, rat|rata, squirrel|ardilla, bat|murciélago, crocodile|cocodrilo, lizard|lagartija, hippo|hipopótamo, rhino|rinoceronte, koala|koala, parrot|loro, swan|cisne, seal|foca, oyster|ostra, clam|almeja, snail|caracol, worm|gusano, jellyfish|medusa, lobster|langosta, shrimp|camarón, starfish|estrella de mar, flamingo|flamenco, peacock|pavo real, hedgehog|erizo, raccoon|mapache, skunk|zorrillo, moose|alce, buffalo|búfalo, llama|llama, cheetah|guepardo, leopard|leopardo, hamster|hámster, beaver|castor, otter|nutria, walrus|morsa, polar bear|oso polar, sloth|perezoso, chameleon|camaleón, dinosaur|dinosaurio, mosquito|mosquito, ladybug|mariquita, scorpion|escorpión, salmon|salmón, goldfish|pez dorado, squid|calamar, seahorse|caballito de mar, pigeon|paloma, crow|cuervo, rooster|gallo, turkey|pavo, goose|ganso, ostrich|avestruz, wild|salvaje, fur|pelaje, tail|cola, paw|pata, vet|veterinario
dog|perro: bark|ladrar, bone|hueso, leash|correa, tail|cola, pet|mascota, fetch|buscar la pelota, paw|pata, loyal|leal, necklace|collar, walk|pasear, fur|pelaje
cat|gato: meow|miau, whiskers|bigotes, purr|ronronear, mouse|ratón, milk|leche, pet|mascota, claws|garras, nine lives|siete vidas, fur|pelaje, yarn|estambre
lion|león: king|rey, mane|melena, roar|rugido, jungle|selva, africa|áfrica, pride|orgullo, cat|gato, savanna|sabana, simba|simba
tiger|tigre: stripes|rayas, orange|naranja, jungle|selva, cat|gato, roar|rugido, india|india
elephant|elefante: trunk|trompa, big|grande, tusk|colmillo, ivory|marfil, africa|áfrica, gray|gris, memory|memoria, peanut|maní, ears|orejas
giraffe|jirafa: tall|alto, neck|cuello, spots|manchas, africa|áfrica, leaf|hoja, long|largo
zebra|cebra: stripes|rayas, black|negro, white|blanco, horse|caballo, africa|áfrica
monkey|mono: banana|plátano, tree|árbol, jungle|selva, climb|escalar, tail|cola, swing|columpio
gorilla|gorila: big|grande, strong|fuerte, jungle|selva, banana|plátano, chest|cofre, king kong|king kong
bear|oso: honey|miel, forest|bosque, cave|cueva, brown|café, teddy bear|osito de peluche, hibernate|hibernar, salmon|salmón, claws|garras
polar bear|oso polar: white|blanco, ice|hielo, arctic|ártico, snow|nieve, cold|frío, north pole|polo norte
panda|panda: bamboo|bambú, china|china, black|negro, white|blanco, bear|oso, cute|lindo
koala|koala: australia|australia, eucalyptus|eucalipto, tree|árbol, cute|lindo, sleep|dormir
kangaroo|canguro: australia|australia, jump|saltar, pouch|bolsa, hop|brincar, boxing|boxeo
wolf|lobo: howl|aullar, moon|luna, pack|paquete, forest|bosque, dog|perro, gray|gris, werewolf|hombre lobo
fox|zorro: orange|naranja, sly|astuto, tail|cola, forest|bosque, clever|listo, den|madriguera
deer|ciervo: antlers|cuernos de venado, forest|bosque, bambi|bambi, hunt|cazar
moose|alce: antlers|cuernos de venado, canada|canadá, big|grande, forest|bosque
rabbit|conejo: carrot|zanahoria, hop|brincar, ears|orejas, easter|pascua, hole|hoyo, fluffy|esponjoso, magician|mago
mouse|ratón: cheese|queso, small|pequeño, cat|gato, trap|trampa, squeak|chillido, tail|cola, mickey mouse|mickey mouse
rat|rata: sewer|alcantarilla, cheese|queso, tail|cola, city|ciudad, ratatouille|ratatouille
squirrel|ardilla: nut|nuez, acorn|bellota, tree|árbol, tail|cola, park|parque
hamster|hámster: wheel|rueda, pet|mascota, cage|jaula, cheek|mejilla, small|pequeño
hedgehog|erizo: spikes|púas, small|pequeño, sonic|sonic
bat|murciélago: night|noche, cave|cueva, vampire|vampiro, wings|alas, halloween|halloween, blind|ciego
pig|cerdo: mud|lodo, pink|rosa, farm|granja, bacon|tocino, oink|oinc, pork|carne de cerdo, ham|jamón
cow|vaca: milk|leche, farm|granja, moo|mu, grass|césped, beef|carne de res, leather|cuero, spots|manchas, cheese|queso
horse|caballo: ride|viaje, saddle|silla de montar, cowboy|vaquero, race|carrera, farm|granja, hay|heno, stable|establo, gallop|galopar, mane|melena
donkey|burro: shrek|shrek, stubborn|terco, farm|granja, ears|orejas
sheep|oveja: wool|lana, farm|granja, lamb|cordero, shepherd|pastor, white|blanco, sleep|dormir, count|contar
goat|cabra: horns|cuernos, farm|granja, mountain|montaña, cheese|queso, beard|barba
chicken|pollo: egg|huevo, farm|granja, wings|alas, nugget|nugget, feather|pluma, rooster|gallo, hen|gallina
rooster|gallo: morning|mañana, farm|granja, wake up|despertar, chicken|pollo, alarm|alarma
duck|pato: quack|cuac, pond|estanque, yellow|amarillo, feather|pluma, water|agua, bath|baño
goose|ganso: honk|claxon, pond|estanque, feather|pluma, golden egg|huevo de oro
turkey|pavo: thanksgiving|día de acción de gracias, bird|pájaro, gobble|glugluglú, dinner|cena, feather|pluma
bird|pájaro: fly|mosca, wings|alas, nest|nido, feather|pluma, egg|huevo, sing|cantar, sky|cielo, beak|pico, tree|árbol, cage|jaula
owl|búho: night|noche, wise|sabio, hoot|ulular, eyes|ojos, harry potter|harry potter, forest|bosque
eagle|águila: america|américa, fly|mosca, sky|cielo, bald|calvo, claws|garras, freedom|libertad
parrot|loro: talk|hablar, pirate|pirata, colorful|colorido, repeat|repetir, tropical|tropical, feather|pluma
penguin|pingüino: ice|hielo, antarctica|antártida, cold|frío, black|negro, white|blanco, tuxedo|esmoquin, waddle|andar como pato, snow|nieve
flamingo|flamenco: pink|rosa, one leg|una pata, florida|florida, bird|pájaro, lake|lago
peacock|pavo real: feather|pluma, colorful|colorido, tail|cola, proud|orgulloso
swan|cisne: white|blanco, lake|lago, elegant|elegante, ballet|ballet, neck|cuello
pigeon|paloma: city|ciudad, park|parque, bread|pan, statue|estatua, message|mensaje
crow|cuervo: black|negro, scarecrow|espantapájaros, bird|pájaro, smart|inteligente
ostrich|avestruz: big|grande, fast|rápido, egg|huevo, bird|pájaro, sand|arena, africa|áfrica
snake|serpiente: hiss|silbido, venom|veneno, long|largo, slither|reptar, scales|escamas, apple|manzana, bite|mordida
lizard|lagartija: desert|desierto, tail|cola, scales|escamas, sun|sol, green|verde
crocodile|cocodrilo: teeth|dientes, river|río, swamp|pantano, green|verde, tears|lágrimas
turtle|tortuga: shell|concha, slow|lento, green|verde, sea|mar, old|viejo
chameleon|camaleón: color|color, change|cambiar, tongue|lengua, camouflage|camuflaje, eyes|ojos
frog|rana: pond|estanque, green|verde, jump|saltar, lily pad|nenúfar, tongue|lengua, fly|mosca, prince|príncipe, ribbit|croac, tadpole|renacuajo
dinosaur|dinosaurio: extinct|extinto, fossil|fósil, big|grande, t rex|t rex, jurassic park|jurassic park, bone|hueso, meteor|meteorito, museum|museo
fish|pez: water|agua, swim|nadar, scales|escamas, fin|aleta, hook|garfio, aquarium|acuario, sea|mar, bowl|pecera, sushi|sushi
shark|tiburón: teeth|dientes, fin|aleta, jaws|tiburón, ocean|océano, attack|ataque, dangerous|peligroso
whale|ballena: big|grande, ocean|océano, blue|azul, spout|chorro
dolphin|delfín: smart|inteligente, ocean|océano, jump|saltar, friendly|amigable, aquarium|acuario
octopus|pulpo: eight|ocho, arm|brazo, tentacles|tentáculos, ink|tinta, ocean|océano, smart|inteligente
squid|calamar: ink|tinta, tentacles|tentáculos, ocean|océano, calamari|calamares, giant|gigante
jellyfish|medusa: sting|picar, ocean|océano, transparent|transparente, float|flotar, tentacles|tentáculos
crab|cangrejo: claws|garras, beach|playa, sideways|de lado, shell|concha, red|rojo, pinch|pellizco
lobster|langosta: red|rojo, claws|garras, expensive|caro, seafood|mariscos, butter|mantequilla
shrimp|camarón: small|pequeño, seafood|mariscos, pink|rosa, cocktail|coctel
oyster|ostra: pearl|perla, shell|concha, seafood|mariscos, ocean|océano, lemon|limón
clam|almeja: pearl|perla, shell|concha, beach|playa, seafood|mariscos, chowder|sopa de almejas, sand|arena
starfish|estrella de mar: star|estrella, beach|playa, ocean|océano, five|cinco, patrick|patricio
seahorse|caballito de mar: ocean|océano, small|pequeño, horse|caballo, curly|rizado
seal|foca: ocean|océano, ball|pelota, clap|aplaudir, ice|hielo, circus|circo
walrus|morsa: tusk|colmillo, ice|hielo, mustache|bigote, big|grande
otter|nutria: river|río, cute|lindo, float|flotar, hand|mano
beaver|castor: dam|presa, wood|madera, teeth|dientes, river|río, tail|cola, canada|canadá
salmon|salmón: pink|rosa, river|río, fish|pez, sushi|sushi, bear|oso, jump|saltar
goldfish|pez dorado: bowl|pecera, orange|naranja, pet|mascota, small|pequeño, memory|memoria
snail|caracol: slow|lento, shell|concha, slime|baba, garden|jardín, spiral|espiral
worm|gusano: dirt|tierra, apple|manzana, fishing|pesca, bird|pájaro, bait|carnada, long|largo
bee|abeja: honey|miel, sting|picar, buzz|zumbido, flower|flor, hive|colmena, yellow|amarillo, queen|reina, pollen|polen
butterfly|mariposa: wings|alas, colorful|colorido, caterpillar|oruga, flower|flor, cocoon|capullo, spring|primavera
caterpillar|oruga: butterfly|mariposa, leaf|hoja, cocoon|capullo, hungry|hambre, green|verde
spider|araña: web|telaraña, eight|ocho, legs|piernas, scary|miedo, spider man|hombre araña, halloween|halloween, silk|seda
ant|hormiga: small|pequeño, picnic|picnic, colony|colonia, strong|fuerte, hill|colina, work|trabajo, queen|reina
fly|mosca: buzz|zumbido, annoying|molesto, frog|rana, swatter|matamoscas, trash|basura, bird|pájaro, plane|avión, wings|alas, sky|cielo
mosquito|mosquito: bite|mordida, itch|comezón, blood|sangre, summer|verano, annoying|molesto, buzz|zumbido
ladybug|mariquita: red|rojo, spots|manchas, lucky|afortunado, small|pequeño, garden|jardín
scorpion|escorpión: sting|picar, desert|desierto, tail|cola, poison|veneno
camel|camello: desert|desierto, hump|joroba, sand|arena, water|agua, egypt|egipto
llama|llama: peru|perú, spit|escupir, wool|lana, andes|andes
hippo|hipopótamo: big|grande, river|río, africa|áfrica, mouth|boca
rhino|rinoceronte: horn|cuerno, africa|áfrica, gray|gris, big|grande, charge|embestir
cheetah|guepardo: fast|rápido, spots|manchas, africa|áfrica, run|correr
leopard|leopardo: spots|manchas, cat|gato, jungle|selva, print|estampado
sloth|perezoso: slow|lento, tree|árbol, lazy|perezoso, hang|colgar
raccoon|mapache: trash|basura, mask|máscara, night|noche, thief|ladrón
skunk|zorrillo: stink|apestar, smell|oler, black|negro, white|blanco, stripes|rayas
pet|mascota: dog|perro, cat|gato, hamster|hámster, goldfish|pez dorado, rabbit|conejo, parrot|loro, leash|correa, vet|veterinario, necklace|collar, turtle|tortuga
farm|granja: barn|establo, tractor|tractor, cow|vaca, pig|cerdo, chicken|pollo, sheep|oveja, horse|caballo, goat|cabra, hay|heno, scarecrow|espantapájaros, rooster|gallo, duck|pato
zoo|zoológico: cage|jaula, giraffe|jirafa, gorilla|gorila, penguin|pingüino, hippo|hipopótamo, rhino|rinoceronte, ticket|boleto, panda|panda
jungle|selva: gorilla|gorila, vines|lianas, tarzan|tarzán, parrot|loro, snake|serpiente, rainforest|selva tropical, leopard|leopardo
insect|insecto: ant|hormiga, bee|abeja, fly|mosca, spider|araña, mosquito|mosquito, ladybug|mariquita, butterfly|mariposa, beetle|escarabajo, worm|gusano, caterpillar|oruga, small|pequeño, legs|piernas
seafood|mariscos: shrimp|camarón, lobster|langosta, crab|cangrejo, oyster|ostra, clam|almeja, fish|pez, sushi|sushi, squid|calamar, salmon|salmón, restaurant|restaurante
shell|concha: beach|playa, turtle|tortuga, snail|caracol, crab|cangrejo, oyster|ostra, clam|almeja, egg|huevo, pearl|perla, sea|mar
pearl|perla: oyster|ostra, clam|almeja, necklace|collar, white|blanco, jewel|joya, ocean|océano, shell|concha, earring|arete, shiny|brillante
reptile|reptil: snake|serpiente, lizard|lagartija, crocodile|cocodrilo, turtle|tortuga, chameleon|camaleón, dinosaur|dinosaurio, scales|escamas
wool|lana: sheep|oveja, sweater|suéter, warm|cálido, knit|tejer, yarn|estambre, llama|llama
leather|cuero: cow|vaca, jacket|chaqueta, shoes|zapatos, belt|cinturón, wallet|cartera, brown|café
feather|pluma: bird|pájaro, pillow|almohada, light|luz, peacock|pavo real, chicken|pollo, wings|alas
nest|nido: bird|pájaro, egg|huevo, tree|árbol, home|casa, twigs|ramitas
web|telaraña: spider|araña, internet|internet, sticky|pegajoso, net|red, trap|trampa
hive|colmena: bee|abeja, honey|miel, queen|reina, buzz|zumbido
honey|miel: bee|abeja, sweet|dulce, bear|oso, golden|dorado, sticky|pegajoso, tea|té, winnie the pooh|winnie pooh
silk|seda: worm|gusano, soft|suave, spider|araña, dress|vestido, smooth|liso, china|china
ivory|marfil: elephant|elefante, tusk|colmillo, white|blanco, piano|piano
food|comida: pizza|pizza, burger|hamburguesa, pasta|pasta, rice|arroz, bread|pan, cheese|queso, chicken|pollo, salad|ensalada, soup|sopa, sandwich|sándwich, taco|taco, sushi|sushi, fries|papas fritas, egg|huevo, meat|carne, fruit|fruta, vegetable|verdura, breakfast|desayuno, lunch|almuerzo, dinner|cena, restaurant|restaurante, eat|comer, hungry|hambre, cook|cocinar, kitchen|cocina
fruit|fruta: apple|manzana, banana|plátano, orange|naranja, grape|uva, strawberry|fresa, watermelon|sandía, lemon|limón, pineapple|piña, mango|mango, peach|durazno, cherry|cereza, pear|pera, kiwi|kiwi, coconut|coco, blueberry|arándano, melon|melón, lime|lima, plum|ciruela, raspberry|frambuesa, juice|jugo, tree|árbol, sweet|dulce, healthy|saludable
vegetable|verdura: carrot|zanahoria, potato|papa, tomato|tomate, lettuce|lechuga, onion|cebolla, broccoli|brócoli, corn|maíz, cucumber|pepino, pepper|pimiento, spinach|espinaca, pumpkin|calabaza, garlic|ajo, peas|chícharos, bean|grano, mushroom|hongo, celery|apio, cabbage|col, eggplant|berenjena, salad|ensalada, green|verde, healthy|saludable, garden|jardín
apple|manzana: red|rojo, tree|árbol, pie|pay, doctor|doctor, teacher|maestro, isaac newton|isaac newton, snow white|blancanieves, juice|jugo, worm|gusano, green|verde, core|corazón de manzana
banana|plátano: yellow|amarillo, monkey|mono, peel|cáscara, slip|resbalar, split|banana split, minions|minions, fruit|fruta
orange|naranja: juice|jugo, vitamin|vitamina, peel|cáscara, citrus|cítrico, florida|florida
grape|uva: wine|vino, purple|morado, vine|parra, raisin|pasa, bunch|racimo, green|verde
strawberry|fresa: red|rojo, sweet|dulce, cream|crema, seeds|semillas, jam|mermelada, chocolate|chocolate
watermelon|sandía: summer|verano, red|rojo, green|verde, seeds|semillas, big|grande, juicy|jugoso, picnic|picnic
lemon|limón: sour|ácido, yellow|amarillo, lemonade|limonada, citrus|cítrico, tea|té, juice|jugo
lime|lima: green|verde, sour|ácido, citrus|cítrico, taco|taco
pineapple|piña: tropical|tropical, pizza|pizza, hawaii|hawái, spiky|espinoso, spongebob|bob esponja, yellow|amarillo
mango|mango: tropical|tropical, sweet|dulce, orange|naranja, yellow|amarillo, smoothie|licuado
peach|durazno: fuzzy|peludito, sweet|dulce, pink|rosa, princess|princesa, pit|hueso de fruta
cherry|cereza: red|rojo, pie|pay, small|pequeño, top|cima, tree|árbol, blossom|flor de cerezo, pit|hueso de fruta
pear|pera: green|verde, fruit|fruta, shape|forma, tree|árbol
coconut|coco: tropical|tropical, palm tree|palmera, milk|leche, island|isla, hard|duro, hairy|peludo, water|agua
blueberry|arándano: blue|azul, muffin|panquecito, small|pequeño, pancake|panqueque, berry|baya
avocado|aguacate: guacamole|guacamole, green|verde, toast|pan tostado, mexico|méxico, pit|hueso de fruta, healthy|saludable
carrot|zanahoria: orange|naranja, rabbit|conejo, vegetable|verdura, snowman|muñeco, eyes|ojos, cake|pastel
potato|papa: fries|papas fritas, mashed|puré, couch|sofá, baked|al horno, vegetable|verdura
tomato|tomate: red|rojo, ketchup|kétchup, sauce|salsa de tomate, salad|ensalada, pizza|pizza, fruit|fruta, vegetable|verdura
lettuce|lechuga: salad|ensalada, green|verde, burger|hamburguesa, leaf|hoja, crunchy|crujiente
onion|cebolla: cry|llorar, layers|capas, rings|anillos, tears|lágrimas, smell|oler, shrek|shrek
broccoli|brócoli: green|verde, tree|árbol, vegetable|verdura, healthy|saludable
corn|maíz: popcorn|palomitas, yellow|amarillo, cob|mazorca, farm|granja, field|cancha, maze|laberinto, tortilla|tortilla
cucumber|pepino: pickle|pepinillo, green|verde, salad|ensalada, cool|genial
pumpkin|calabaza: halloween|halloween, orange|naranja, pie|pay, carve|tallar, fall|otoño, cinderella|cenicienta, spice|especia
garlic|ajo: vampire|vampiro, smell|oler, bread|pan, breath|aliento
mushroom|hongo: pizza|pizza, mario|mario, forest|bosque, fungus|hongo, poison|veneno
pepper|pimiento: salt|sal, spicy|picante, red|rojo, green|verde, black|negro, sneeze|estornudo
spinach|espinaca: popeye|popeye, green|verde, strong|fuerte, leaf|hoja, healthy|saludable
peas|chícharos: green|verde, pod|vaina, small|pequeño, princess|princesa
bean|grano: burrito|burrito, coffee|café, green|verde, chili|chile, toast|pan tostado
pizza|pizza: cheese|queso, italy|italia, pepperoni|pepperoni, slice|rebanada, delivery|entrega a domicilio, tomato|tomate, oven|horno, pineapple|piña, round|redondo, party|fiesta
burger|hamburguesa: bun|pan, fries|papas fritas, cheese|queso, beef|carne de res, mcdonalds|mcdonalds, grill|parrilla, ketchup|kétchup, fast food|comida rápida
hot dog|hot dog: sausage|salchicha, bun|pan, mustard|mostaza, baseball|béisbol, ketchup|kétchup
fries|papas fritas: potato|papa, ketchup|kétchup, salt|sal, burger|hamburguesa, mcdonalds|mcdonalds, fast food|comida rápida
taco|taco: mexico|méxico, tortilla|tortilla, tuesday|martes, salsa|salsa, meat|carne, shell|concha
burrito|burrito: mexico|méxico, bean|grano, tortilla|tortilla, rice|arroz, wrap|envolver
pasta|pasta: italy|italia, spaghetti|espagueti, sauce|salsa de tomate, noodles|fideos, macaroni|macarrones, cheese|queso, tomato|tomate
spaghetti|espagueti: meatball|albóndiga, italy|italia, pasta|pasta, sauce|salsa de tomate, long|largo, fork|tenedor
noodles|fideos: ramen|ramen, soup|sopa, china|china, long|largo, chopsticks|palillos, pasta|pasta
sushi|sushi: japan|japón, rice|arroz, fish|pez, raw|crudo, chopsticks|palillos, roll|rollo, wasabi|wasabi, seaweed|alga, salmon|salmón
rice|arroz: white|blanco, china|china, sushi|sushi, grain|grano, bowl|pecera, chopsticks|palillos, bean|grano
bread|pan: toast|pan tostado, butter|mantequilla, sandwich|sándwich, bakery|panadería, loaf|hogaza, wheat|trigo, flour|harina, baguette|baguette
sandwich|sándwich: bread|pan, ham|jamón, cheese|queso, lunch|almuerzo, peanut butter|mantequilla de maní, picnic|picnic
soup|sopa: bowl|pecera, spoon|cuchara, hot|calor, chicken|pollo, sick|enfermo, tomato|tomate, noodles|fideos
salad|ensalada: lettuce|lechuga, healthy|saludable, tomato|tomate, dressing|aderezo, green|verde, bowl|pecera
cheese|queso: mouse|ratón, pizza|pizza, milk|leche, yellow|amarillo, holes|agujeros, cow|vaca, cracker|galleta salada, france|francia
egg|huevo: chicken|pollo, breakfast|desayuno, yolk|yema, shell|concha, easter|pascua, fried|frito, omelet|omelet, white|blanco, bacon|tocino
bacon|tocino: breakfast|desayuno, pig|cerdo, egg|huevo, crispy|crocante, pork|carne de cerdo
sausage|salchicha: hot dog|hot dog, breakfast|desayuno, pork|carne de cerdo, germany|alemania, meat|carne
steak|bistec: beef|carne de res, grill|parrilla, cow|vaca, rare|término medio, knife|cuchillo, meat|carne
meat|carne: beef|carne de res, pork|carne de cerdo, chicken|pollo, steak|bistec, butcher|carnicero, grill|parrilla, protein|proteína
pancake|panqueque: syrup|jarabe, breakfast|desayuno, butter|mantequilla, flat|plano, stack|pila, flip|voltear
waffle|waffle: syrup|jarabe, breakfast|desayuno, belgium|bélgica, squares|cuadritos
cereal|cereal: milk|leche, breakfast|desayuno, bowl|pecera, spoon|cuchara, box|caja, crunchy|crujiente
butter|mantequilla: bread|pan, yellow|amarillo, toast|pan tostado, milk|leche, knife|cuchillo, melt|derretir, popcorn|palomitas
jam|mermelada: strawberry|fresa, toast|pan tostado, jar|frasco, sweet|dulce, jelly|gelatina, traffic|tráfico
peanut butter|mantequilla de maní: jelly|gelatina, sandwich|sándwich, nut|nuez, sticky|pegajoso, jar|frasco
sugar|azúcar: sweet|dulce, candy|dulce, white|blanco, coffee|café, cake|pastel, cube|cubo
salt|sal: pepper|pimiento, sea|mar, shaker|salero, white|blanco, fries|papas fritas, ocean|océano
flour|harina: bread|pan, cake|pastel, white|blanco, bake|hornear, wheat|trigo
milk|leche: cow|vaca, white|blanco, cereal|cereal, cookie|galleta, baby|bebé, bottle|botella, cheese|queso, calcium|calcio, glass|cristal
yogurt|yogur: milk|leche, fruit|fruta, spoon|cuchara, breakfast|desayuno
ice cream|helado: cone|cono, cold|frío, vanilla|vainilla, chocolate|chocolate, summer|verano, scoop|bola de helado, sundae|sundae, truck|camión
cake|pastel: birthday|cumpleaños, candle|vela, chocolate|chocolate, slice|rebanada, frosting|glaseado, wedding|boda, bake|hornear, sweet|dulce, party|fiesta
cookie|galleta: chocolate chip|chispas de chocolate, milk|leche, bake|hornear, monster|monstruo, jar|frasco, sweet|dulce, santa|santa, fortune|fortuna
chocolate|chocolate: sweet|dulce, cocoa|cacao, brown|café, candy|dulce, bar|barra, milk|leche, valentine|san valentín, easter|pascua, dark|oscuro
candy|dulce: sweet|dulce, halloween|halloween, sugar|azúcar, lollipop|paleta, kid|niño, store|tienda, wrapper|envoltura
donut|dona: hole|hoyo, police|policía, coffee|café, glaze|glaseado, sprinkles|chispitas, round|redondo
pie|pay: apple|manzana, thanksgiving|día de acción de gracias, crust|corteza, pumpkin|calabaza, slice|rebanada, cherry|cereza
cupcake|cupcake: frosting|glaseado, birthday|cumpleaños, small|pequeño, sprinkles|chispitas, sweet|dulce
popcorn|palomitas: movie|película, corn|maíz, butter|mantequilla, cinema|cine, salt|sal, microwave|microondas, pop|pop
fries|papas fritas: potato|papa, salt|sal, crunchy|crujiente, bag|bolsa, dip|dip, salsa|salsa
gum|chicle: chew|masticar, bubble|burbuja, mint|menta, sticky|pegajoso, pink|rosa
lollipop|paleta: candy|dulce, stick|palo, lick|lamer, sweet|dulce
breakfast|desayuno: cereal|cereal, pancake|panqueque, waffle|waffle, egg|huevo, coffee|café, juice|jugo, morning|mañana, bacon|tocino, toast|pan tostado
lunch|almuerzo: sandwich|sándwich, school|escuela, noon|mediodía, box|caja, break|romper
dinner|cena: night|noche, family|familia, table|mesa, restaurant|restaurante, steak|bistec, date|cita
drink|beber: water|agua, juice|jugo, soda|refresco, coffee|café, tea|té, milk|leche, beer|cerveza, wine|vino, glass|cristal, straw|popote, thirsty|sediento, cup|taza, bottle|botella, lemonade|limonada
coffee|café: morning|mañana, bean|grano, cup|taza, caffeine|cafeína, black|negro, starbucks|starbucks, wake up|despertar, milk|leche, hot|calor, brown|café
tea|té: cup|taza, hot|calor, england|inglaterra, leaf|hoja, china|china, green|verde, bag|bolsa, kettle|tetera, honey|miel, lemon|limón
juice|jugo: orange|naranja, apple|manzana, fruit|fruta, glass|cristal, breakfast|desayuno, box|caja, straw|popote
soda|refresco: fizzy|burbujeante, can|lata, coca cola|coca cola, sugar|azúcar, bubbles|burbujas, straw|popote, sweet|dulce
lemonade|limonada: lemon|limón, summer|verano, stand|puesto, sweet|dulce, yellow|amarillo, cold|frío
smoothie|licuado: fruit|fruta, blender|licuadora, straw|popote, banana|plátano, healthy|saludable
wine|vino: grape|uva, red|rojo, glass|cristal, france|francia, bottle|botella, cheese|queso, italy|italia
beer|cerveza: foam|espuma, germany|alemania, bar|barra, bottle|botella, glass|cristal
restaurant|restaurante: waiter|mesero, menu|menú, food|comida, chef|chef, table|mesa, tip|propina, bill|cuenta, dinner|cena
kitchen|cocina: stove|estufa, oven|horno, fridge|refrigerador, sink|hundirse, knife|cuchillo, pot|olla, pan|sartén, chef|chef, cook|cocinar
chef|chef: cook|cocinar, hat|sombrero, kitchen|cocina, restaurant|restaurante, knife|cuchillo, ratatouille|ratatouille, food|comida
cook|cocinar: kitchen|cocina, chef|chef, food|comida, stove|estufa, recipe|receta, pan|sartén
bake|hornear: oven|horno, cake|pastel, bread|pan, cookie|galleta, flour|harina, bakery|panadería
bakery|panadería: bread|pan, cake|pastel, baker|panadero, croissant|cruasán, smell|oler, donut|dona
recipe|receta: cook|cocinar, book|libro, ingredients|ingredientes, grandma|abuela, kitchen|cocina
spicy|picante: chili|chile, hot|calor, pepper|pimiento, mexico|méxico, salsa|salsa, india|india, curry|curry
sour|ácido: lemon|limón, candy|dulce, lime|lima, face|cara, milk|leche
fork|tenedor: knife|cuchillo, spoon|cuchara, eat|comer, plate|plato, pasta|pasta
spoon|cuchara: soup|sopa, cereal|cereal, fork|tenedor, ice cream|helado, stir|revolver
knife|cuchillo: cut|cortar, sharp|afilado, fork|tenedor, kitchen|cocina, butter|mantequilla, chef|chef
plate|plato: food|comida, dish|platillo, table|mesa, round|redondo, dinner|cena
bowl|pecera: soup|sopa, cereal|cereal, fish|pez, rice|arroz, spoon|cuchara
cup|taza: coffee|café, tea|té, drink|beber, glass|cristal, mug|taza grande, world cup|mundial
bottle|botella: water|agua, baby|bebé, wine|vino, plastic|plástico, message|mensaje, glass|cristal
picnic|picnic: basket|canasta, park|parque, blanket|manta, ant|hormiga, sandwich|sándwich, summer|verano, grass|césped
barbecue|parrillada: grill|parrilla, summer|verano, meat|carne, smoke|humo, sauce|salsa de tomate, backyard|patio
fast food|comida rápida: burger|hamburguesa, fries|papas fritas, mcdonalds|mcdonalds, soda|refresco, fast|rápido
hungry|hambre: food|comida, eat|comer, stomach|estómago, snack|botana
thirsty|sediento: water|agua, drink|beber, desert|desierto, dry|seco
snack|botana: fries|papas fritas, cookie|galleta, hungry|hambre, small|pequeño, popcorn|palomitas
body|cuerpo: head|cabeza, arm|brazo, legs|piernas, hand|mano, foot|pie, heart|corazón, stomach|estómago, back|espalda, skin|skin, bone|hueso, muscle|músculo, blood|sangre, brain|cerebro
head|cabeza: hair|pelo, brain|cerebro, hat|sombrero, face|cara, think|pensar, neck|cuello
face|cara: eyes|ojos, nose|nariz, mouth|boca, smile|sonrisa, mask|máscara, makeup|maquillaje, mirror|espejo
eye|ojo: see|ver, glasses|lentes, blink|parpadear, cry|llorar, blue|azul, look|mirar, vision|vista
nose|nariz: smell|oler, sneeze|estornudo, face|cara, clown|payaso, pinocchio|pinocho, rudolph|rodolfo
mouth|boca: teeth|dientes, tongue|lengua, eat|comer, talk|hablar, lips|labios, kiss|beso, smile|sonrisa
ears|orejas: hear|oír, music|música, earring|arete, listen|escuchar, rabbit|conejo, sound|sonido
teeth|dientes: dentist|dentista, brush|pincel, white|blanco, smile|sonrisa, bite|mordida, fairy|hada, braces|frenos, toothpaste|pasta de dientes
tongue|lengua: taste|sabor, lick|lamer, mouth|boca, frog|rana
lips|labios: kiss|beso, lipstick|labial, red|rojo, mouth|boca, smile|sonrisa
hair|pelo: brush|pincel, long|largo, cut|cortar, shampoo|champú, blonde|rubia, salon|salón de belleza, comb|peine, braids|trenzas, curly|rizado
beard|barba: man|hombre, santa|santa, shave|afeitar, wizard|mago, chin|barbilla
hand|mano: finger|dedo, glove|guante, wave|ola, clap|aplaudir, hold|sostener, ring|anillo, shake|sacudir, five|cinco
finger|dedo: ring|anillo, point|señalar, nail|uña, hand|mano, thumb|pulgar, five|cinco
foot|pie: shoe|zapato, sock|calcetín, toe|dedo del pie, walk|pasear, kick|patear, smell|oler
legs|piernas: walk|pasear, run|correr, knee|rodilla, pants|pantalón, kick|patear
arm|brazo: hand|mano, elbow|codo, muscle|músculo, hug|abrazo, strong|fuerte
knee|rodilla: legs|piernas, bend|doblar, scrape|raspón
heart|corazón: love|amor, red|rojo, beat|latido, valentine|san valentín, blood|sangre, doctor|doctor, broken|roto
brain|cerebro: think|pensar, smart|inteligente, head|cabeza, zombie|zombi, idea|idea, memory|memoria
bone|hueso: dog|perro, skeleton|esqueleto, break|romper, white|blanco
skeleton|esqueleto: bone|hueso, halloween|halloween, scary|miedo, skull|calavera
blood|sangre: red|rojo, vampire|vampiro, heart|corazón, cut|cortar, donate|donar
muscle|músculo: strong|fuerte, gym|gimnasio, arm|brazo, flex|presumir músculo, protein|proteína
stomach|estómago: hungry|hambre, food|comida, belly|panza, ache|dolor
skin|skin: sun|sol, tan|bronceado, soft|suave, lotion|crema, burn|quemar
doctor|doctor: hospital|hospital, nurse|enfermera, sick|enfermo, medicine|medicina, stethoscope|estetoscopio, apple|manzana
sick|enfermo: doctor|doctor, bed|cama, medicine|medicina, fever|fiebre, cough|tos, cold|frío, soup|sopa, tissue|pañuelo
medicine|medicina: pill|pastilla, sick|enfermo, doctor|doctor, pharmacy|farmacia, cough|tos, bitter|amargo
sleep|dormir: bed|cama, night|noche, dream|sueño, pillow|almohada, tired|cansado, snore|roncar, sheep|oveja, pajamas|pijama
dream|sueño: sleep|dormir, night|noche, nightmare|pesadilla, wish|deseo, cloud|nube, big|grande
tired|cansado: sleep|dormir, yawn|bostezo, bed|cama, coffee|café, work|trabajo
bath|baño: bubble|burbuja, water|agua, duck|pato, soap|jabón, tub|tina, towel|toalla
shower|regadera: water|agua, soap|jabón, sing|cantar, wet|mojado, shampoo|champú, rain|lluvia
soap|jabón: bubbles|burbujas, wash|lavar, hand|mano, clean|limpio, bath|baño
toothbrush|cepillo de dientes: teeth|dientes, toothpaste|pasta de dientes, dentist|dentista, morning|mañana, bathroom|baño
towel|toalla: dry|seco, beach|playa, bath|baño, wet|mojado, pool|piscina
family|familia: mom|mamá, dad|papá, brother|hermano, sister|hermana, baby|bebé, home|casa, love|amor, grandma|abuela, tree|árbol, dinner|cena
mom|mamá: dad|papá, love|amor, hug|abrazo, family|familia, cook|cocinar, kid|niño
dad|papá: mom|mamá, joke|chiste, family|familia, work|trabajo, tie|corbata, grill|parrilla
baby|bebé: cry|llorar, diaper|pañal, bottle|botella, small|pequeño, crib|cuna, cute|lindo, milk|leche, stroller|carriola, born|nacer
grandma|abuela: cookie|galleta, old|viejo, knit|tejer, love|amor, glasses|lentes, wolf|lobo, grandpa|abuelo
grandpa|abuelo: old|viejo, story|cuento, cane|bastón, grandma|abuela, nap|siesta
brother|hermano: sister|hermana, family|familia, fight|pelear, twin|gemelo
sister|hermana: brother|hermano, family|familia, twin|gemelo, share|compartir
friend|amigo: best|mejor, play|jugar, school|escuela, trust|confianza, hug|abrazo, party|fiesta
kid|niño: play|jugar, school|escuela, toy|juguete, small|pequeño, candy|dulce, playground|parque de juegos
king|rey: crown|corona, queen|reina, castle|castillo, throne|trono, lion|león, chess|ajedrez, royal|real, prince|príncipe
queen|reina: king|rey, crown|corona, england|inglaterra, bee|abeja, chess|ajedrez, royal|real
prince|príncipe: princess|princesa, king|rey, frog|rana, charming|encantador, castle|castillo, horse|caballo
princess|princesa: castle|castillo, prince|príncipe, crown|corona, dress|vestido, disney|disney, pink|rosa, frog|rana, peas|chícharos
wedding|boda: bride|novia, ring|anillo, cake|pastel, dress|vestido, church|iglesia, love|amor, white|blanco, groom|novio
birthday|cumpleaños: cake|pastel, candle|vela, party|fiesta, gift|regalo, balloon|globo, wish|deseo, age|edad, song|canción
love|amor: heart|corazón, kiss|beso, valentine|san valentín, red|rojo, rose|rosa, hug|abrazo, wedding|boda
kiss|beso: love|amor, lips|labios, frog|rana, mistletoe|muérdago, goodbye|adiós
hug|abrazo: love|amor, bear|oso, arm|brazo, friend|amigo, warm|cálido
happy|feliz: smile|sonrisa, laugh|reír, sun|sol, joy|alegría, birthday|cumpleaños, yellow|amarillo
sad|triste: cry|llorar, tears|lágrimas, blue|azul, rain|lluvia, alone|solo
angry|enojado: red|rojo, mad|enojado, fight|pelear, yell|gritar, hulk|hulk
scared|miedo: ghost|fantasma, dark|oscuro, scream|grito, horror|terror, spider|araña, monster|monstruo
cry|llorar: tears|lágrimas, sad|triste, baby|bebé, onion|cebolla, tissue|pañuelo
laugh|reír: funny|gracioso, joke|chiste, clown|payaso, smile|sonrisa, comedy|comedia, tickle|cosquillas
smile|sonrisa: happy|feliz, teeth|dientes, face|cara, photo|foto, cheese|queso, friend|amigo
funny|gracioso: joke|chiste, laugh|reír, clown|payaso, comedy|comedia, meme|meme
joke|chiste: laugh|reír, funny|gracioso, dad|papá, clown|payaso
old|viejo: grandma|abuela, grandpa|abuelo, wrinkles|arrugas, antique|antigüedad, age|edad, wise|sabio
young|joven: kid|niño, baby|bebé, new|nuevo
strong|fuerte: muscle|músculo, gym|gimnasio, hulk|hulk, superhero|superhéroe, lift|levantar, ant|hormiga
smart|inteligente: brain|cerebro, glasses|lentes, albert einstein|albert einstein, book|libro, school|escuela, owl|búho
rich|rico: money|dinero, gold|oro, mansion|mansión, diamond|diamante, yacht|yate, king|rey
poor|pobre: money|dinero, beggar|mendigo, robin hood|robin hood, empty|vacío
beautiful|hermoso: flower|flor, princess|princesa, sunset|atardecer, mirror|espejo, rose|rosa
ugly|feo: duckling|patito, troll|trol, monster|monstruo, sweater|suéter
house|casa: home|casa, roof|techo, door|puerta, window|ventana, family|familia, garden|jardín, room|cuarto, key|llave, chimney|chimenea, garage|garaje
room|cuarto: bed|cama, door|puerta, wall|pared, house|casa, window|ventana
bedroom|recámara: bed|cama, pillow|almohada, sleep|dormir, closet|clóset, lamp|lámpara, blanket|manta
bed|cama: sleep|dormir, pillow|almohada, blanket|manta, night|noche, dream|sueño, monster|monstruo, mattress|colchón, sheets|sábanas
pillow|almohada: bed|cama, sleep|dormir, soft|suave, fight|pelear, feather|pluma, head|cabeza
blanket|manta: warm|cálido, bed|cama, cozy|acogedor, cold|frío, sleep|dormir, soft|suave
bathroom|baño: toilet|inodoro, shower|regadera, mirror|espejo, sink|hundirse, bath|baño, towel|toalla, soap|jabón, toothbrush|cepillo de dientes
toilet|inodoro: bathroom|baño, paper|papel, flush|jalar la palanca, seat|asiento, plumber|plomero
mirror|espejo: reflection|reflejo, face|cara, bathroom|baño, snow white|blancanieves, glass|cristal, broken|roto
living room|sala: couch|sofá, tv|televisión, fireplace|chimenea, family|familia, lamp|lámpara
couch|sofá: tv|televisión, sit|sentarse, potato|papa, living room|sala, pillow|almohada, nap|siesta
chair|silla: sit|sentarse, table|mesa, desk|pupitre, legs|piernas, wood|madera, rocking|mecedora
table|mesa: chair|silla, dinner|cena, wood|madera, legs|piernas, eat|comer, desk|pupitre
desk|pupitre: school|escuela, computer|computadora, work|trabajo, chair|silla, office|oficina, pencil|lápiz
door|puerta: key|llave, open|abrir, knock|tocar la puerta, lock|candado, bell|campana, handle|manija, house|casa, close|cerrar
window|ventana: glass|cristal, open|abrir, view|vista, curtain|cortina, house|casa, light|luz, break|romper
key|llave: door|puerta, lock|candado, car|carro, open|abrir, piano|piano, secret|secreto, treasure|tesoro
lock|candado: key|llave, door|puerta, safe|seguro, secure|seguro, bike|bicicleta
stairs|escaleras: up|up, down|abajo, climb|escalar, steps|escalones, house|casa, fall|otoño
roof|techo: house|casa, top|cima, rain|lluvia, chimney|chimenea, santa|santa
chimney|chimenea: santa|santa, smoke|humo, roof|techo, fireplace|chimenea
garden|jardín: flower|flor, plant|planta, grow|crecer, vegetable|verdura, gnome|gnomo, hose|manguera, grass|césped, tree|árbol, soil|tierra de jardín
garage|garaje: car|carro, tools|herramientas, door|puerta, house|casa, band|banda
fence|cerca: yard|patio, wood|madera, white|blanco, jump|saltar, sheep|oveja
lamp|lámpara: light|luz, genie|genio, desk|pupitre, bulb|foco, night|noche, aladdin|aladino
light|luz: lamp|lámpara, sun|sol, bulb|foco, dark|oscuro, switch|switch, bright|brillante, candle|vela, fast|rápido
bulb|foco: idea|idea, light|luz, lamp|lámpara, edison|edison, electric|eléctrico
candle|vela: fire|fuego, birthday|cumpleaños, wax|cera, light|luz, cake|pastel, wick|mecha, dark|oscuro, melt|derretir
clock|reloj: time|tiempo, tick|tictac, alarm|alarma, wall|pared, hand|mano, hour|hora, watch|reloj
watch|reloj: time|tiempo, wrist|muñeca de la mano, clock|reloj, look|mirar
tv|televisión: show|programa, remote|control remoto, couch|sofá, movie|película, screen|pantalla, new|nuevo, cartoon|caricatura, netflix|netflix
remote|control remoto: tv|televisión, controller|control, button|botón, couch|sofá, lost|perdido
radio|radio: music|música, car|carro, station|estación de tren, song|canción, new|nuevo, old|viejo
phone|teléfono: call|llamar, text|mensaje, app|app, ring|anillo, screen|pantalla, number|número, selfie|selfie
computer|computadora: keyboard|teclado, mouse|ratón, screen|pantalla, internet|internet, game|juego, work|trabajo, laptop|laptop, code|código
keyboard|teclado: type|escribir, computer|computadora, piano|piano, key|llave, letters|letras
internet|internet: wifi|wifi, google|google, computer|computadora, web|telaraña, online|en línea, youtube|youtube
camera|cámara: photo|foto, picture|dibujo, smile|sonrisa, flash|destello, lens|lente, movie|película, selfie|selfie
photo|foto: camera|cámara, frame|marco, smile|sonrisa, album|álbum, memory|memoria, selfie|selfie
book|libro: read|leer, page|página, library|biblioteca, story|cuento, author|autor, cover|portada, school|escuela, chapter|capítulo
paper|papel: pen|pluma, write|escribir, tree|árbol, white|blanco, scissors|tijeras, rock|roca, new|nuevo, plane|avión, toilet|inodoro
pen|pluma: write|escribir, ink|tinta, paper|papel, blue|azul, pencil|lápiz, sign|letrero
pencil|lápiz: write|escribir, eraser|borrador, draw|dibujar, school|escuela, yellow|amarillo, lead|grafito, sharp|afilado
scissors|tijeras: cut|cortar, paper|papel, hair|pelo, rock|roca, sharp|afilado, craft|manualidad
glue|pegamento: stick|palo, paper|papel, craft|manualidad, sticky|pegajoso
tape|cinta adhesiva: sticky|pegajoso, gift|regalo, measure|medir
box|caja: gift|regalo, cardboard|cartón, cat|gato, move|mudanza, open|abrir, square|cuadrado
bag|bolsa: shop|tienda, carry|cargar, paper|papel, plastic|plástico, school|escuela, hand|mano
backpack|mochila: school|escuela, book|libro, hike|caminata, carry|cargar, zipper|cierre
umbrella|paraguas: rain|lluvia, wet|mojado, open|abrir, mary poppins|mary poppins, beach|playa, handle|manija
broom|escoba: sweep|barrer, witch|bruja, floor|piso, clean|limpio, fly|mosca, dust|polvo
vacuum|aspiradora: clean|limpio, carpet|alfombra, dust|polvo, loud|ruidoso, space|espacio
trash|basura: can|lata, smell|oler, bin|bote, recycle|reciclar, raccoon|mapache, truck|camión
fridge|refrigerador: cold|frío, food|comida, kitchen|cocina, milk|leche, magnet|imán, ice|hielo, door|puerta
oven|horno: bake|hornear, hot|calor, pizza|pizza, cake|pastel, kitchen|cocina, cookie|galleta
stove|estufa: cook|cocinar, fire|fuego, pot|olla, kitchen|cocina, hot|calor, pan|sartén
microwave|microondas: popcorn|palomitas, fast|rápido, heat|calor, beep|bip, kitchen|cocina
toaster|tostadora: toast|pan tostado, bread|pan, pop|pop, breakfast|desayuno
sink|hundirse: water|agua, dish|platillo, kitchen|cocina, wash|lavar, faucet|llave del agua, bathroom|baño
pot|olla: cook|cocinar, soup|sopa, plant|planta, gold|oro, stove|estufa, boil|hervir
pan|sartén: fries|papas fritas, egg|huevo, cook|cocinar, kitchen|cocina, pancake|panqueque
laundry|ropa sucia: clothes|ropa, wash|lavar, dirty|sucio, dry|seco, basket|canasta, fold|doblar ropa, soap|jabón
iron|hierro: clothes|ropa, metal|metal, hot|calor, flat|plano, wrinkles|arrugas
hammer|martillo: nail|uña, tools|herramientas, thor|thor, build|construir, hit|golpe, wood|madera
nail|uña: hammer|martillo, finger|dedo, polish|esmalte, wood|madera, sharp|afilado
tools|herramientas: hammer|martillo, screwdriver|destornillador, wrench|llave inglesa, saw|serrucho, fix|arreglar, box|caja, build|construir, drill|taladro
saw|serrucho: wood|madera, cut|cortar, tools|herramientas, tree|árbol, sharp|afilado
ladder|escalera: climb|escalar, tall|alto, firefighter|bombero, paint|pintura, roof|techo, steps|escalones
rope|cuerda: tie|corbata, jump|saltar, climb|escalar, knot|nudo, cowboy|vaquero, pull|jalar
paint|pintura: brush|pincel, color|color, wall|pared, art|arte, artist|artista, canvas|lienzo, wet|mojado
brush|pincel: paint|pintura, hair|pelo, teeth|dientes, artist|artista, sweep|barrer
bucket|cubeta: water|agua, sand|arena, mop|trapeador, beach|playa, list|lista, well|pozo
toy|juguete: kid|niño, play|jugar, doll|muñeca, lego|lego, teddy bear|osito de peluche, toy story|toy story, box|caja, christmas|navidad, ball|pelota, robot|robot
doll|muñeca: barbie|barbie, toy|juguete, girl|niña pequeña, house|casa, scary|miedo, dress|vestido
teddy bear|osito de peluche: toy|juguete, hug|abrazo, soft|suave, bed|cama, kid|niño, cute|lindo, brown|café
lego|lego: build|construir, brick|ladrillo, toy|juguete, block|bloque, colorful|colorido
ball|pelota: round|redondo, bounce|rebotar, kick|patear, throw|lanzar, sport|deporte, play|jugar, dog|perro, catch|atrapar
balloon|globo: party|fiesta, air|aire, pop|pop, birthday|cumpleaños, helium|helio, float|flotar, clown|payaso
kite|papalote: fly|mosca, wind|viento, string|hilo, sky|cielo, beach|playa, diamond|diamante
puzzle|rompecabezas: piece|pieza, solve|resolver, picture|dibujo, hard|duro, game|juego
game|juego: play|jugar, win|ganar, video game|videojuego, board|tablero, card|carta, fun|divertido, lose|perder, rules|reglas, chess|ajedrez
card|carta: poker|póker, deck|baraja, ace|as, king|rey, magic|magia, game|juego, shuffle|barajar, heart|corazón
dice|dado: roll|rollo, six|seis, game|juego, luck|suerte, casino|casino, cube|cubo
chess|ajedrez: king|rey, queen|reina, knight|caballero, pawn|peón, board|tablero, checkmate|jaque mate, black|negro, white|blanco, smart|inteligente
video game|videojuego: controller|control, mario|mario, play|jugar, console|consola, level|nivel, nintendo|nintendo, minecraft|minecraft, fortnite|fortnite
gift|regalo: birthday|cumpleaños, christmas|navidad, wrap|envolver, bow|arco, surprise|sorpresa, box|caja
money|dinero: bank|banco, rich|rico, dollar|dólar, coin|moneda, wallet|cartera, gold|oro, pie|pay, green|verde, cash|efectivo
coin|moneda: money|dinero, flip|voltear, gold|oro, round|redondo, piggy bank|alcancía, mario|mario, luck|suerte, fountain|fuente
wallet|cartera: money|dinero, pocket|bolsillo, card|carta, leather|cuero, lost|perdido
bank|banco: money|dinero, rob|robar, safe|seguro, loan|préstamo, river|río, piggy bank|alcancía
treasure|tesoro: pirate|pirata, gold|oro, map|mapa, chest|cofre, island|isla, hunt|cazar, bury|enterrar
gold|oro: treasure|tesoro, ring|anillo, rich|rico, medal|medalla, yellow|amarillo, pirate|pirata, mine|mina, shiny|brillante
silver|plata: medal|medalla, second|segundo, spoon|cuchara, ring|anillo, metal|metal, gray|gris, moon|luna
diamond|diamante: ring|anillo, shiny|brillante, hard|duro, rich|rico, jewel|joya, minecraft|minecraft, wedding|boda, baseball|béisbol
ring|anillo: wedding|boda, finger|dedo, gold|oro, diamond|diamante, bell|campana, the lord of the rings|el señor de los anillos, phone|teléfono, boxing|boxeo
necklace|collar: pearl|perla, neck|cuello, gold|oro, jewel|joya, chain|cadena, diamond|diamante
jewel|joya: ring|anillo, necklace|collar, pearl|perla, gold|oro, diamond|diamante, earring|arete, bracelet|pulsera, shiny|brillante
crown|corona: king|rey, queen|reina, gold|oro, princess|princesa, royal|real, head|cabeza, jewel|joya
bell|campana: ring|anillo, church|iglesia, school|escuela, christmas|navidad, door|puerta, cow|vaca
clothes|ropa: shirt|camisa, pants|pantalón, dress|vestido, shoe|zapato, hat|sombrero, jacket|chaqueta, sock|calcetín, closet|clóset, wear|vestir, fashion|moda, laundry|ropa sucia, store|tienda
shirt|camisa: button|botón, necklace|collar, sleeve|manga, wear|vestir, tie|corbata, pocket|bolsillo
pants|pantalón: legs|piernas, jeans|jeans, belt|cinturón, pocket|bolsillo, zipper|cierre, short|corto
jeans|jeans: blue|azul, denim|mezclilla, pants|pantalón, pocket|bolsillo, cowboy|vaquero
dress|vestido: wedding|boda, princess|princesa, girl|niña pequeña, fancy|elegantísimo, skirt|falda
skirt|falda: dress|vestido, girl|niña pequeña, school|escuela, short|corto, ballet|ballet
shoe|zapato: foot|pie, lace|agujeta, walk|pasear, sock|calcetín, run|correr, heel|tacón, sneaker|tenis de correr, cinderella|cenicienta, tie|corbata
sock|calcetín: foot|pie, shoe|zapato, pair|par, smell|oler, lost|perdido, warm|cálido
boots|botas: rain|lluvia, cowboy|vaquero, snow|nieve, hike|caminata, leather|cuero
hat|sombrero: head|cabeza, cap|gorra, wizard|mago, magic|magia, cowboy|vaquero, sun|sol, rabbit|conejo, top|cima
cap|gorra: baseball|béisbol, hat|sombrero, head|cabeza, bottle|botella, graduation|graduación
jacket|chaqueta: winter|invierno, cold|frío, warm|cálido, zipper|cierre, leather|cuero, rain|lluvia
coat|abrigo: winter|invierno, warm|cálido, button|botón, long|largo, fur|pelaje
scarf|bufanda: winter|invierno, neck|cuello, warm|cálido, knit|tejer, cold|frío
gloves|guantes: hand|mano, winter|invierno, cold|frío, boxing|boxeo, finger|dedo, warm|cálido
glasses|lentes: see|ver, eyes|ojos, read|leer, sun|sol, smart|inteligente, harry potter|harry potter, nerd|nerd, lens|lente
sunglasses|lentes de sol: sun|sol, summer|verano, cool|genial, beach|playa, eyes|ojos, dark|oscuro
tie|corbata: neck|cuello, suit|traje, knot|nudo, work|trabajo, dad|papá, shoe|zapato
suit|traje: tie|corbata, work|trabajo, business|negocios, wedding|boda, fancy|elegantísimo, swim|nadar
belt|cinturón: pants|pantalón, waist|cintura, buckle|hebilla, karate|karate, seat|asiento, black|negro
pocket|bolsillo: pants|pantalón, money|dinero, phone|teléfono, key|llave, hole|hoyo, wallet|cartera
button|botón: shirt|camisa, press|presionar, push|empujar, belly|panza, elevator|elevador, remote|control remoto
zipper|cierre: jacket|chaqueta, pants|pantalón, bag|bolsa, up|up
pajamas|pijama: sleep|dormir, bed|cama, night|noche, cozy|acogedor, party|fiesta
swimsuit|traje de baño: pool|piscina, beach|playa, summer|verano, swim|nadar, bikini|bikini
costume|disfraz: halloween|halloween, party|fiesta, mask|máscara, superhero|superhéroe, play|jugar
mask|máscara: halloween|halloween, face|cara, hide|esconder, superhero|superhéroe, batman|batman, doctor|doctor
uniform|uniforme: school|escuela, police|policía, soldier|soldado, work|trabajo, team|equipo
fashion|moda: model|modelo, clothes|ropa, style|estilo, paris|parís, runway|pasarela
makeup|maquillaje: lipstick|labial, face|cara, mirror|espejo, beauty|belleza, clown|payaso
perfume|perfume: smell|oler, flower|flor, bottle|botella, paris|parís, spray|rociar
earring|arete: ears|orejas, pearl|perla, jewel|joya, gold|oro, pirate|pirata, diamond|diamante
bracelet|pulsera: wrist|muñeca de la mano, charm|amuleto, jewel|joya, friend|amigo, gold|oro
purse|bolso de mano: bag|bolsa, money|dinero, woman|mujer, wallet|cartera, lipstick|labial
sweater|suéter: wool|lana, warm|cálido, winter|invierno, knit|tejer, ugly|feo, christmas|navidad
nature|naturaleza: tree|árbol, forest|bosque, animal|animal, mountain|montaña, river|río, flower|flor, green|verde, hike|caminata, wild|salvaje
tree|árbol: leaf|hoja, wood|madera, branch|rama, forest|bosque, apple|manzana, climb|escalar, root|raíz, green|verde, christmas|navidad, bird|pájaro, shade|sombra de árbol
leaf|hoja: tree|árbol, green|verde, fall|otoño, plant|planta, maple|arce, canada|canadá, wind|viento
wood|madera: tree|árbol, fire|fuego, table|mesa, carpenter|carpintero, forest|bosque, log|tronco, pencil|lápiz
forest|bosque: tree|árbol, wolf|lobo, bear|oso, deer|ciervo, camp|campamento, dark|oscuro, green|verde, mushroom|hongo
flower|flor: rose|rosa, bee|abeja, garden|jardín, smell|oler, petal|pétalo, spring|primavera, pretty|bonito, vase|florero, bouquet|ramo, sunflower|girasol
rose|rosa: red|rojo, love|amor, thorn|espina, valentine|san valentín, flower|flor, beauty and the beast|la bella y la bestia, pink|rosa
tulip|tulipán: holland|holanda, spring|primavera, flower|flor, colorful|colorido
daisy|margarita: white|blanco, flower|flor, chain|cadena, petal|pétalo
cactus|cactus: desert|desierto, spike|pincho, green|verde, water|agua, mexico|méxico
grass|césped: green|verde, lawn|césped, cow|vaca, mow|podar, field|cancha, park|parque, soccer|fútbol
plant|planta: green|verde, water|agua, grow|crecer, pot|olla, leaf|hoja, seed|semilla, sun|sol, garden|jardín
seed|semilla: plant|planta, grow|crecer, flower|flor, watermelon|sandía, bird|pájaro, garden|jardín, sunflower|girasol
mountain|montaña: climb|escalar, snow|nieve, high|alto, peak|cumbre, hike|caminata, everest|everest, rock|roca, ski|esquí, goat|cabra, volcano|volcán
hill|colina: roll|rollo, grass|césped, climb|escalar, small|pequeño, ant|hormiga
river|río: water|agua, fish|pez, bridge|puente, flow|corriente, boat|barco, bank|banco, nile|nilo, amazon|amazonas, salmon|salmón
lake|lago: water|agua, fish|pez, boat|barco, swim|nadar, swan|cisne, cabin|cabaña
pond|estanque: frog|rana, duck|pato, lily pad|nenúfar, fish|pez, small|pequeño, water|agua
waterfall|cascada: water|agua, niagara|niágara, fall|otoño, rainbow|arcoíris, loud|ruidoso, cliff|acantilado
island|isla: palm tree|palmera, ocean|océano, beach|playa, treasure|tesoro, tropical|tropical, hawaii|hawái, desert|desierto, coconut|coco
desert|desierto: sand|arena, hot|calor, camel|camello, cactus|cactus, dry|seco, sun|sol, egypt|egipto, oasis|oasis
cave|cueva: bat|murciélago, dark|oscuro, bear|oso, rock|roca, batman|batman, echo|eco
rock|roca: stone|piedra, hard|duro, paper|papel, roll|rollo, music|música, mountain|montaña, climb|escalar, scissors|tijeras
stone|piedra: rock|roca, hard|duro, age|edad, statue|estatua, gem|gema, throw|lanzar
sand|arena: beach|playa, desert|desierto, castle|castillo, hourglass|reloj de arena, glass|cristal, grain|grano
mud|lodo: dirty|sucio, pig|cerdo, rain|lluvia, brown|café, boots|botas, wet|mojado
dirt|tierra: garden|jardín, dirty|sucio, worm|gusano, brown|café, ground|suelo, dig|cavar
earthquake|terremoto: shake|sacudir, ground|suelo, disaster|desastre, crack|grieta
weather|clima: rain|lluvia, sun|sol, cloud|nube, snow|nieve, wind|viento, storm|tormenta, forecast|pronóstico, hot|calor, cold|frío, umbrella|paraguas
rain|lluvia: umbrella|paraguas, wet|mojado, cloud|nube, storm|tormenta, puddle|charco, drop|gota, rainbow|arcoíris, boots|botas, gray|gris
snow|nieve: white|blanco, cold|frío, winter|invierno, snowman|muñeco, ski|esquí, flake|copo, ice|hielo, christmas|navidad, ball|pelota
cloud|nube: sky|cielo, rain|lluvia, white|blanco, fluffy|esponjoso, gray|gris, storm|tormenta, shape|forma, heaven|cielo
wind|viento: blow|soplar, kite|papalote, cold|frío, tornado|tornado, windmill|molino, leaf|hoja, fans|fans
storm|tormenta: thunder|trueno, lightning|rayo, rain|lluvia, wind|viento, dark|oscuro, cloud|nube, hurricane|huracán
thunder|trueno: lightning|rayo, storm|tormenta, loud|ruidoso, thor|thor, scary|miedo, boom|bum
lightning|rayo: thunder|trueno, storm|tormenta, flash|destello, fast|rápido, zeus|zeus, electric|eléctrico
tornado|tornado: wind|viento, spin|girar, wizard of oz|el mago de oz, storm|tormenta, destroy|destruir
hurricane|huracán: storm|tormenta, wind|viento, flood|inundación, eye|ojo, florida|florida
rainbow|arcoíris: color|color, rain|lluvia, sun|sol, gold|oro, unicorn|unicornio, seven|siete, sky|cielo
fog|niebla: gray|gris, london|londres, see|ver, cloud|nube, scary|miedo
sun|sol: hot|calor, yellow|amarillo, day|día, summer|verano, sky|cielo, star|estrella, light|luz, shine|brillar, burn|quemar
moon|luna: night|noche, cheese|queso, wolf|lobo, star|estrella, space|espacio, round|redondo, astronaut|astronauta, tide|marea, full|lleno
star|estrella: night|noche, sky|cielo, wish|deseo, shine|brillar, space|espacio, hollywood|hollywood, five|cinco, twinkle|titilar
sky|cielo: blue|azul, cloud|nube, bird|pájaro, plane|avión, sun|sol, star|estrella, high|alto
space|espacio: star|estrella, planet|planeta, rocket|cohete, astronaut|astronauta, alien|alien, moon|luna, nasa|nasa, galaxy|galaxia, black hole|agujero negro
planet|planeta: earth|tierra, mars|marte, space|espacio, saturn|saturno, round|redondo, sun|sol, jupiter|júpiter, orbit|órbita
earth|tierra: planet|planeta, world|mundo, globe|globo terráqueo, round|redondo, blue|azul, home|casa, dirt|tierra, ground|suelo
mars|marte: red|rojo, planet|planeta, alien|alien, rover|rover, space|espacio
rocket|cohete: space|espacio, nasa|nasa, launch|despegue, fast|rápido, moon|luna, astronaut|astronauta, fire|fuego
astronaut|astronauta: space|espacio, moon|luna, rocket|cohete, helmet|casco, nasa|nasa, float|flotar, suit|traje
alien|alien: space|espacio, ufo|ovni, green|verde, mars|marte, et|et
ufo|ovni: alien|alien, space|espacio, fly|mosca, saucer|platillo, light|luz
world|mundo: earth|tierra, map|mapa, globe|globo terráqueo, travel|viajar, country|país, cup|taza, peace|paz
day|día: sun|sol, night|noche, light|luz, morning|mañana, week|semana, today|hoy
night|noche: dark|oscuro, moon|luna, star|estrella, sleep|dormir, owl|búho, day|día, black|negro, dream|sueño
morning|mañana: sun|sol, coffee|café, breakfast|desayuno, wake up|despertar, alarm|alarma, rooster|gallo, early|temprano
sunset|atardecer: orange|naranja, beach|playa, evening|tarde, sun|sol, romantic|romántico, sky|cielo, beautiful|hermoso
shadow|sombra: dark|oscuro, light|luz, sun|sol, follow|seguir, peter pan|peter pan, black|negro
dark|oscuro: night|noche, light|luz, scared|miedo, black|negro, cave|cueva, batman|batman
spring|primavera: flower|flor, rain|lluvia, green|verde, bloom|florecer, easter|pascua, bird|pájaro, warm|cálido
fall|otoño: leaf|hoja, orange|naranja, pumpkin|calabaza, halloween|halloween, school|escuela, cool|genial, thanksgiving|día de acción de gracias
smoke|humo: fire|fuego, gray|gris, chimney|chimenea, alarm|alarma, barbecue|parrillada
air|aire: breathe|respirar, wind|viento, sky|cielo, oxygen|oxígeno, balloon|globo, plane|avión
city|ciudad: building|edificio, car|carro, people|gente, traffic|tráfico, busy|ocupado, new york|nueva york, light|luz, taxi|taxi, street|calle
town|pueblo: small|pequeño, village|aldea, city|ciudad, mayor|alcalde, square|cuadrado
building|edificio: tall|alto, city|ciudad, office|oficina, window|ventana, elevator|elevador, skyscraper|rascacielos
school|escuela: teacher|maestro, student|estudiante, class|clase, bus|autobús, homework|tarea, desk|pupitre, pencil|lápiz, learn|aprender, recess|recreo, book|libro, test|examen
museum|museo: art|arte, dinosaur|dinosaurio, history|historia, old|viejo, statue|estatua, painting|pintura, quiet|silencio
park|parque: tree|árbol, bench|banca, playground|parque de juegos, picnic|picnic, dog|perro, grass|césped, swing|columpio, duck|pato
playground|parque de juegos: swing|columpio, slide|resbaladilla, kid|niño, park|parque, recess|recreo, sandbox|arenero
store|tienda: buy|comprar, money|dinero, mall|centro comercial, clothes|ropa, cart|carrito, sale|oferta, cashier|cajero
mall|centro comercial: shop|tienda, store|tienda, clothes|ropa, escalator|escalera eléctrica
supermarket|supermercado: food|comida, cart|carrito, shop|tienda, aisle|pasillo, cashier|cajero, milk|leche, bag|bolsa
church|iglesia: pray|rezar, sunday|domingo, bell|campana, wedding|boda, cross|cruz, priest|sacerdote, god|dios
castle|castillo: king|rey, queen|reina, princess|princesa, knight|caballero, tower|torre, dragon|dragón, sand|arena, moat|foso, disney|disney
tower|torre: tall|alto, castle|castillo, eiffel tower|torre eiffel, rapunzel|rapunzel, pisa|pisa, clock|reloj, bell|campana
bridge|puente: river|río, cross|cruz, golden gate|golden gate, london|londres, troll|trol, water|agua
barn|establo: farm|granja, red|rojo, cow|vaca, hay|heno, owl|búho, horse|caballo
jail|cárcel: bar|barra, police|policía, criminal|criminal, cell|celda, escape|escapar, orange|naranja, monopoly|monopoly
hotel|hotel: bed|cama, vacation|vacaciones, room|cuarto, key|llave, pool|piscina, lobby|recepción, travel|viajar
airport|aeropuerto: plane|avión, travel|viajar, luggage|equipaje, pilot|piloto, passport|pasaporte, security|seguridad, fly|mosca
pool|piscina: swim|nadar, water|agua, summer|verano, dive|clavado, float|flotar, lifeguard|salvavidas, splash|salpicar
cinema|cine: popcorn|palomitas, movie|película, screen|pantalla, dark|oscuro, ticket|boleto, seat|asiento
theater|teatro: play|jugar, stage|escenario, actor|actor, curtain|cortina, drama|drama, mask|máscara, opera|ópera
circus|circo: clown|payaso, tent|tienda de campaña, elephant|elefante, acrobat|acróbata, lion|león, juggle|malabares, ring|anillo, popcorn|palomitas
gym|gimnasio: muscle|músculo, workout|ejercicio, weights|pesas, sweat|sudor, run|correr, strong|fuerte
office|oficina: work|trabajo, desk|pupitre, boss|jefe, computer|computadora, meeting|reunión, coffee|café, paper|papel
factory|fábrica: work|trabajo, machine|máquina, smoke|humo, build|construir, chocolate|chocolate, robot|robot
country|país: flag|bandera, world|mundo, map|mapa, city|ciudad, travel|viajar, border|frontera
flag|bandera: country|país, pole|poste, wave|ola, star|estrella, stripes|rayas, pirate|pirata, color|color
map|mapa: treasure|tesoro, world|mundo, travel|viajar, direction|dirección, compass|brújula, google|google, lost|perdido
italy|italia: pizza|pizza, pasta|pasta, rome|roma, boots|botas, venice|venecia, mario|mario
france|francia: paris|parís, eiffel tower|torre eiffel, baguette|baguette, croissant|cruasán, wine|vino, cheese|queso, fashion|moda
paris|parís: france|francia, eiffel tower|torre eiffel, love|amor, croissant|cruasán, fashion|moda, baguette|baguette
spain|españa: bull|toro, flamenco|flamenco, paella|paella, madrid|madrid, nap|siesta, soccer|fútbol
mexico|méxico: taco|taco, sombrero|sombrero, cactus|cactus, spicy|picante, burrito|burrito, mariachi|mariachi
china|china: panda|panda, great wall|gran muralla, rice|arroz, dragon|dragón, chopsticks|palillos, red|rojo, tea|té
japan|japón: sushi|sushi, anime|anime, tokyo|tokio, samurai|samurái, ninja|ninja, cherry blossom|flor de cerezo, pokemon|pokémon, sumo|sumo
india|india: curry|curry, elephant|elefante, taj mahal|taj mahal, spicy|picante, tiger|tigre, cow|vaca
egypt|egipto: pyramid|pirámide, mummy|momia, pharaoh|faraón, desert|desierto, camel|camello, nile|nilo, sphinx|esfinge, cleopatra|cleopatra
england|inglaterra: queen|reina, tea|té, london|londres, rain|lluvia, big ben|big ben, soccer|fútbol, harry potter|harry potter
london|londres: england|inglaterra, big ben|big ben, queen|reina, rain|lluvia, bridge|puente, bus|autobús, tea|té
america|américa: flag|bandera, eagle|águila, burger|hamburguesa, freedom|libertad, new york|nueva york, hollywood|hollywood, president|presidente
new york|nueva york: statue of liberty|estatua de la libertad, taxi|taxi, city|ciudad, broadway|broadway, pizza|pizza, skyscraper|rascacielos
hollywood|hollywood: movie|película, star|estrella, actor|actor, sign|letrero, california|california, famous|famoso
australia|australia: kangaroo|canguro, koala|koala, sydney|sídney, boomerang|búmeran, outback|outback
canada|canadá: maple|arce, cold|frío, hockey|hockey, moose|alce, syrup|jarabe, beaver|castor
brazil|brasil: soccer|fútbol, carnival|carnaval, amazon|amazonas, river|río, samba|samba, coffee|café
germany|alemania: beer|cerveza, sausage|salchicha, berlin|berlín, car|carro, pretzel|pretzel
russia|rusia: cold|frío, bear|oso, moscow|moscú, doll|muñeca, snow|nieve, big|grande
greece|grecia: zeus|zeus, olympics|olimpiadas, athens|atenas, island|isla, yogurt|yogur, myth|mito
africa|áfrica: lion|león, safari|safari, elephant|elefante, desert|desierto, giraffe|jirafa, hot|calor, zebra|cebra
hawaii|hawái: beach|playa, volcano|volcán, surf|surfear, pineapple|piña, hula|hula, island|isla
antarctica|antártida: penguin|pingüino, ice|hielo, cold|frío, south pole|polo sur, snow|nieve
north pole|polo norte: santa|santa, cold|frío, polar bear|oso polar, snow|nieve, elf|elfo, ice|hielo
pyramid|pirámide: egypt|egipto, triangle|triángulo, mummy|momia, pharaoh|faraón, desert|desierto, sand|arena
statue of liberty|estatua de la libertad: new york|nueva york, america|américa, torch|antorcha, green|verde, freedom|libertad, france|francia
great wall|gran muralla: china|china, long|largo, wall|pared, stone|piedra
work|trabajo: boss|jefe, money|dinero, office|oficina, career|carrera profesional, busy|ocupado, tired|cansado, job|empleo
teacher|maestro: school|escuela, student|estudiante, class|clase, apple|manzana, homework|tarea, board|tablero, learn|aprender
student|estudiante: school|escuela, teacher|maestro, study|estudiar, homework|tarea, class|clase, backpack|mochila
police|policía: cop|policía, badge|placa, siren|sirena, donut|dona, jail|cárcel, law|ley, car|carro, thief|ladrón
thief|ladrón: steal|robar, police|policía, mask|máscara, bank|banco, jail|cárcel, night|noche
firefighter|bombero: fire|fuego, truck|camión, hose|manguera, hero|héroe, red|rojo, ladder|escalera, helmet|casco
nurse|enfermera: hospital|hospital, doctor|doctor, sick|enfermo, care|cuidar, needle|aguja
vet|veterinario: animal|animal, pet|mascota, doctor|doctor, dog|perro, cat|gato, sick|enfermo
pilot|piloto: plane|avión, fly|mosca, airport|aeropuerto, captain|capitán, sky|cielo, uniform|uniforme
captain|capitán: ship|barco, pilot|piloto, pirate|pirata, america|américa, hook|garfio, team|equipo
sailor|marinero: ship|barco, sea|mar, navy|marina, anchor|ancla, popeye|popeye
soldier|soldado: army|ejército, war|guerra, uniform|uniforme, brave|valiente, tank|tanque
farmer|granjero: farm|granja, tractor|tractor, cow|vaca, crops|cosecha, hat|sombrero, barn|establo
baker|panadero: bread|pan, bakery|panadería, cake|pastel, oven|horno, flour|harina
butcher|carnicero: meat|carne, knife|cuchillo, shop|tienda
waiter|mesero: restaurant|restaurante, tip|propina, menu|menú, food|comida, tray|bandeja
artist|artista: paint|pintura, draw|dibujar, brush|pincel, museum|museo, pablo picasso|pablo picasso, canvas|lienzo
painter|pintor: paint|pintura, brush|pincel, wall|pared, artist|artista, ladder|escalera
singer|cantante: song|canción, microphone|micrófono, music|música, stage|escenario, voice|voz, concert|concierto
actor|actor: movie|película, hollywood|hollywood, stage|escenario, oscar|óscar, famous|famoso, play|jugar
dancer|bailarín: ballet|ballet, music|música, stage|escenario, shoe|zapato, dance|bailar
musician|músico: music|música, guitar|guitarra, band|banda, concert|concierto, instrument|instrumento
author|autor: book|libro, pen|pluma, story|cuento, novel|novela, write|escribir
scientist|científico: lab|laboratorio, experiment|experimento, albert einstein|albert einstein, smart|inteligente, microscope|microscopio, coat|abrigo, chemistry|química
engineer|ingeniero: build|construir, bridge|puente, math|matemáticas, train|tren, robot|robot
magician|mago: rabbit|conejo, hat|sombrero, wand|varita, trick|truco, magic|magia, card|carta, abracadabra|abracadabra
clown|payaso: circus|circo, funny|gracioso, red nose|nariz roja, balloon|globo, scary|miedo, makeup|maquillaje
pirate|pirata: ship|barco, treasure|tesoro, parrot|loro, hook|garfio, eye patch|parche, sea|mar, skull|calavera, map|mapa, captain|capitán
ninja|ninja: black|negro, japan|japón, stealth|sigilo, star|estrella, turtle|tortuga, sword|espada, silent|silencioso
knight|caballero: armor|armadura, sword|espada, horse|caballo, castle|castillo, dragon|dragón, shield|escudo, king|rey, chess|ajedrez
detective|detective: clue|pista, sherlock|sherlock, mystery|misterio, magnifying glass|lupa, crime|crimen, spy|espía
spy|espía: secret|secreto, james bond|james bond, agent|agente, gadget|aparato, hide|esconder
lawyer|abogado: court|corte, judge|juez, law|ley, suit|traje, case|caso
judge|juez: court|corte, gavel|mazo, law|ley, wig|peluca, jury|jurado
president|presidente: white house|casa blanca, america|américa, election|elección, leader|líder, vote|votar
mailman|cartero: letter|carta, mail|correo, dog|perro, package|paquete, deliver|entregar
plumber|plomero: pipe|tubo, mario|mario, toilet|inodoro, water|agua, leak|fuga, fix|arreglar
mechanic|mecánico: car|carro, fix|arreglar, garage|garaje, tools|herramientas, oil|aceite, engine|motor de carro
carpenter|carpintero: wood|madera, hammer|martillo, build|construir, saw|serrucho, table|mesa
lifeguard|salvavidas: pool|piscina, beach|playa, whistle|silbato, save|salvar, swim|nadar, red|rojo
babysitter|niñera: kid|niño, baby|bebé, night|noche, money|dinero
boss|jefe: work|trabajo, office|oficina, tie|corbata, baby|bebé, final|final
hero|héroe: save|salvar, cape|capa, brave|valiente, superhero|superhéroe, villain|villano
villain|villano: evil|malvado, hero|héroe, bad|malo, joker|joker, laugh|reír
witch|bruja: broom|escoba, hat|sombrero, spell|hechizo, halloween|halloween, cauldron|caldero, green|verde, cat|gato, potion|poción
fairy|hada: wings|alas, tooth|diente, tale|relato, tinker bell|campanita, magic|magia, dust|polvo, wand|varita
unicorn|unicornio: horn|cuerno, rainbow|arcoíris, magic|magia, horse|caballo, white|blanco, sparkle|brillo
ghost|fantasma: boo|bu, white|blanco, halloween|halloween, haunted|embrujado, scary|miedo, sheets|sábanas, casper|gasparín
zombie|zombi: brain|cerebro, dead|muerto, walk|pasear, halloween|halloween, apocalypse|apocalipsis
monster|monstruo: scary|miedo, cookie|galleta, frankenstein|frankenstein, big|grande, halloween|halloween, closet|clóset
giant|gigante: big|grande, tall|alto, beanstalk|habichuelas mágicas, jack|jack, huge|enorme
robot|robot: metal|metal, machine|máquina, beep|bip, future|futuro, wall e|wall e, battery|batería
genie|genio: lamp|lámpara, wish|deseo, aladdin|aladino, three|tres, blue|azul, magic|magia
angel|ángel: wings|alas, heaven|cielo, halo|aureola, white|blanco, christmas|navidad, devil|diablo
elf|elfo: santa|santa, christmas|navidad, ears|orejas, small|pequeño, toy|juguete
sport|deporte: ball|pelota, team|equipo, game|juego, win|ganar, soccer|fútbol, basketball|baloncesto, run|correr, olympics|olimpiadas, coach|entrenador, score|marcador, stadium|estadio, tennis|tenis, baseball|béisbol, hockey|hockey
soccer|fútbol: ball|pelota, goal|gol, kick|patear, messi|messi, world cup|mundial, field|cancha, foot|pie, cristiano ronaldo|cristiano ronaldo, net|red
football|fútbol americano: touchdown|touchdown, helmet|casco, america|américa, super bowl|super bowl, quarterback|mariscal de campo, tackle|tacleada
basketball|baloncesto: hoop|aro, dunk|remojar, bounce|rebotar, nba|nba, court|corte, orange|naranja, jordan|jordan, tall|alto
baseball|béisbol: bat|murciélago, glove|guante, home run|jonrón, pitcher|lanzador, diamond|diamante, cap|gorra, strike|strike
tennis|tenis: racket|raqueta, ball|pelota, net|red, court|corte, serve|saque, wimbledon|wimbledon
golf|golf: club|club, hole|hoyo, green|verde, ball|pelota, cart|carrito
hockey|hockey: ice|hielo, puck|disco de hockey, stick|palo, canada|canadá, skate|patinar, goal|gol
volleyball|voleibol: net|red, beach|playa, spike|pincho, ball|pelota, serve|saque
swim|nadar: pool|piscina, water|agua, ocean|océano, dive|clavado, fish|pez, goggles|gafas
run|correr: fast|rápido, race|carrera, legs|piernas, shoe|zapato, marathon|maratón, track|pista
boxing|boxeo: gloves|guantes, ring|anillo, punch|puñetazo, rocky balboa|rocky balboa, fight|pelear
karate|karate: belt|cinturón, kick|patear, black|negro, japan|japón, chop|golpe de karate, kid|niño
skate|patinar: ice|hielo, board|tablero, rink|pista de hielo, roller|patines, park|parque
surf|surfear: wave|ola, board|tablero, beach|playa, hawaii|hawái, ocean|océano, internet|internet
bowling|boliche: pin|bolo, ball|pelota, strike|strike, alley|callejón, lane|carril, shoe|zapato
fishing|pesca: rod|caña de pescar, fish|pez, hook|garfio, bait|carnada, boat|barco, lake|lago, worm|gusano
hunt|cazar: deer|ciervo, forest|bosque, treasure|tesoro, duck|pato
race|carrera: fast|rápido, car|carro, run|correr, win|ganar, finish|meta, track|pista, horse|caballo
olympics|olimpiadas: gold|oro, medal|medalla, rings|anillos, torch|antorcha, sport|deporte, greece|grecia
medal|medalla: gold|oro, olympics|olimpiadas, win|ganar, silver|plata, bronze|bronce, hero|héroe
trophy|trofeo: win|ganar, gold|oro, cup|taza, champion|campeón, first|primero
team|equipo: sport|deporte, players|jugadores, together|juntos, coach|entrenador, win|ganar, work|trabajo
win|ganar: trophy|trofeo, first|primero, champion|campeón, game|juego, lose|perder, medal|medalla
dance|bailar: music|música, party|fiesta, ballet|ballet, move|mudanza, shoe|zapato, floor|piso
ballet|ballet: dance|bailar, tutu|tutú, swan|cisne, shoe|zapato, toe|dedo del pie, pink|rosa
music|música: song|canción, band|banda, guitar|guitarra, piano|piano, dance|bailar, sing|cantar, note|nota, radio|radio, concert|concierto, headphones|audífonos
song|canción: sing|cantar, music|música, radio|radio, lyrics|letra de canción, bird|pájaro, dance|bailar
sing|cantar: song|canción, voice|voz, microphone|micrófono, karaoke|karaoke, shower|regadera, choir|coro, bird|pájaro
guitar|guitarra: string|hilo, rock|roca, band|banda, music|música, electric|eléctrico, pick|púa, spain|españa
piano|piano: key|llave, black|negro, white|blanco, music|música, classical|clásica, keyboard|teclado
drum|tambor: beat|latido, band|banda, stick|palo, loud|ruidoso, rhythm|ritmo, bang|pum
violin|violín: string|hilo, bow|arco, classical|clásica, orchestra|orquesta, sad|triste
trumpet|trompeta: brass|metales, jazz|jazz, loud|ruidoso, band|banda, blow|soplar
flute|flauta: blow|soplar, wind|viento, music|música, magic|magia
instrument|instrumento: guitar|guitarra, piano|piano, drum|tambor, violin|violín, trumpet|trompeta, flute|flauta, music|música, band|banda, orchestra|orquesta
concert|concierto: music|música, band|banda, stage|escenario, crowd|multitud, ticket|boleto, loud|ruidoso, singer|cantante
microphone|micrófono: sing|cantar, voice|voz, karaoke|karaoke, stage|escenario, loud|ruidoso
headphones|audífonos: music|música, ears|orejas, listen|escuchar, loud|ruidoso
art|arte: paint|pintura, museum|museo, draw|dibujar, artist|artista, color|color, picture|dibujo, gallery|galería, statue|estatua
draw|dibujar: pencil|lápiz, paper|papel, art|arte, picture|dibujo, crayon|crayón, sketch|boceto
crayon|crayón: color|color, draw|dibujar, kid|niño, wax|cera, box|caja
hike|caminata: mountain|montaña, boots|botas, trail|sendero, backpack|mochila, nature|naturaleza, walk|pasear
travel|viajar: plane|avión, vacation|vacaciones, suitcase|maleta, passport|pasaporte, world|mundo, hotel|hotel, map|mapa, trip|viaje
vacation|vacaciones: beach|playa, travel|viajar, hotel|hotel, summer|verano, relax|relajarse, plane|avión, suitcase|maleta, trip|viaje
suitcase|maleta: travel|viajar, pack|paquete, clothes|ropa, airport|aeropuerto, vacation|vacaciones, wheel|rueda
passport|pasaporte: travel|viajar, airport|aeropuerto, country|país, photo|foto, stamp|sello
ticket|boleto: movie|película, concert|concierto, plane|avión, train|tren, parking|estacionamiento, lottery|lotería
magic|magia: wand|varita, trick|truco, wizard|mago, rabbit|conejo, hat|sombrero, spell|hechizo, card|carta, abracadabra|abracadabra
movie|película: popcorn|palomitas, cinema|cine, actor|actor, hollywood|hollywood, screen|pantalla, ticket|boleto, star|estrella
cartoon|caricatura: tv|televisión, kid|niño, saturday|sábado, animation|animación, funny|gracioso, disney|disney
story|cuento: book|libro, tell|contar un cuento, bedtime|hora de dormir, fairy tale|cuento de hadas, toy|juguete
fairy tale|cuento de hadas: princess|princesa, castle|castillo, dragon|dragón, happy ending|final feliz, story|cuento, once upon a time|había una vez
vehicle|vehículo: car|carro, bus|autobús, truck|camión, train|tren, plane|avión, bike|bicicleta, boat|barco, motorcycle|moto, wheel|rueda, drive|manejar
car|carro: drive|manejar, road|carretera, wheel|rueda, fast|rápido, engine|motor de carro, gas|gasolina, garage|garaje, key|llave, traffic|tráfico, race|carrera
bus|autobús: school|escuela, yellow|amarillo, stop|alto, driver|conductor, wheel|rueda, city|ciudad, ride|viaje
truck|camión: big|grande, fire|fuego, monster|monstruo, pickup|camioneta, deliver|entregar, wheel|rueda, ice cream|helado
train|tren: track|pista, station|estación de tren, thomas|thomas, rail|riel, steam|vapor, driver|conductor
plane|avión: fly|mosca, sky|cielo, pilot|piloto, airport|aeropuerto, wings|alas, paper|papel, travel|viajar, jet|jet
helicopter|helicóptero: fly|mosca, spin|girar, blade|filo, rescue|rescate, sky|cielo, loud|ruidoso
boat|barco: water|agua, sail|vela, row|remar, fish|pez, lake|lago, ocean|océano, captain|capitán, float|flotar
ship|barco: pirate|pirata, titanic|titanic, ocean|océano, sail|vela, captain|capitán, cruise|crucero, anchor|ancla, big|grande
submarine|submarino: underwater|bajo el agua, yellow|amarillo, ocean|océano, deep|profundo, periscope|periscopio
bike|bicicleta: pedal|pedal, wheel|rueda, ride|viaje, helmet|casco, two|dos, chain|cadena, bell|campana
motorcycle|moto: fast|rápido, helmet|casco, leather|cuero, loud|ruidoso, biker|motociclista
scooter|patín del diablo: kid|niño, ride|viaje, electric|eléctrico, wheel|rueda
skateboard|patineta: trick|truco, wheel|rueda, park|parque, ride|viaje
taxi|taxi: yellow|amarillo, new york|nueva york, cab|cabina, city|ciudad, driver|conductor, uber|uber
ambulance|ambulancia: hospital|hospital, siren|sirena, emergency|emergencia, doctor|doctor, fast|rápido, red cross|cruz roja
tractor|tractor: farm|granja, farmer|granjero, big|grande, field|cancha, wheel|rueda
wheel|rueda: car|carro, round|redondo, bike|bicicleta, spin|girar, tire|llanta, hamster|hámster, steering|volante de carro
tire|llanta: car|carro, wheel|rueda, rubber|hule, flat|plano, swing|columpio
engine|motor de carro: car|carro, motor|motor, train|tren, fire|fuego, loud|ruidoso, power|poder
gas|gasolina: car|carro, station|estación de tren, fuel|combustible, stove|estufa, smell|oler
road|carretera: car|carro, drive|manejar, trip|viaje, cross|cruz, sign|letrero, long|largo
tunnel|túnel: dark|oscuro, train|tren, car|carro, underground|subterráneo, light|luz
anchor|ancla: ship|barco, boat|barco, heavy|pesado, sailor|marinero, tattoo|tatuaje
sail|vela: boat|barco, wind|viento, ship|barco, ocean|océano, white|blanco
wings|alas: bird|pájaro, plane|avión, fly|mosca, angel|ángel, butterfly|mariposa, chicken|pollo, fairy|hada
math|matemáticas: number|número, plus|más, calculator|calculadora, school|escuela, hard|duro, count|contar
number|número: math|matemáticas, count|contar, one|uno, phone|teléfono, lucky|afortunado, seven|siete
science|ciencia: lab|laboratorio, experiment|experimento, chemistry|química, scientist|científico, school|escuela, atom|átomo
homework|tarea: school|escuela, dog|perro, teacher|maestro, pencil|lápiz, hard|duro, night|noche
test|examen: school|escuela, study|estudiar, grade|calificación, hard|duro, pass|pase, nervous|nervioso
letter|carta: mail|correo, alphabet|alfabeto, write|escribir, envelope|sobre, love|amor, santa|santa
alphabet|alfabeto: letters|letras, soup|sopa, learn|aprender, song|canción
word|palabra: letter|carta, book|libro, dictionary|diccionario, say|decir, game|juego
language|idioma: speak|platicar, english|inglés, spanish|español, word|palabra, learn|aprender, tongue|lengua
history|historia: old|viejo, past|pasado, museum|museo, book|libro, war|guerra, school|escuela
time|tiempo: clock|reloj, watch|reloj, hour|hora, late|tarde, fast|rápido, machine|máquina, travel|viajar
week|semana: seven|siete, day|día, monday|lunes, weekend|fin de semana
weekend|fin de semana: saturday|sábado, sunday|domingo, relax|relajarse, party|fiesta, sleep|dormir
monday|lunes: work|trabajo, week|semana, tired|cansado, garfield|garfield
friday|viernes: weekend|fin de semana, party|fiesta, night|noche, black|negro
holiday|día festivo: christmas|navidad, halloween|halloween, easter|pascua, vacation|vacaciones, gift|regalo, family|familia
christmas|navidad: santa|santa, tree|árbol, gift|regalo, snow|nieve, december|diciembre, reindeer|reno, elf|elfo, star|estrella, stocking|calcetín, light|luz
halloween|halloween: pumpkin|calabaza, candy|dulce, costume|disfraz, ghost|fantasma, witch|bruja, scary|miedo, october|octubre, trick or treat|dulce o truco, spider|araña
easter|pascua: rabbit|conejo, egg|huevo, basket|canasta, spring|primavera, chocolate|chocolate, hunt|cazar
thanksgiving|día de acción de gracias: turkey|pavo, family|familia, pie|pay, november|noviembre, pilgrim|peregrino, dinner|cena
valentine|san valentín: love|amor, heart|corazón, red|rojo, rose|rosa, chocolate|chocolate, cupid|cupido, february|febrero, card|carta
new year|año nuevo: fireworks|fuegos artificiales, midnight|medianoche, january|enero, party|fiesta, countdown|cuenta regresiva, resolution|propósito
santa|santa: christmas|navidad, red|rojo, beard|barba, gift|regalo, reindeer|reno, north pole|polo norte, chimney|chimenea, sleigh|trineo, elf|elfo
reindeer|reno: santa|santa, rudolph|rodolfo, sleigh|trineo, christmas|navidad, antlers|cuernos de venado, red nose|nariz roja
cupid|cupido: love|amor, arrow|flecha, valentine|san valentín, heart|corazón, wings|alas, baby|bebé
color|color: red|rojo, blue|azul, green|verde, yellow|amarillo, rainbow|arcoíris, paint|pintura, crayon|crayón, orange|naranja, purple|morado, pink|rosa, black|negro, white|blanco
shape|forma: circle|círculo, square|cuadrado, triangle|triángulo, star|estrella, heart|corazón, round|redondo
circle|círculo: round|redondo, ring|anillo, ball|pelota, shape|forma, wheel|rueda, pizza|pizza
square|cuadrado: box|caja, four|cuatro, shape|forma, block|bloque, minecraft|minecraft, window|ventana
triangle|triángulo: pyramid|pirámide, three|tres, shape|forma, mountain|montaña
metal|metal: iron|hierro, steel|acero, robot|robot, gold|oro, silver|plata, hard|duro, magnet|imán
glass|cristal: window|ventana, drink|beber, break|romper, mirror|espejo, water|agua, clear|transparente, sand|arena
plastic|plástico: bottle|botella, bag|bolsa, toy|juguete, recycle|reciclar, lego|lego
electric|eléctrico: light|luz, power|poder, shock|descarga, lightning|rayo, battery|batería, plug|enchufe, pikachu|pikachu
battery|batería: power|poder, phone|teléfono, charge|embestir, dead|muerto, energy|energía, robot|robot
machine|máquina: robot|robot, factory|fábrica, time|tiempo, washing|lavado, engine|motor de carro
magnet|imán: metal|metal, fridge|refrigerador, attract|atraer, pull|jalar, pole|poste
war|guerra: soldier|soldado, army|ejército, fight|pelear, peace|paz, tank|tanque, battle|batalla, star wars|star wars
peace|paz: war|guerra, dove|paloma blanca, sign|letrero, quiet|silencio, hippie|hippie, love|amor, world|mundo
fight|pelear: punch|puñetazo, war|guerra, boxing|boxeo, angry|enojado, sword|espada, pillow|almohada
sword|espada: knight|caballero, sharp|afilado, fight|pelear, pirate|pirata, stone|piedra, ninja|ninja
shield|escudo: knight|caballero, captain america|capitán américa, protect|proteger, sword|espada
bow|arco: arrow|flecha, robin hood|robin hood, archer|arquero, cupid|cupido, hunt|cazar, gift|regalo, violin|violín
arrow|flecha: bow|arco, point|señalar, cupid|cupido, target|blanco de tiro, robin hood|robin hood, direction|dirección
target|blanco de tiro: arrow|flecha, bullseye|diana, aim|apuntar, dart|dardo
trap|trampa: mouse|ratón, catch|atrapar, cheese|queso, bear|oso, trick|truco
secret|secreto: whisper|susurro, spy|espía, hide|esconder, diary|diario, password|contraseña, tell|contar un cuento
mystery|misterio: detective|detective, clue|pista, scooby doo|scooby doo, secret|secreto, solve|resolver
lucky|afortunado: clover|trébol, four|cuatro, charm|amuleto, horseshoe|herradura, seven|siete, penny|centavo
wish|deseo: star|estrella, genie|genio, birthday|cumpleaños, well|pozo, three|tres, dream|sueño
dead|muerto: skull|calavera, grave|tumba, ghost|fantasma, zombie|zombi, funeral|funeral, black|negro
skull|calavera: bone|hueso, pirate|pirata, dead|muerto, halloween|halloween, head|cabeza, poison|veneno
grave|tumba: dead|muerto, cemetery|cementerio, stone|piedra, ghost|fantasma, flower|flor, zombie|zombi
god|dios: heaven|cielo, church|iglesia, pray|rezar, zeus|zeus, thor|thor, bible|biblia
heaven|cielo: angel|ángel, god|dios, cloud|nube, hell|infierno, sky|cielo, peace|paz
help|ayuda: hero|héroe, save|salvar, emergency|emergencia, friend|amigo
danger|peligro: warning|advertencia, red|rojo, sign|letrero, shark|tiburón, fire|fuego, risk|riesgo
poison|veneno: snake|serpiente, apple|manzana, skull|calavera, snow white|blancanieves, witch|bruja, green|verde
fast|rápido: cheetah|guepardo, car|carro, run|correr, sonic|sonic, lightning|rayo, flash|destello, rabbit|conejo, food|comida
slow|lento: turtle|tortuga, snail|caracol, sloth|perezoso, traffic|tráfico, old|viejo
tall|alto: giraffe|jirafa, tree|árbol, building|edificio, basketball|baloncesto, giant|gigante
long|largo: giraffe|jirafa, snake|serpiente, hair|pelo, road|carretera, neck|cuello
high|alto: mountain|montaña, sky|cielo, jump|saltar, bird|pájaro, plane|avión
deep|profundo: ocean|océano, hole|hoyo, sea|mar, dive|clavado, voice|voz
loud|ruidoso: music|música, thunder|trueno, drum|tambor, concert|concierto, yell|gritar, alarm|alarma
quiet|silencio: library|biblioteca, mouse|ratón, whisper|susurro, night|noche
soft|suave: pillow|almohada, cloud|nube, fur|pelaje, teddy bear|osito de peluche, blanket|manta
hard|duro: rock|roca, diamond|diamante, metal|metal, test|examen, work|trabajo
sharp|afilado: knife|cuchillo, sword|espada, tooth|diente, needle|aguja, pencil|lápiz, shark|tiburón
sticky|pegajoso: honey|miel, glue|pegamento, gum|chicle, tape|cinta adhesiva, syrup|jarabe
shiny|brillante: gold|oro, diamond|diamante, star|estrella, pearl|perla, mirror|espejo, new|nuevo
clean|limpio: soap|jabón, wash|lavar, shower|regadera, white|blanco, fresh|fresco, broom|escoba
dirty|sucio: mud|lodo, pig|cerdo, laundry|ropa sucia, trash|basura, wash|lavar
smell|oler: nose|nariz, flower|flor, stink|apestar, perfume|perfume, skunk|zorrillo, foot|pie
cut|cortar: scissors|tijeras, knife|cuchillo, hair|pelo, paper|papel, blood|sangre
break|romper: glass|cristal, bone|hueso, heart|corazón, fix|arreglar, window|ventana, mirror|espejo
build|construir: lego|lego, house|casa, hammer|martillo, block|bloque, bridge|puente, tools|herramientas
fix|arreglar: tools|herramientas, broken|roto, mechanic|mecánico, plumber|plomero, hammer|martillo
open|abrir: door|puerta, key|llave, box|caja, book|libro, gift|regalo, window|ventana
jump|saltar: frog|rana, rope|cuerda, kangaroo|canguro, high|alto, trampoline|trampolín, rabbit|conejo, mario|mario
climb|escalar: mountain|montaña, tree|árbol, ladder|escalera, monkey|mono, rock|roca, stairs|escaleras
walk|pasear: dog|perro, legs|piernas, shoe|zapato, park|parque, talk|hablar, moon|luna
eat|comer: food|comida, mouth|boca, hungry|hambre, fork|tenedor, restaurant|restaurante, lunch|almuerzo
talk|hablar: mouth|boca, phone|teléfono, parrot|loro, speak|platicar, friend|amigo, walk|pasear
think|pensar: brain|cerebro, idea|idea, head|cabeza, smart|inteligente
play|jugar: game|juego, toy|juguete, kid|niño, music|música, theater|teatro, ball|pelota
lose|perder: win|ganar, game|juego, sad|triste, lost|perdido, weights|pesas
lost|perdido: map|mapa, found|encontrado, dog|perro, key|llave, island|isla, sock|calcetín
find|encontrar: lost|perdido, search|buscar, treasure|tesoro, nemo|nemo, hide|esconder
hide|esconder: seek|buscar, secret|secreto, find|encontrar, closet|clóset, ninja|ninja
search|buscar: find|encontrar, google|google, eyes|ojos, detective|detective, magnifying glass|lupa
expensive|caro: money|dinero, diamond|diamante, rich|rico, gold|oro, car|carro
free|gratis: bird|pájaro, gift|regalo, liberty|libertad de expresión, sample|muestra
new|nuevo: year|año, shiny|brillante, baby|bebé, old|viejo
first|primero: place|lugar, gold|oro, win|ganar, one|uno, medal|medalla
last|último: end|fin, final|final, place|lugar, late|tarde
end|fin: finish|meta, final|final, movie|película, story|cuento, last|último
start|inicio: first|primero, race|carrera, go|ir, engine|motor de carro, new|nuevo
job|empleo: teacher|maestro, doctor|doctor, dentist|dentista, nurse|enfermera, police|policía, firefighter|bombero, chef|chef, pilot|piloto, farmer|granjero, baker|panadero, waiter|mesero, artist|artista, singer|cantante, actor|actor, scientist|científico, engineer|ingeniero, lawyer|abogado, judge|juez, plumber|plomero, mechanic|mecánico, carpenter|carpintero, vet|veterinario, soldier|soldado, sailor|marinero, detective|detective, astronaut|astronauta, clown|payaso, magician|mago, lifeguard|salvavidas, mailman|cartero, butcher|carnicero, painter|pintor, musician|músico, dancer|bailarín, author|autor, president|presidente, boss|jefe, work|trabajo, money|dinero, office|oficina, uniform|uniforme
country|país: italy|italia, france|francia, spain|españa, mexico|méxico, china|china, japan|japón, india|india, egypt|egipto, england|inglaterra, america|américa, australia|australia, canada|canadá, brazil|brasil, germany|alemania, russia|rusia, greece|grecia, peru|perú, holland|holanda, belgium|bélgica
bird|pájaro: owl|búho, eagle|águila, parrot|loro, penguin|pingüino, flamingo|flamenco, peacock|pavo real, swan|cisne, pigeon|paloma, crow|cuervo, ostrich|avestruz, duck|pato, chicken|pollo, goose|ganso, turkey|pavo, rooster|gallo
fish|pez: shark|tiburón, salmon|salmón, goldfish|pez dorado, tuna|atún, eel|anguila, nemo|nemo
tuna|atún: fish|pez, can|lata, sandwich|sándwich, sushi|sushi, ocean|océano
eel|anguila: electric|eléctrico, long|largo, slippery|resbaloso, fish|pez
flower|flor: tulip|tulipán, daisy|margarita, lily|lirio, sunflower|girasol
furniture|muebles: chair|silla, table|mesa, couch|sofá, bed|cama, desk|pupitre, lamp|lámpara, shelf|estante, closet|clóset, wood|madera
dessert|postre: cake|pastel, pie|pay, cookie|galleta, donut|dona, cupcake|cupcake, brownie|brownie, pudding|pudín
month|mes: january|enero, february|febrero, november|noviembre, december|diciembre, october|octubre, calendar|calendario, year|año, birthday|cumpleaños
calendar|calendario: month|mes, day|día, year|año, date|cita, week|semana, wall|pared
dentist|dentista: teeth|dientes, drill|taladro, chair|silla, brush|pincel, braces|frenos, scary|miedo, tooth fairy|ratón pérez
luigi|luigi: mario|mario, green|verde, brother|hermano, nintendo|nintendo, mansion|mansión, plumber|plomero, video game|videojuego
nintendo|nintendo: mario|mario, luigi|luigi, zelda|zelda, pokemon|pokémon, switch|switch, video game|videojuego, console|consola
dracula|drácula: vampire|vampiro, blood|sangre, castle|castillo, cape|capa, count|contar, fangs|colmillos, bat|murciélago
fangs|colmillos: vampire|vampiro, snake|serpiente, teeth|dientes, wolf|lobo, sharp|afilado, bite|mordida
bite|mordida: teeth|dientes, vampire|vampiro, dog|perro, mosquito|mosquito, snake|serpiente, shark|tiburón, apple|manzana
tooth fairy|ratón pérez: teeth|dientes, pillow|almohada, money|dinero, coin|moneda, night|noche, fairy|hada
superhero|superhéroe: spider man|hombre araña, hulk|hulk, iron man|iron man, marvel|marvel, villain|villano, save|salvar, strong|fuerte
hulk|hulk: green|verde, angry|enojado, strong|fuerte, smash|aplastar, marvel|marvel, big|grande
city|ciudad: paris|parís, london|londres, new york|nueva york, tokyo|tokio, rome|roma
language|idioma: english|inglés, spanish|español
vehicle|vehículo: taxi|taxi, ambulance|ambulancia, helicopter|helicóptero, ship|barco, tractor|tractor, scooter|patín del diablo, submarine|submarino, rocket|cohete
clothes|ropa: skirt|falda, coat|abrigo, scarf|bufanda, gloves|guantes, boots|botas, sweater|suéter, jeans|jeans, suit|traje, pajamas|pijama, uniform|uniforme, costume|disfraz
room|cuarto: bedroom|recámara, bathroom|baño, kitchen|cocina, living room|sala, garage|garaje
tools|herramientas: ladder|escalera, rope|cuerda, scissors|tijeras, shovel|pala
shovel|pala: dig|cavar, sand|arena, snow|nieve, garden|jardín, hole|hoyo, dirt|tierra
weather|clima: fog|niebla, thunder|trueno, lightning|rayo, tornado|tornado, hurricane|huracán
shape|forma: diamond|diamante, cube|cubo, pyramid|pirámide
sweet|dulce: candy|dulce, sugar|azúcar, honey|miel, chocolate|chocolate, cake|pastel, cookie|galleta, dessert|postre, ice cream|helado
hot|calor: fire|fuego, sun|sol, summer|verano, desert|desierto, oven|horno, soup|sopa, coffee|café, spicy|picante, lava|lava
cold|frío: ice|hielo, snow|nieve, winter|invierno, fridge|refrigerador, penguin|pingüino, freeze|congelar, ice cream|helado, antarctica|antártida
big|grande: elephant|elefante, whale|ballena, giant|gigante, mountain|montaña, dinosaur|dinosaurio, hippo|hipopótamo
small|pequeño: mouse|ratón, ant|hormiga, baby|bebé, snail|caracol, ladybug|mariquita, seed|semilla
red|rojo: apple|manzana, fire|fuego, blood|sangre, heart|corazón, rose|rosa, strawberry|fresa, tomato|tomate, cherry|cereza, lobster|langosta, ladybug|mariquita
yellow|amarillo: banana|plátano, sun|sol, lemon|limón, duck|pato, bee|abeja, corn|maíz, taxi|taxi, cheese|queso, gold|oro
green|verde: frog|rana, grass|césped, leaf|hoja, tree|árbol, lettuce|lechuga, broccoli|brócoli, lime|lima, turtle|tortuga, crocodile|cocodrilo, cactus|cactus
blue|azul: sky|cielo, ocean|océano, water|agua, whale|ballena, jeans|jeans, blueberry|arándano, sad|triste
pink|rosa: flamingo|flamenco, pig|cerdo, peach|durazno, gum|chicle, flower|flor, princess|princesa, shrimp|camarón, salmon|salmón
orange|naranja: carrot|zanahoria, pumpkin|calabaza, fox|zorro, tiger|tigre, goldfish|pez dorado, basketball|baloncesto
white|blanco: snow|nieve, milk|leche, cloud|nube, polar bear|oso polar, swan|cisne, sheep|oveja, rice|arroz, ghost|fantasma, pearl|perla, teeth|dientes
black|negro: night|noche, bat|murciélago, crow|cuervo, coffee|café, panther|pantera, tire|llanta, ninja|ninja, spider|araña
brown|café: bear|oso, chocolate|chocolate, wood|madera, dirt|tierra, coffee|café, monkey|mono, horse|caballo
purple|morado: grape|uva, eggplant|berenjena, plum|ciruela, wizard|mago
gray|gris: elephant|elefante, mouse|ratón, cloud|nube, wolf|lobo, rhino|rinoceronte, fog|niebla, dolphin|delfín
panther|pantera: black|negro, cat|gato, jungle|selva, pink|rosa
paper|papel: wood|madera, book|libro, origami|origami
wood|madera: paper|papel, pinocchio|pinocho
poker|póker: card|carta, king|rey, queen|reina, ace|as, fries|papas fritas, casino|casino, bluff|farol
board|tablero: surf|surfear, skate|patinar, snowboard|snowboard, chess|ajedrez, game|juego, wood|madera, school|escuela
surf|surfear: water|agua
snowboard|snowboard: snow|nieve, board|tablero, mountain|montaña, winter|invierno, ski|esquí, jump|saltar
skate|patinar: shoe|zapato, wheel|rueda
mail|correo: letter|carta, stamp|sello, envelope|sobre, mailman|cartero, box|caja, package|paquete, post office|oficina de correos
stamp|sello: letter|carta, mail|correo, envelope|sobre, collect|coleccionar
post office|oficina de correos: mail|correo, letter|carta, stamp|sello, package|paquete, line|línea
piggy bank|alcancía: pig|cerdo, money|dinero, coin|moneda, save|salvar, pink|rosa, break|romper
little red riding hood|caperucita roja: wolf|lobo, grandma|abuela, red|rojo, hood|capucha, forest|bosque, basket|canasta
rapunzel|rapunzel: hair|pelo, long|largo, tower|torre, princess|princesa, braids|trenzas, tangled|enredados
cinderella|cenicienta: slipper|zapatilla, prince|príncipe, stepmother|madrastra, fairy|hada, mouse|ratón
sleeping beauty|la bella durmiente: sleep|dormir, princess|princesa, kiss|beso, needle|aguja, curse|maldición, prince|príncipe
three little pigs|los tres cerditos: pig|cerdo, wolf|lobo, house|casa, straw|popote, brick|ladrillo, blow|soplar
goldilocks|ricitos de oro: bear|oso, three|tres, porridge|avena, bed|cama, blonde|rubia, chair|silla
jack and the beanstalk|jack y las habichuelas: giant|gigante, bean|grano, cow|vaca, climb|escalar, golden egg|huevo de oro
hansel and gretel|hansel y gretel: candy|dulce, witch|bruja, house|casa, bread|pan, forest|bosque, oven|horno
aladdin|aladino: genie|genio, lamp|lámpara, carpet|alfombra, wish|deseo, jasmine|jazmín, monkey|mono, desert|desierto
peter pan|peter pan: fly|mosca, hook|garfio, neverland|nunca jamás, shadow|sombra, tinker bell|campanita, pirate|pirata, boy|niño
beauty and the beast|la bella y la bestia: rose|rosa, castle|castillo, beast|bestia, belle|bella, book|libro, candle|vela
alice in wonderland|alicia en el país de las maravillas: rabbit|conejo, hole|hoyo, tea|té, queen|reina, card|carta, cat|gato, clock|reloj, mad|enojado
wizard of oz|el mago de oz: tornado|tornado, witch|bruja, lion|león, scarecrow|espantapájaros, yellow|amarillo, road|carretera, shoe|zapato, dog|perro
little mermaid|la sirenita: mermaid|sirena, ocean|océano, prince|príncipe, voice|voz, crab|cangrejo, fish|pez, red|rojo, hair|pelo
robin hood|robin hood: arrow|flecha, bow|arco, forest|bosque, steal|robar, rich|rico, poor|pobre, green|verde, fox|zorro
king arthur|rey arturo: sword|espada, stone|piedra, knight|caballero, round table|mesa redonda, merlin|merlín, castle|castillo
tarzan|tarzán: jungle|selva, gorilla|gorila, vines|lianas, yell|gritar, swing|columpio, monkey|mono
winnie the pooh|winnie pooh: honey|miel, bear|oso, tigger|tigger, piglet|piglet, yellow|amarillo, red|rojo
bambi|bambi: deer|ciervo, forest|bosque, rabbit|conejo, skunk|zorrillo, disney|disney, mom|mamá
dumbo|dumbo: elephant|elefante, ears|orejas, fly|mosca, circus|circo, big|grande
pinocchio|pinocho: whale|ballena, cricket|grillo, real boy|niño de verdad
red nose|nariz roja: clown|payaso, rudolph|rodolfo, cold|frío
slipper|zapatilla: cinderella|cenicienta, glass|cristal, shoe|zapato, foot|pie, cozy|acogedor
hood|capucha: red|rojo, jacket|chaqueta, robin hood|robin hood, car|carro
basket|canasta: picnic|picnic, easter|pascua, egg|huevo, fruit|fruta, basketball|baloncesto, laundry|ropa sucia
straw|popote: drink|beber, hay|heno, pig|cerdo, hat|sombrero, juice|jugo
brick|ladrillo: wall|pared, house|casa, lego|lego, red|rojo, build|construir, pig|cerdo
wall|pared: brick|ladrillo, china|china, paint|pintura, picture|dibujo, door|puerta, climb|escalar
curse|maldición: witch|bruja, spell|hechizo, bad|malo, sleeping beauty|la bella durmiente
beast|bestia: beauty|belleza, monster|monstruo, castle|castillo, rose|rosa
mermaid|sirena: tail|cola, ocean|océano, hair|pelo, sing|cantar, fish|pez, shell|concha
scarecrow|espantapájaros: farm|granja, crow|cuervo, hay|heno, hat|sombrero, corn|maíz, wizard of oz|el mago de oz
carpet|alfombra: aladdin|aladino, fly|mosca, floor|piso, red|rojo, magic|magia, vacuum|aspiradora
straw hat|sombrero de paja: farmer|granjero, beach|playa, sun|sol
hair|pelo: rapunzel|rapunzel
nose|nariz: lie|mentira
lie|mentira: pinocchio|pinocho, nose|nariz, truth|verdad, bed|cama, secret|secreto
truth|verdad: lie|mentira, dare|reto, honest|honesto, tell|contar un cuento
`;

export const KINDS = `
animal|animal: dog|perro, cat|gato, bird|pájaro, fish|pez, horse|caballo, cow|vaca, lion|león, frog|rana, monkey|mono, tiger|tigre, elephant|elefante, bear|oso, rabbit|conejo, pig|cerdo, sheep|oveja, mouse|ratón, snake|serpiente, duck|pato, chicken|pollo, wolf|lobo, fox|zorro, deer|ciervo, giraffe|jirafa, zebra|cebra, turtle|tortuga, shark|tiburón, whale|ballena, dolphin|delfín, penguin|pingüino, owl|búho, eagle|águila, bee|abeja, butterfly|mariposa, spider|araña, ant|hormiga, crab|cangrejo, octopus|pulpo, kangaroo|canguro, panda|panda, gorilla|gorila, camel|camello, goat|cabra, donkey|burro, rat|rata, squirrel|ardilla, bat|murciélago, crocodile|cocodrilo, lizard|lagartija, hippo|hipopótamo, rhino|rinoceronte, koala|koala, parrot|loro, swan|cisne, seal|foca, oyster|ostra, clam|almeja, snail|caracol, worm|gusano, jellyfish|medusa, lobster|langosta, shrimp|camarón, starfish|estrella de mar, flamingo|flamenco, peacock|pavo real, hedgehog|erizo, raccoon|mapache, skunk|zorrillo, moose|alce, buffalo|búfalo, llama|llama, cheetah|guepardo, leopard|leopardo, hamster|hámster, beaver|castor, otter|nutria, walrus|morsa, polar bear|oso polar, sloth|perezoso, chameleon|camaleón, dinosaur|dinosaurio, mosquito|mosquito, ladybug|mariquita, scorpion|escorpión, salmon|salmón, goldfish|pez dorado, squid|calamar, seahorse|caballito de mar, pigeon|paloma, crow|cuervo, rooster|gallo, turkey|pavo, goose|ganso, ostrich|avestruz, panther|pantera, eel|anguila, tuna|atún
bird|pájaro: owl|búho, eagle|águila, parrot|loro, penguin|pingüino, flamingo|flamenco, peacock|pavo real, swan|cisne, pigeon|paloma, crow|cuervo, ostrich|avestruz, duck|pato, chicken|pollo, goose|ganso, turkey|pavo, rooster|gallo
fish|pez: shark|tiburón, salmon|salmón, goldfish|pez dorado, tuna|atún, eel|anguila
insect|insecto: ant|hormiga, bee|abeja, fly|mosca, spider|araña, mosquito|mosquito, ladybug|mariquita, butterfly|mariposa, beetle|escarabajo, caterpillar|oruga
pet|mascota: dog|perro, cat|gato, hamster|hámster, goldfish|pez dorado, rabbit|conejo, parrot|loro, turtle|tortuga
fruit|fruta: apple|manzana, banana|plátano, orange|naranja, grape|uva, strawberry|fresa, watermelon|sandía, lemon|limón, pineapple|piña, mango|mango, peach|durazno, cherry|cereza, pear|pera, kiwi|kiwi, coconut|coco, blueberry|arándano, melon|melón, lime|lima, plum|ciruela, raspberry|frambuesa, avocado|aguacate
vegetable|verdura: carrot|zanahoria, potato|papa, tomato|tomate, lettuce|lechuga, onion|cebolla, broccoli|brócoli, corn|maíz, cucumber|pepino, pepper|pimiento, spinach|espinaca, pumpkin|calabaza, garlic|ajo, peas|chícharos, bean|grano, mushroom|hongo, celery|apio, cabbage|col, eggplant|berenjena
food|comida: pizza|pizza, burger|hamburguesa, pasta|pasta, rice|arroz, bread|pan, cheese|queso, salad|ensalada, soup|sopa, sandwich|sándwich, taco|taco, sushi|sushi, fries|papas fritas, egg|huevo, steak|bistec, hot dog|hot dog, burrito|burrito, spaghetti|espagueti, noodles|fideos, pancake|panqueque, waffle|waffle, cereal|cereal, bacon|tocino, sausage|salchicha
dessert|postre: cake|pastel, pie|pay, cookie|galleta, donut|dona, cupcake|cupcake, brownie|brownie, pudding|pudín, ice cream|helado, chocolate|chocolate, candy|dulce
drink|beber: water|agua, juice|jugo, soda|refresco, coffee|café, tea|té, milk|leche, beer|cerveza, wine|vino, lemonade|limonada, smoothie|licuado
sport|deporte: soccer|fútbol, basketball|baloncesto, tennis|tenis, baseball|béisbol, hockey|hockey, football|fútbol americano, golf|golf, volleyball|voleibol, boxing|boxeo, karate|karate, bowling|boliche, surf|surfear, ski|esquí, swim|nadar
job|empleo: teacher|maestro, doctor|doctor, dentist|dentista, nurse|enfermera, police|policía, firefighter|bombero, chef|chef, pilot|piloto, farmer|granjero, baker|panadero, waiter|mesero, artist|artista, singer|cantante, actor|actor, scientist|científico, engineer|ingeniero, lawyer|abogado, judge|juez, plumber|plomero, mechanic|mecánico, carpenter|carpintero, vet|veterinario, soldier|soldado, sailor|marinero, detective|detective, astronaut|astronauta, clown|payaso, magician|mago, lifeguard|salvavidas, mailman|cartero, butcher|carnicero, painter|pintor, musician|músico, dancer|bailarín, author|autor, president|presidente
instrument|instrumento: guitar|guitarra, piano|piano, drum|tambor, violin|violín, trumpet|trompeta, flute|flauta
vehicle|vehículo: car|carro, bus|autobús, truck|camión, train|tren, plane|avión, bike|bicicleta, boat|barco, motorcycle|moto, taxi|taxi, ambulance|ambulancia, helicopter|helicóptero, ship|barco, tractor|tractor, scooter|patín del diablo, submarine|submarino, rocket|cohete, skateboard|patineta
clothes|ropa: shirt|camisa, pants|pantalón, dress|vestido, shoe|zapato, hat|sombrero, jacket|chaqueta, sock|calcetín, skirt|falda, coat|abrigo, scarf|bufanda, gloves|guantes, boots|botas, sweater|suéter, jeans|jeans, suit|traje, pajamas|pijama, swimsuit|traje de baño
country|país: italy|italia, france|francia, spain|españa, mexico|méxico, china|china, japan|japón, india|india, egypt|egipto, england|inglaterra, america|américa, australia|australia, canada|canadá, brazil|brasil, germany|alemania, russia|rusia, greece|grecia, peru|perú, holland|holanda, belgium|bélgica
city|ciudad: paris|parís, london|londres, new york|nueva york, tokyo|tokio, rome|roma
color|color: red|rojo, blue|azul, green|verde, yellow|amarillo, orange|naranja, purple|morado, pink|rosa, black|negro, white|blanco, brown|café, gray|gris
shape|forma: circle|círculo, square|cuadrado, triangle|triángulo, star|estrella, heart|corazón, diamond|diamante, cube|cubo, pyramid|pirámide
furniture|muebles: chair|silla, table|mesa, couch|sofá, bed|cama, desk|pupitre, lamp|lámpara, shelf|estante
tools|herramientas: hammer|martillo, screwdriver|destornillador, wrench|llave inglesa, saw|serrucho, drill|taladro, ladder|escalera, shovel|pala
toy|juguete: doll|muñeca, lego|lego, teddy bear|osito de peluche, ball|pelota, kite|papalote, puzzle|rompecabezas, balloon|globo, robot|robot
flower|flor: rose|rosa, tulip|tulipán, daisy|margarita, lily|lirio, sunflower|girasol
room|cuarto: bedroom|recámara, bathroom|baño, kitchen|cocina, living room|sala, garage|garaje
body|cuerpo: head|cabeza, arm|brazo, legs|piernas, hand|mano, foot|pie, heart|corazón, stomach|estómago, brain|cerebro, eye|ojo, nose|nariz, mouth|boca, ears|orejas, teeth|dientes, tongue|lengua, finger|dedo, knee|rodilla, hair|pelo
family|familia: mom|mamá, dad|papá, brother|hermano, sister|hermana, baby|bebé, grandma|abuela, grandpa|abuelo
holiday|día festivo: christmas|navidad, halloween|halloween, easter|pascua, thanksgiving|día de acción de gracias, valentine|san valentín, new year|año nuevo
jewel|joya: ring|anillo, necklace|collar, earring|arete, bracelet|pulsera, crown|corona, diamond|diamante, pearl|perla
reptile|reptil: snake|serpiente, lizard|lagartija, crocodile|cocodrilo, turtle|tortuga, chameleon|camaleón
seafood|mariscos: shrimp|camarón, lobster|langosta, crab|cangrejo, oyster|ostra, clam|almeja, squid|calamar
game|juego: chess|ajedrez, card|carta, poker|póker, puzzle|rompecabezas, video game|videojuego, dice|dado
planet|planeta: earth|tierra, mars|marte, saturn|saturno, jupiter|júpiter
month|mes: january|enero, february|febrero, october|octubre, november|noviembre, december|diciembre
weather|clima: rain|lluvia, snow|nieve, wind|viento, storm|tormenta, fog|niebla, thunder|trueno, lightning|rayo, tornado|tornado, hurricane|huracán
`;
