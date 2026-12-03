/* CheckList categories. Each word: "word|emoji|other spellings or forms".
   Add a word by adding a line. Plurals like "dogs" are accepted automatically. */
window.CHECKLIST_CATEGORIES = [
  { id: 'animals', name: 'Animals', emoji: '🐾', color: '#F5A623', words: [
    'dog|🐶|puppy,pup','cat|🐱|kitten,kitty','cow|🐄|calf','pig|🐷|piglet','horse|🐴|pony,foal','sheep|🐑|lamb','goat|🐐|','chicken|🐔|hen,chick,rooster','duck|🦆|duckling','goose|🪿|geese',
    'rabbit|🐰|bunny,hare','mouse|🐭|mice','rat|🐀|','hamster|🐹|','guinea pig|🐹|','fox|🦊|','wolf|🐺|wolves','bear|🐻|polar bear,teddy','panda|🐼|','koala|🐨|',
    'lion|🦁|','tiger|🐯|','leopard|🐆|cheetah','zebra|🦓|','giraffe|🦒|','elephant|🐘|','hippo|🦛|hippopotamus','rhino|🦏|rhinoceros','monkey|🐒|ape,chimp,chimpanzee,gorilla,orangutan','kangaroo|🦘|',
    'camel|🐫|','deer|🦌|moose,reindeer,elk','squirrel|🐿️|chipmunk','raccoon|🦝|','skunk|🦨|','hedgehog|🦔|porcupine','bat|🦇|','owl|🦉|','eagle|🦅|hawk','parrot|🦜|',
    'penguin|🐧|','flamingo|🦩|','peacock|🦚|','swan|🦢|','bird|🐦|robin,sparrow,crow,pigeon','frog|🐸|toad','turtle|🐢|tortoise','snake|🐍|','lizard|🦎|gecko,iguana','crocodile|🐊|alligator',
    'dinosaur|🦕|t rex,trex','fish|🐟|goldfish','shark|🦈|','whale|🐳|','dolphin|🐬|','octopus|🐙|','crab|🦀|','lobster|🦞|','shrimp|🦐|','jellyfish|🪼|',
    'seal|🦭|sea lion,walrus','otter|🦦|beaver','sloth|🦥|','llama|🦙|alpaca','donkey|🫏|mule','bee|🐝|bumblebee','ant|🐜|','butterfly|🦋|caterpillar','ladybug|🐞|ladybird','spider|🕷️|',
    'snail|🐌|slug','worm|🪱|','unicorn|🦄|','dragon|🐉|','bison|🦬|buffalo','mole|🐾|','badger|🦡|','zebra|🦓|','turkey|🦃|','moth|🦋|'
  ]},
  { id: 'foods', name: 'Foods', emoji: '🍎', color: '#E53935', words: [
    'apple|🍎|','banana|🍌|','orange|🍊|clementine,mandarin','grape|🍇|','strawberry|🍓|','blueberry|🫐|','raspberry|🍓|','watermelon|🍉|melon','pineapple|🍍|','mango|🥭|',
    'peach|🍑|','pear|🍐|','cherry|🍒|cherries','lemon|🍋|lime','kiwi|🥝|','coconut|🥥|','avocado|🥑|','tomato|🍅|tomatoes','carrot|🥕|','broccoli|🥦|',
    'corn|🌽|','potato|🥔|potatoes,fries,french fries,chips','peas|🫛|pea','cucumber|🥒|pickle','pepper|🫑|','lettuce|🥬|salad,spinach','onion|🧅|','mushroom|🍄|','bean|🫘|','pumpkin|🎃|',
    'bread|🍞|toast','bagel|🥯|','croissant|🥐|','pancake|🥞|pancakes','waffle|🧇|','egg|🥚|eggs','bacon|🥓|','sausage|🌭|','cheese|🧀|','butter|🧈|',
    'milk|🥛|','yogurt|🥣|yoghurt','cereal|🥣|oatmeal,porridge','rice|🍚|','pasta|🍝|spaghetti,noodles,macaroni','pizza|🍕|','sandwich|🥪|','hamburger|🍔|burger','hot dog|🌭|hotdog','taco|🌮|burrito',
    'soup|🍲|','chicken|🍗|','fish|🐟|','meat|🥩|steak','sushi|🍣|','dumpling|🥟|','pretzel|🥨|','popcorn|🍿|','cracker|🍘|crackers','nut|🥜|peanut,almond',
    'cookie|🍪|cookies,biscuit','cake|🎂|cupcake','pie|🥧|','donut|🍩|doughnut','ice cream|🍦|icecream','candy|🍬|sweets,lollipop','chocolate|🍫|','honey|🍯|','jam|🍓|jelly','muffin|🧁|',
    'juice|🧃|','water|💧|','tea|🍵|','smoothie|🥤|','salt|🧂|','sugar|🍬|'
  ]},
  { id: 'sports', name: 'Sports', emoji: '⚽', color: '#43A047', words: [
    'soccer|⚽|football','hockey|🏒|ice hockey','baseball|⚾|softball','basketball|🏀|','football|🏈|','tennis|🎾|','golf|⛳|','swimming|🏊|swim','skiing|⛷️|ski','skating|⛸️|skate,ice skating,figure skating',
    'gymnastics|🤸|','ballet|🩰|dance,dancing','running|🏃|run,track,race','biking|🚴|cycling,bike','boxing|🥊|','karate|🥋|judo,taekwondo','wrestling|🤼|','volleyball|🏐|','badminton|🏸|','ping pong|🏓|table tennis',
    'rugby|🏉|','cricket|🏏|','bowling|🎳|','skateboarding|🛹|skateboard','surfing|🏄|surf','snowboarding|🏂|snowboard','climbing|🧗|rock climbing','fencing|🤺|','archery|🏹|','rowing|🚣|canoe,kayak,kayaking,canoeing',
    'diving|🤿|','sailing|⛵|','fishing|🎣|','horse riding|🏇|riding,horseback riding','curling|🥌|','lacrosse|🥍|','ringette|🏒|','yoga|🧘|','barre|🩰|','bootcamp|💪|',
    'hiking|🥾|hike','tag|🏃|','dodgeball|🔴|','skipping|🪢|jump rope','frisbee|🥏|','water polo|🤽|','handball|🤾|','weightlifting|🏋️|weights','triathlon|🏅|','marathon|🏅|',
    'sledding|🛷|tobogganing','snorkeling|🤿|','trampoline|🤸|','pickleball|🏓|','cheerleading|📣|cheer','tumbling|🤸|','luge|🛷|bobsled','golf|⛳|mini golf'
  ]},
  { id: 'jobs', name: 'Jobs', emoji: '👩‍🚒', color: '#7C5CFF', words: [
    'teacher|🧑‍🏫|','doctor|🧑‍⚕️|','nurse|🧑‍⚕️|','dentist|🦷|','vet|🐾|veterinarian','firefighter|🧑‍🚒|fireman,firefighters','police officer|👮|police,cop,policeman,policewoman','pilot|🧑‍✈️|','astronaut|🧑‍🚀|','chef|🧑‍🍳|cook',
    'baker|🥖|','farmer|🧑‍🌾|','builder|👷|construction worker','carpenter|🪚|','plumber|🔧|','electrician|💡|','mechanic|🔧|','painter|🎨|artist','artist|🎨|','singer|🎤|',
    'dancer|💃|ballerina','actor|🎭|actress','musician|🎸|drummer,guitarist,pianist','writer|✍️|author','scientist|🧑‍🔬|','librarian|📚|','principal|🏫|','coach|📣|','lifeguard|🛟|','mail carrier|📬|mailman,postman,postal worker',
    'bus driver|🚌|driver','truck driver|🚚|trucker','taxi driver|🚕|','cashier|🛒|','waiter|🍽️|waitress,server','barber|💈|hairdresser,hair stylist','zookeeper|🦁|','gardener|🌻|','fisher|🎣|fisherman','sailor|⚓|captain',
    'soldier|🪖|','judge|⚖️|','lawyer|⚖️|','banker|🏦|','king|👑|queen,prince,princess','clown|🤡|','magician|🎩|','photographer|📷|','reporter|📰|journalist','engineer|⚙️|',
    'programmer|💻|coder','designer|✏️|','manager|📋|boss','janitor|🧹|cleaner,custodian','paramedic|🚑|','pharmacist|💊|','optometrist|👓|eye doctor','instructor|💪|fitness instructor,trainer','flight attendant|✈️|','pilot|🧑‍✈️|',
    'nanny|👶|babysitter','miner|⛏️|','ranger|🌲|park ranger','plumber|🔧|','tailor|🧵|','florist|💐|','butcher|🥩|','grocer|🛒|','secretary|📎|','architect|📐|'
  ]},
  { id: 'transportation', name: 'Things that go', emoji: '🚗', color: '#00BFA5', words: [
    'car|🚗|','bus|🚌|school bus','truck|🚚|lorry','van|🚐|minivan','taxi|🚕|cab','train|🚆|subway,tram,streetcar','plane|✈️|airplane,jet,aeroplane','helicopter|🚁|','rocket|🚀|spaceship','boat|⛵|sailboat',
    'ship|🚢|cruise ship','ferry|⛴️|','canoe|🛶|kayak','bike|🚲|bicycle','tricycle|🚲|trike','scooter|🛴|','motorcycle|🏍️|motorbike','skateboard|🛹|','skates|⛸️|rollerblades,roller skates','wagon|🛻|',
    'tractor|🚜|','fire truck|🚒|fire engine','ambulance|🚑|','police car|🚓|','garbage truck|🗑️|','dump truck|🚛|','bulldozer|🚧|digger,excavator','crane|🏗️|','limo|🚘|limousine','jeep|🚙|suv',
    'sled|🛷|toboggan,sleigh','snowmobile|🛷|','hot air balloon|🎈|balloon','blimp|🎈|','glider|🪂|parachute','submarine|🚢|','yacht|🛥️|','raft|🛟|','horse|🐎|','carriage|🐎|',
    'stroller|👶|pram,buggy','wheelchair|♿|','cart|🛒|','gondola|🚡|','cable car|🚠|chairlift','monorail|🚝|','race car|🏎️|','camper|🚐|rv,motorhome','cruise ship|🛳️|','hovercraft|💨|',
    'walk|🚶|walking','elevator|🛗|','escalator|🛗|','zipline|🧗|','jet ski|🌊|','pickup truck|🛻|pickup','go kart|🏎️|gokart','unicycle|🎪|','segway|🛴|','plane|✈️|'
  ]},
  { id: 'nature', name: 'Nature', emoji: '🌳', color: '#4CAF50', words: [
    'tree|🌳|trees','flower|🌸|flowers','rose|🌹|','tulip|🌷|','daisy|🌼|','sunflower|🌻|','grass|🌱|','leaf|🍃|leaves','bush|🌿|shrub','moss|🌿|',
    'rock|🪨|stone,pebble','mountain|🏔️|hill','volcano|🌋|','cave|🕳️|','river|🏞️|creek,stream','lake|🏞️|pond','ocean|🌊|sea','beach|🏖️|sand','island|🏝️|','waterfall|💦|',
    'forest|🌲|woods,jungle','desert|🏜️|','field|🌾|meadow','snow|❄️|snowflake','rain|🌧️|raindrop','cloud|☁️|clouds','sun|☀️|sunshine','moon|🌙|','star|⭐|stars','rainbow|🌈|',
    'wind|🌬️|breeze','storm|⛈️|thunder','lightning|⚡|','ice|🧊|icicle','fog|🌫️|mist','sky|🌤️|','dirt|🟫|soil,mud','seed|🌱|seeds','root|🌱|roots','branch|🌿|stick,twig',
    'pinecone|🌲|','acorn|🌰|','mushroom|🍄|','cactus|🌵|','palm tree|🌴|palm','fern|🌿|','vine|🌿|ivy','shell|🐚|seashell','wave|🌊|waves','puddle|💧|',
    'nest|🪺|','egg|🥚|','feather|🪶|','bug|🐞|insect','bird|🐦|','butterfly|🦋|','bee|🐝|','frog|🐸|','fish|🐟|','squirrel|🐿️|',
    'sunrise|🌅|sunset','planet|🪐|earth','crystal|💎|gem','fire|🔥|campfire','log|🪵|wood','pine tree|🌲|pine,evergreen','maple|🍁|maple leaf','blossom|🌸|','petal|🌸|','pollen|🌼|'
  ]}
];
