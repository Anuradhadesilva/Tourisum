import { DESTINATION_IMAGES } from './destinationImages';

export const destinationCategories = [
  { id: 'all', label: 'All Destinations' },
  { id: 'history-culture', label: 'History & Culture' },
  { id: 'hill-country', label: 'Hill Country' },
  { id: 'beaches', label: 'Beaches' },
  { id: 'wildlife', label: 'Wildlife' },
];

export const destinations = [
  {
    id: 1,
    slug: 'sigiriya',
    name: 'Sigiriya Rock Fortress',
    subtitle: 'The Ancient 8th Wonder of the World',
    category: 'history-culture',
    region: 'Sigiriya',
    description:
      "Rising 200 meters straight out of the emerald jungle, Sigiriya is a 5th-century sky palace crowned atop a sheer volcanic rock column—blending hydraulic genius, royal drama, and breathtaking 360-degree views.",
    pullQuote:
      'Built in just seven years atop a 200-meter volcanic plug—older than Machu Picchu by nearly a thousand years.',
    history:
      "In 477 AD, King Kashyapa moved Sri Lanka's royal capital atop this vertical magma column, creating a fortified sky palace surrounded by symmetrical Water Gardens, 1,500-year-old frescoes, and colossal carved Lion's Paws.",
    storyChapters: [
      {
        era: '477 AD • The Royal Drama',
        title: 'A Fugitive King’s Sky Palace',
        body: 'After seizing the throne from his father King Dhatusena, Kashyapa feared retaliation from his half-brother Moggallana. Rather than defending the flat plains of Anuradhapura, he built an impregnable citadel 200 meters in the sky—combining military defense with one of the ancient world’s most lavish pleasure gardens.',
      },
      {
        era: '477 – 495 AD • Engineering Marvel',
        title: 'Gravity Fountains & Painted Cliffs',
        body: 'Royal engineers designed underground clay pipes that still power limestone fountains during monsoon rains—without electricity or pumps. Halfway up the vertical rock face, artists painted 500 luminous frescoes of celestial maidens and polished a plaster Mirror Wall so smooth the king could see his reflection.',
      },
      {
        era: '495 AD – Today • Monks & Rediscovery',
        title: 'Monastery Years & Rediscovery',
        body: 'When Moggallana returned with an army in 495 AD, Kashyapa rode his war elephant into battle, suffered defeat, and the sky palace was gifted to Buddhist monks. For centuries the jungle swallowed the fortress until British explorers rediscovered the Lion’s Paws in the 1830s.',
      },
    ],
    wonders: [
      {
        title: 'The Hydraulic Water Gardens',
        subtitle: '5th-Century Gravity Fountains',
        detail:
          'Walk through symmetrical pools, moats, and terraced pavilions engineered 1,500 years ago to cool the desert air and channel rainwater across the royal complex.',
        didYouKnow:
          'During heavy rains, the ancient limestone fountains still spout water purely through underground gravity pressure.',
      },
      {
        title: 'The Sigiriya Frescoes',
        subtitle: 'Celestial Maidens in Rock',
        detail:
          'Climb a spiral staircase to a sheltered cliff pocket holding vivid earth-pigment portraits of flower-bearing royal maidens painted directly onto lime plaster.',
        didYouKnow:
          'Historical poems mention up to 500 frescoes once wrapped the rock face like a giant golden mural—22 survive in astonishing color today.',
      },
      {
        title: 'The Mirror Wall & Ancient Graffiti',
        subtitle: '1,200-Year-Old Guestbook',
        detail:
          'Originally coated in egg white, beeswax, and lime until it shone like glass, the Mirror Wall carries over 685 poems scratched by ancient visitors between the 7th and 11th centuries.',
        didYouKnow:
          'Sigiriya’s Mirror Wall contains some of the earliest surviving Sinhala love poetry ever written by everyday travelers.',
      },
      {
        title: 'The Colossal Lion’s Paws',
        subtitle: 'Gateway to the Sky Citadel',
        detail:
          'At the northern terrace, visitors once climbed straight through the open jaws of a giant brick-and-plaster lion—giving Sigiriya ("Sinha-giri" or Lion Rock) its name.',
        didYouKnow:
          'Look closely at the sheer cliff behind the paws: you can still spot carved grooves where the lion’s towering head once anchored to the rock.',
      },
      {
        title: 'The Summit Sky Palace',
        subtitle: 'Royal Pool & 360° Horizon',
        detail:
          'At the top lies a 1.6-hectare terraced palace with a sunken bathing pool carved directly into solid granite and uninterrupted views across misty central Sri Lanka.',
        didYouKnow:
          'Every single brick on the summit was hauled up 200 meters by hand along narrow rock ledges in the 5th century.',
      },
    ],
    beforeYouGo: {
      ticketInfo: '~$36 USD for foreign adults (card & cash accepted at the gate)',
      difficulty: 'Moderate • ~1,200 steps with secure steel handrails',
      dressAndPack: 'Breathable clothes, grippy sneakers, 1.5L water, hat & sunscreen',
      driveTimes: 'Airport: 3.5 hrs • Kandy: 2.5 hrs • Dambulla: 25 mins',
      bestSeason: 'Year-round (driest Jan–Apr & Jul–Sep)',
    },
    doList: [
      'Enter right at 7:00 AM opening to climb in cool shade before tour buses arrive.',
      'Hike neighboring Pidurangala Rock at 5:30 AM sunrise for the iconic photo facing Lion Rock.',
      'Pair Sigiriya morning climb with a 2:30 PM Minneriya Elephant Safari just 30 minutes away.',
    ],
    avoidList: [
      'Avoid climbing between 11:30 AM and 2:30 PM—the exposed metal stairs become blazing hot and crowded.',
      'Avoid loud noises near the Lion’s Paw terrace where wild hornet nests sometimes hang.',
      'Skip unofficial touts outside the ticket counter; use a licensed guide or your private driver-guide.',
    ],
    dayPlan: [
      {
        time: '06:45 AM',
        title: 'Beat the Crowds at Lion Rock Gate',
        note: 'Walk the tranquil Water Gardens in soft golden light and reach the summit by 8:15 AM.',
      },
      {
        time: '10:00 AM',
        title: 'Fresh King Coconut & Village Breakfast',
        note: 'Cool down with chilled thambili and authentic Sri Lankan hoppers in a shaded garden.',
      },
      {
        time: '02:30 PM',
        title: 'Minneriya National Park Elephant Safari',
        note: 'Transfer 30 minutes east to witness wild Asian elephant herds gathering by the ancient lake.',
      },
    ],
    image: DESTINATION_IMAGES.sigiriya,
    gallery: [
      {
        url: DESTINATION_IMAGES.sigiriya,
        caption: 'Lion Rock rising 200 meters above the misty central jungle at sunrise',
      },
      {
        url: DESTINATION_IMAGES.polonnaruwa,
        caption: 'Ancient royal stonework across Sri Lanka’s Cultural Triangle',
      },
      {
        url: DESTINATION_IMAGES.dambulla,
        caption: 'Nearby Dambulla Cave Temple, just 25 minutes from Sigiriya',
      },
    ],
    quickFacts: {
      unesco: true,
      bestTimeOfDay: '7:00 AM (cool air & soft light)',
      durationNeeded: '2.5 – 3 hours',
      elevationOrType: '200m Rock Fortress',
    },
    localTip:
      'Start climbing right at 7:00 AM for cooler steps and golden light, or hike nearby Pidurangala Rock at sunrise for the iconic view facing Sigiriya.',
    relatedTourIds: [4],
  },
  {
    id: 2,
    slug: 'ella',
    name: 'Ella & Nine Arches Bridge',
    subtitle: 'Misty Mountain Magic & The Blue Train',
    category: 'hill-country',
    region: 'Ella',
    description:
      'A dreamy highland village framed by emerald tea hills, dramatic cloud-swept ridges, and the world-famous stone Nine Arches Bridge where classic blue trains glide through the jungle.',
    pullQuote:
      'Where colonial stone arches meet rolling emerald tea hills—and the world’s most scenic blue train rolls through the clouds.',
    history:
      'Perched in the Uva Highlands, Ella is woven into Ramayana legend and famed for the 1921 Nine Arches Bridge—built entirely of brick, stone, and cement without a single ounce of steel.',
    storyChapters: [
      {
        era: 'Ancient Legend • The Ramayana Trail',
        title: 'Caves & Waterfalls of King Ravana',
        body: 'Local folklore links Ella’s misty cliffs—including Ravana’s Cave and roaring Ravana Falls—to the ancient epic Ramayana, where legendary King Ravana is said to have hidden Princess Sita deep in the highland valleys.',
      },
      {
        era: '1921 • Colonial Engineering Twist',
        title: 'The Bridge Built Without Steel',
        body: 'When World War I broke out, steel shipments bound for the Demodara viaduct were diverted to the war effort. Local master builder P. K. Appuhamy stepped forward and built the 91-meter Nine Arches Bridge entirely from stone, brick, and cement—still carrying trains a century later.',
      },
      {
        era: 'Today • Highland Sanctuary',
        title: 'Sri Lanka’s Highland Sanctuary',
        body: 'With cool 20°C mountain breezes, panoramic peaks like Little Adam’s Peak and Ella Rock, and welcoming hillside cafes, Ella has become the soul of Sri Lanka’s Hill Country.',
      },
    ],
    wonders: [
      {
        title: 'Nine Arches Bridge (Demodara)',
        subtitle: 'Iconic Stone Railway Viaduct',
        detail:
          'Standing 24 meters high amid dense jungle and tea slopes, this curving nine-span stone bridge is one of Asia’s most photographed railway landmarks.',
        didYouKnow:
          'When British engineers doubted a steel-free bridge would hold a locomotive, builder P. K. Appuhamy famously lay down beneath the arches during the first test run.',
      },
      {
        title: 'The Blue Hill-Country Train',
        subtitle: 'One of the World’s Greatest Rail Journeys',
        detail:
          'Glide past emerald tea pluckers, waterfalls, and mountain tunnels between Nanu Oya and Ella with open doorways and crisp highland air.',
        didYouKnow:
          'The most scenic 2.5-hour stretch is actually Nanu Oya to Ella—your private driver can carry your luggage ahead while you ride light.',
      },
      {
        title: 'Little Adam’s Peak',
        subtitle: 'Effortless 360° Ridge Hike',
        detail:
          'An accessible 45-minute trail winding through lush tea estates to a dramatic twin-summit ridge looking straight across Ella Gap.',
        didYouKnow:
          'On crystal-clear mornings from Ella Gap, you can see all the way down to the southern coastal plains 70 kilometers away.',
      },
    ],
    beforeYouGo: {
      ticketInfo: 'Bridge & Little Adam’s Peak are free; scenic train ~$2–$15 USD',
      difficulty: 'Easy to Moderate • Short scenic trails & optional Ella Rock hike',
      dressAndPack: 'Comfortable walking shoes, light rain jacket & cool-evening layer',
      driveTimes: 'Nuwara Eliya: 2 hrs • Kandy: 4 hrs • Yala: 2.5 hrs',
      bestSeason: 'Best Jan–May & Jul–Sep (misty & lush year-round)',
    },
    doList: [
      'Take the train from Nanu Oya to Ella (2.5 hrs) instead of the full 7-hour Kandy ride to save time without missing the best views.',
      'Walk to Nine Arches Bridge around 9:00 AM or 11:30 AM to catch the blue train crossing.',
      'Hike Little Adam’s Peak at 6:00 AM sunrise when clouds roll beneath the valley.',
    ],
    avoidList: [
      'Don’t wait until the day before to buy reserved 1st/2nd-class train seats—they sell out 30 days ahead.',
      'Don’t try to drive Colombo → Ella → Sigiriya; always loop Sigiriya → Kandy → Ella → Yala.',
    ],
    dayPlan: [
      {
        time: '06:00 AM',
        title: 'Sunrise Walk up Little Adam’s Peak',
        note: 'Easy 45-minute climb through dewy tea bushes for golden valley views.',
      },
      {
        time: '09:00 AM',
        title: 'Nine Arches Bridge Train Crossing',
        note: 'Grab a fresh Ceylon tea overlooking the arches as the blue locomotive winds across.',
      },
      {
        time: '02:00 PM',
        title: 'Tea Factory Tasting & Ravana Falls',
        note: 'Sample authentic Uva highland tea and stop at the cascading falls on the road south.',
      },
    ],
    image: DESTINATION_IMAGES.ella,
    gallery: [
      {
        url: DESTINATION_IMAGES.ella,
        caption: 'The classic blue train crossing Ella’s Nine Arches Bridge',
      },
      {
        url: DESTINATION_IMAGES.nuwaraEliya,
        caption: 'Rolling Ceylon tea plantations linking Nuwara Eliya and Ella',
      },
    ],
    quickFacts: {
      unesco: false,
      bestTimeOfDay: '6:30 AM – 9:30 AM for train crossings',
      durationNeeded: '1 – 2 full days',
      elevationOrType: '1,041m Highland Village',
    },
    localTip:
      'Walk the easy 45-minute trail up Little Adam’s Peak at sunrise, then stroll down to Nine Arches Bridge in time for the morning blue train.',
    relatedTourIds: [3, 4],
  },
  {
    id: 3,
    slug: 'yala',
    name: 'Yala National Park',
    subtitle: 'The Wild Leopard Kingdom',
    category: 'wildlife',
    region: 'Yala',
    description:
      'Home to one of the highest densities of wild leopards on Earth, Yala blends dry monsoon jungle, shimmering lagoons, and wild Indian Ocean dunes teeming with elephants, sloth bears, and crocodiles.',
    pullQuote:
      'Where thorny dry-zone jungle meets wild Indian Ocean dunes—and the elusive Sri Lankan leopard rules the granite boulders.',
    history:
      'Once the wilderness heart of the ancient Ruhuna Kingdom, Yala became a wildlife sanctuary in 1900 and protects the endemic Sri Lankan leopard alongside ancient monastic rock caves.',
    storyChapters: [
      {
        era: '2nd Century BC • Ancient Ruhuna',
        title: 'Jungle Temples & Royal Reservoirs',
        body: 'Long before safari jeeps arrived, Yala’s plains nourished the ancient Ruhuna Kingdom. Monastic rock sanctuaries like Sithulpawwa and stone irrigation tanks built over 2,000 years ago still attract wild herds to drink.',
      },
      {
        era: '1900 – 1938 • Conservation Legacy',
        title: 'Sri Lanka’s Flagship Wilderness',
        body: 'Designated a wildlife sanctuary in 1900 and upgraded to a national park in 1938, Yala spans 979 square kilometers of scrub forest, rocky outcrops, freshwater lakes, and windswept coastal beaches.',
      },
      {
        era: 'Today • Big Cat Sanctuary',
        title: 'Apex Predator Paradise',
        body: 'Without lions or tigers on the island, the endemic Sri Lankan leopard (Panthera pardus kotiya) evolved into the island’s fearless apex predator—often spotted lounging calmly atop sun-warmed boulders.',
      },
    ],
    wonders: [
      {
        title: 'The Sri Lankan Leopard',
        subtitle: 'Island Apex Predator',
        detail:
          'Block 1 of Yala boasts one of the highest leopard concentrations in the world, especially active during early sunrise and late afternoon.',
        didYouKnow:
          'Because Sri Lanka has no competing big cats, Sri Lankan leopards grow larger and are far bolder in open daylight than leopards elsewhere in Asia.',
      },
      {
        title: 'Wild Elephants & Sloth Bears',
        subtitle: 'Sri Lanka’s Big Four',
        detail:
          'Alongside leopards, spot herds of Asian elephants bathing in lagoons, shaggy sloth bears foraging for palu berries (May–July), and massive mugger crocodiles.',
        didYouKnow:
          'Over 215 bird species—including painted storks, Malabar pied hornbills, and wild peacocks—thrive across Yala’s coastal wetlands.',
      },
      {
        title: 'Wild Coastal Dunes & Lagoons',
        subtitle: 'Where Safari Meets the Sea',
        detail:
          'Few national parks on Earth combine big-cat bush tracks with untouched golden Indian Ocean beaches inside the same reserve.',
        didYouKnow:
          'Ancient rock outcrops inside Yala serve as natural lookout towers where leopards scan the plains below.',
      },
    ],
    beforeYouGo: {
      ticketInfo: 'Park entry + licensed 4x4 safari jeep & tracker (~$70–$95 USD total per person)',
      difficulty: 'Easy • Open-air 4x4 jeep safari over bumpy dirt tracks',
      dressAndPack: 'Neutral earth-tone clothes, binoculars, camera zoom lens & dust scarf',
      driveTimes: 'Ella: 2.5 hrs • Mirissa: 2.5 hrs • Galle: 3 hrs',
      bestSeason: 'Best Feb–Jul (Block 1 typically closes in September for drought rest)',
    },
    doList: [
      'Choose a 5:30 AM gate entry—cool morning tracks offer the highest leopard sighting odds.',
      'Ask for an experienced wildlife tracker who explores quieter trails in Block 1 or Block 5.',
      'Stay overnight in Tissamaharama or Palatupana the evening before so you reach the gate at dawn.',
    ],
    avoidList: [
      'Never pressure jeep drivers to speed or crowd around a leopard—respectful distance yields longer, calmer sightings.',
      'Avoid bright neon clothing or loud voices during animal sightings.',
    ],
    dayPlan: [
      {
        time: '05:30 AM',
        title: 'Dawn 4x4 Jeep Departure',
        note: 'Enter Yala at first light when leopards patrol the sandy tracks before the sun climbs.',
      },
      {
        time: '08:30 AM',
        title: 'Picnic Breakfast by the Lagoon',
        note: 'Pause at a designated coastal rest spot with hot Ceylon tea and fresh tropical fruit.',
      },
      {
        time: '11:30 AM',
        title: 'Poolside Rest or Continue to South Coast',
        note: 'Relax at your lodge or make the smooth 2.5-hour coastal drive to Mirissa Beach.',
      },
    ],
    image: DESTINATION_IMAGES.yala,
    gallery: [
      {
        url: DESTINATION_IMAGES.yala,
        caption: 'Wild Sri Lankan leopard resting on a granite outcrop at golden hour',
      },
      {
        url: DESTINATION_IMAGES.minneriya,
        caption: 'Wild Asian elephants thriving across Sri Lanka’s protected parks',
      },
    ],
    quickFacts: {
      unesco: false,
      bestTimeOfDay: '6:00 AM sunrise or 3:00 PM afternoon safari',
      durationNeeded: 'Half-day or full-day jeep safari',
      elevationOrType: '979 km² Wildlife Park',
    },
    localTip:
      'Book a licensed local tracker who knows quieter trails in Block 1 or Block 5 so you avoid jeep traffic jams during sightings.',
    relatedTourIds: [4],
  },
  {
    id: 4,
    slug: 'mirissa',
    name: 'Mirissa Beach',
    subtitle: 'Blue Whales, Palms & Golden Sunsets',
    category: 'beaches',
    region: 'Galle & Mirissa',
    description:
      'A crescent-shaped paradise on Sri Lanka’s sunny South Coast, famous for seasonal blue whale watching, palm-crowned Coconut Tree Hill, warm surf breaks, and candlelit beachfront seafood.',
    pullQuote:
      'One of the rare places on Earth where deep ocean trenches bring migrating blue whales just miles from golden palms.',
    history:
      'Once a quiet southern fishing bay, Mirissa sits next to Sri Lanka’s steep continental shelf—creating a marine highway for blue whales, sperm whales, and spinner dolphins between November and April.',
    storyChapters: [
      {
        era: 'Natural Wonder • The Deep Shelf',
        title: 'Why Blue Whales Gather Here',
        body: 'Just a few miles south of Mirissa Harbor, the ocean floor plunges steeply into deep nutrient-rich waters. This natural trench sits right along the Indian Ocean migration route of blue whales—the largest creatures ever to live on Earth.',
      },
      {
        era: 'Coastal Heritage • Stilt Fishermen & Coves',
        title: 'From Fishing Village to Tropical Gem',
        body: 'Traditional wooden outrigger boats still launch at dawn alongside neighboring Weligama’s famous stilt fishermen, giving Mirissa an authentic coastal rhythm alongside stylish beach cafes.',
      },
      {
        era: 'Best Season • Dec to Apr Sunshine',
        title: 'South Coast Dry-Season Perfection',
        body: 'While European winters freeze, Mirissa enjoys calm turquoise swells, 29°C sunshine, and glowing pink-and-gold sunsets over Parrot Rock.',
      },
    ],
    wonders: [
      {
        title: 'Blue Whale Watching Cruise',
        subtitle: 'Ocean Giants Off Mirissa Harbor',
        detail:
          'Depart at 6:30 AM on licensed ethical boats to spot blue whales, Bryde’s whales, and pods of acrobatic spinner dolphins.',
        didYouKnow:
          'A blue whale’s tail fluke can span over 7 meters wide—and its heart is roughly the size of a small car.',
      },
      {
        title: 'Coconut Tree Hill',
        subtitle: 'Iconic Red-Cliff Palm Grove',
        detail:
          'A dramatic red-earth headland crowned with leaning coconut palms jutting straight into turquoise Indian Ocean surf.',
        didYouKnow:
          'Arriving at 6:15 AM sunrise gives you golden light and a peaceful cliffside before afternoon crowds gather.',
      },
      {
        title: 'Secret Beach & Parrot Rock',
        subtitle: 'Hidden Coves & Sunset Views',
        detail:
          'Tucked behind palm groves, Secret Beach offers calm natural rock pools for swimming, while Parrot Rock gives panoramic sunset views over the bay.',
        didYouKnow:
          'Nearby Weligama Bay (10 minutes west) has gentle sandy-bottom waves widely rated as the best beginner surf beach in Sri Lanka.',
      },
    ],
    beforeYouGo: {
      ticketInfo: 'Beaches are free; licensed whale watching boat ~$45–$65 USD',
      difficulty: 'Easy • Relaxed coastal walks & gentle swimming',
      dressAndPack: 'Reef-safe sunscreen, swimwear, light sarong & motion-sickness tablets for boat trips',
      driveTimes: 'Galle Fort: 45 mins • Yala: 2.5 hrs • Airport (via Expressway): 2.5 hrs',
      bestSeason: 'Peak sunshine Dec–Apr (rougher seas May–Sep)',
    },
    doList: [
      'Choose an ethical whale-watching operator that respects marine distance rules.',
      'Visit Coconut Tree Hill at sunrise for calm light and uncrowded photos.',
      'Combine Mirissa with a sunset stroll in UNESCO Galle Fort just 45 minutes away.',
    ],
    avoidList: [
      'Avoid booking whale boats during May–September monsoon months when seas are choppy.',
      'Never swim near rocky headlands when red rip-current flags are posted.',
    ],
    dayPlan: [
      {
        time: '06:30 AM',
        title: 'Mirissa Whale Watching Expedition',
        note: 'Head into deep waters with breakfast on board to spot blue whales and spinner dolphins.',
      },
      {
        time: '12:30 PM',
        title: 'Swim & Smoothie Bowl at Secret Beach',
        note: 'Unwind in calm turquoise lagoon pools shaded by swaying palms.',
      },
      {
        time: '05:30 PM',
        title: 'Parrot Rock Sunset & Beachfront Grill',
        note: 'Watch the sun dip into the Indian Ocean followed by freshly caught grilled snapper.',
      },
    ],
    image: DESTINATION_IMAGES.mirissa,
    gallery: [
      {
        url: DESTINATION_IMAGES.mirissa,
        caption: 'Palm-fringed Coconut Tree Hill overlooking Mirissa Bay at sunrise',
      },
      {
        url: DESTINATION_IMAGES.galleFort,
        caption: 'Historic Galle Fort ramparts just 45 minutes along the coast',
      },
    ],
    quickFacts: {
      unesco: false,
      bestTimeOfDay: '6:30 AM whale boats & 5:30 PM sunsets',
      durationNeeded: '1 – 2 days',
      elevationOrType: 'South Coast Bay (Best Dec–Apr)',
    },
    localTip:
      'Visit Coconut Tree Hill at sunrise instead of sunset to enjoy the red-cliff palm grove almost completely to yourself.',
    relatedTourIds: [2, 4],
  },
  {
    id: 5,
    slug: 'kandy',
    name: 'Kandy',
    subtitle: 'The Sacred Cultural Capital',
    category: 'history-culture',
    region: 'Kandy',
    description:
      'Cradled by misty green hills around a tranquil royal lake, Kandy was the last stronghold of Sri Lanka’s ancient kings—home to the golden-roofed Temple of the Sacred Tooth Relic and lush Peradeniya Botanical Gardens.',
    pullQuote:
      'For over two centuries, Kandy’s mountain passes defied European empires—preserving Sri Lanka’s sacred royal heritage.',
    history:
      'As the last capital of the Sinhalese kings until 1815, Kandy safeguards the revered Tooth Relic of the Buddha inside Sri Dalada Maligawa alongside centuries-old Kandyan drumming and temple arts.',
    storyChapters: [
      {
        era: '1592 – 1815 • The Mountain Kingdom',
        title: 'Last Bastion of the Ancient Kings',
        body: 'While Portuguese and Dutch fleets controlled the coasts, the Kingdom of Kandy used dense forests and steep mountain passes to remain independent for over 200 years—becoming the cultural heart of the island.',
      },
      {
        era: 'Sacred Heritage • Sri Dalada Maligawa',
        title: 'The Temple of the Tooth Relic',
        body: 'Ancient tradition held that whoever guarded the Sacred Tooth Relic of the Buddha held legitimate rule over Sri Lanka. Today, white-clad pilgrims offer lotus blossoms daily to the sound of ceremonial drums.',
      },
      {
        era: 'Living Culture • Crafts & Dance',
        title: 'Gardens, Artisans & Rituals',
        body: 'From the 147-acre Royal Botanical Gardens of Peradeniya to brasswork, batik, and traditional Kandyan fire-walking dances, Kandy bridges ancient ritual with vibrant modern life.',
      },
    ],
    wonders: [
      {
        title: 'Temple of the Sacred Tooth Relic',
        subtitle: 'UNESCO Sacred Sanctuary',
        detail:
          'Step inside gilded wooden halls decorated with intricate Kandyan carvings during the evocative evening Thevava drumming ritual.',
        didYouKnow:
          'Every July/August, Kandy hosts the Esala Perahera—one of Asia’s oldest torchlit cultural pageants featuring drummers, whip-crackers, and ceremonial dancers.',
      },
      {
        title: 'Peradeniya Royal Botanical Gardens',
        subtitle: '4,000+ Tropical Plant Species',
        detail:
          'Wander beneath soaring avenues of royal palms, an orchid house, spice groves, and a giant Javan fig tree spanning 1,800 square meters.',
        didYouKnow:
          'Originally created as a pleasure garden for Kandyan royalty in 1371, it sits gracefully inside a horseshoe bend of the Mahaweli River.',
      },
      {
        title: 'Kandy Lake & Arthur’s Seat Viewpoint',
        subtitle: 'Twilight Walk Above the City',
        detail:
          'Stroll the shaded lakeside promenade built by Sri Lanka’s last king in 1807, then gaze over the golden temple roof from Arthur’s Seat.',
        didYouKnow:
          'The small wooded island in the middle of Kandy Lake was once used as the royal summer pavilion.',
      },
    ],
    beforeYouGo: {
      ticketInfo: 'Temple of the Tooth ~$7 USD • Peradeniya Gardens ~$10 USD',
      difficulty: 'Easy • Flat temple courtyards & garden pathways',
      dressAndPack: 'Strict temple dress code: shoulders & knees must be fully covered; remove shoes',
      driveTimes: 'Airport: 3 hrs • Sigiriya: 2.5 hrs • Nuwara Eliya: 2.5 hrs',
      bestSeason: 'Pleasant year-round (Esala Perahera festival in Jul/Aug)',
    },
    doList: [
      'Time your Temple of the Tooth visit for the 6:30 PM Thevava drumming ceremony.',
      'Bring socks—walking barefoot on cool or warm temple stone is much more comfortable.',
      'Stop at a certified spice garden in Matale on the drive between Sigiriya and Kandy.',
    ],
    avoidList: [
      'Don’t arrive at the temple in shorts, tank tops, or hats—entry will be refused until covered.',
      'Don’t underestimate Kandy city traffic between 4:30 PM and 6:00 PM; stay near the lake.',
    ],
    dayPlan: [
      {
        time: '09:30 AM',
        title: 'Peradeniya Royal Botanical Gardens',
        note: 'Explore the orchid house, palm avenues, and suspension bridge in cool morning shade.',
      },
      {
        time: '04:30 PM',
        title: 'Arthur’s Seat Viewpoint & Cultural Dance',
        note: 'Take in panoramic views over Kandy Lake before watching traditional Kandyan drumming.',
      },
      {
        time: '06:30 PM',
        title: 'Evening Ceremony at Temple of the Tooth',
        note: 'Experience sacred offerings, jasmine incense, and rhythmic ceremonial drums.',
      },
    ],
    image: DESTINATION_IMAGES.kandy,
    gallery: [
      {
        url: DESTINATION_IMAGES.kandy,
        caption: 'Temple of the Sacred Tooth Relic reflected in calm Kandy Lake at twilight',
      },
      {
        url: DESTINATION_IMAGES.nuwaraEliya,
        caption: 'Misty tea highlands rising just south of Kandy',
      },
    ],
    quickFacts: {
      unesco: true,
      bestTimeOfDay: 'Evening 6:30 PM drumming ceremony (Thevava)',
      durationNeeded: '1 full day',
      elevationOrType: '500m Sacred Highland City',
    },
    localTip:
      'Wear clothing covering shoulders and knees for the Temple of the Tooth, and time your visit for the 6:30 PM drumming ceremony.',
    relatedTourIds: [3, 4],
  },
  {
    id: 6,
    slug: 'galle-fort',
    name: 'Galle Fort',
    subtitle: 'Living 16th-Century Sea Fortress',
    category: 'history-culture',
    region: 'Galle & Mirissa',
    description:
      'A UNESCO World Heritage walled city jutting into the Indian Ocean—where 400-year-old Dutch coral-stone ramparts shelter cobblestone lanes, boutique cafes, spice merchants, and iconic sunset views.',
    pullQuote:
      'Four centuries of maritime spice trade preserved inside coral-and-granite sea walls overlooking the Indian Ocean.',
    history:
      'Founded by the Portuguese in 1588 and expanded by the Dutch in 1640, Galle Fort is Asia’s best-preserved fortified colonial town—still home to local families, artisans, and cafes.',
    storyChapters: [
      {
        era: 'Ancient Port • Spice Crossroads',
        title: 'Two Millennia of Maritime Trade',
        body: 'Long before European ships arrived, Galle welcomed Arab, Persian, and Chinese traders sailing for Ceylon cinnamon, pearls, and gemstones. In 1588 Portuguese sailors fortified the rocky peninsula.',
      },
      {
        era: '1640 – 1796 • The Dutch Citadel',
        title: 'Coral Bastions & Tidal Drains',
        body: 'Capturing the town in 1640, Dutch engineers built massive granite-and-coral walls, 14 bastions, and a clever underground sewer network flushed clean twice daily by Indian Ocean tides.',
      },
      {
        era: 'Today • Living UNESCO Town',
        title: 'Where Europe Meets Tropical Asia',
        body: 'Unlike empty ruins, Galle Fort is alive—families chat on verandas, jewelers polish blue sapphires, and travelers gather along Flag Rock every evening for sunset.',
      },
    ],
    wonders: [
      {
        title: 'Galle Lighthouse & Utrecht Bastion',
        subtitle: 'Sri Lanka’s Most Photographed Coastline',
        detail:
          'Framed by swaying palms and turquoise surf, the gleaming white 26-meter lighthouse stands guard over the fort’s southeastern rampart.',
        didYouKnow:
          'The 400-year-old Dutch sea walls stood remarkably firm during the 2004 Indian Ocean tsunami, sheltering the historic town inside.',
      },
      {
        title: 'Pedlar Street & Cobblestone Lanes',
        subtitle: 'Boutiques, Gelato & Colonial Mansions',
        detail:
          'Stroll car-free lanes lined with Dutch-period archways, independent bookstores, Ceylon tea bars, and restored heritage villas.',
        didYouKnow:
          'Galle Fort is one of the few UNESCO forts where mosques, churches, and Buddhist temples sit peacefully within a 5-minute walk of each other.',
      },
      {
        title: 'Flag Rock Sunset Walk',
        subtitle: 'Golden Hour on the Ramparts',
        detail:
          'Join locals flying kites along the ocean wall as golden light washes over the bastions and daring local cliff-divers leap into the waves.',
        didYouKnow:
          'Dutch sailors once fired warning muskets from Flag Rock to alert incoming ships of hidden submerged reefs below.',
      },
    ],
    beforeYouGo: {
      ticketInfo: 'Free to enter and walk the entire fort & ramparts',
      difficulty: 'Easy • Flat scenic walking paths',
      dressAndPack: 'Light linen clothes, sun hat, sunglasses & comfortable sandals',
      driveTimes: 'Mirissa: 45 mins • Colombo / Airport (Expressway): 2 hrs',
      bestSeason: 'Best Dec–Apr (charming cafes year-round)',
    },
    doList: [
      'Walk the ramparts clockwise from the Clock Tower to the Lighthouse starting at 4:30 PM.',
      'Try freshly churned tropical gelato or Ceylon iced tea along Pedlar Street.',
      'Use Galle Fort as your relaxing final stop before the quick 2-hour Expressway transfer to the airport.',
    ],
    avoidList: [
      'Avoid walking the exposed ocean walls at 1:00 PM noon—there is very little shade.',
      'Always verify gem certification before buying sapphires from unsolicited street shops.',
    ],
    dayPlan: [
      {
        time: '03:00 PM',
        title: 'Coffee & Boutiques on Pedlar Street',
        note: 'Explore restored colonial mansions, art galleries, and artisan spice shops.',
      },
      {
        time: '04:45 PM',
        title: 'Dutch Reformed Church & Lighthouse',
        note: 'Step into the 1755 church before photographing the iconic white lighthouse.',
      },
      {
        time: '05:45 PM',
        title: 'Flag Rock Sunset & Courtyard Dinner',
        note: 'Watch golden sunset over the Indian Ocean followed by Sri Lankan curry in a lantern-lit courtyard.',
      },
    ],
    image: DESTINATION_IMAGES.galleFort,
    gallery: [
      {
        url: DESTINATION_IMAGES.galleFort,
        caption: 'Dutch sea ramparts and white Galle Lighthouse at golden sunset',
      },
      {
        url: DESTINATION_IMAGES.mirissa,
        caption: 'Mirissa’s golden southern beaches just 45 minutes east of Galle',
      },
    ],
    quickFacts: {
      unesco: true,
      bestTimeOfDay: '4:00 PM – 6:30 PM sunset rampart walk',
      durationNeeded: '3 – 4 hours (or overnight stay)',
      elevationOrType: '16th-Century Sea Fortress',
    },
    localTip:
      'Walk the ramparts from Flag Rock to the Lighthouse at 5:30 PM when local families fly kites and cliff-divers perform at sunset.',
    relatedTourIds: [2, 4],
  },
  {
    id: 7,
    slug: 'nuwara-eliya',
    name: 'Nuwara Eliya',
    subtitle: 'Little England & Ceylon Tea Highlands',
    category: 'hill-country',
    region: 'Nuwara Eliya',
    description:
      'Perched at 1,868 meters above sea level, Nuwara Eliya wraps visitors in crisp mountain air, endless emerald tea estates, colonial bungalows, misty waterfalls, and the gateway to World’s End.',
    pullQuote:
      'Step out of tropical heat into 16°C misty highlands—the fragrant birthplace of world-famous Ceylon Tea.',
    history:
      'Founded as a 19th-century colonial hill retreat, Nuwara Eliya became the center of high-grown Ceylon Tea after Scottish pioneer James Taylor planted Sri Lanka’s first commercial tea estate.',
    storyChapters: [
      {
        era: '1819 • Highland Discovery',
        title: 'A Cool Sanctuary Above the Clouds',
        body: 'British explorers stumbled upon this lofty mountain plateau in 1819 and immediately fell in love with its cool European-like climate, building timbered cottages, rose gardens, and a Victorian red-brick post office.',
      },
      {
        era: '1867 • Birth of Ceylon Tea',
        title: 'How Tea Transformed the Island',
        body: 'When a leaf blight wiped out Sri Lanka’s coffee plantations, Scottish planter James Taylor pioneered commercial tea cultivation. Nuwara Eliya’s cool mists and high altitude soon produced the world’s most prized aromatic black and white teas.',
      },
      {
        era: 'Today • Highlands & Cloud Forests',
        title: 'Tea Estates & Cloud Forests',
        body: 'From touring century-old wooden tea factories to trekking Horton Plains cloud forest at dawn, Nuwara Eliya offers a refreshing contrast to Sri Lanka’s tropical coast.',
      },
    ],
    wonders: [
      {
        title: 'Working Ceylon Tea Estates',
        subtitle: 'From Leaf to Teacup',
        detail:
          'Walk through bright green tea bushes, see authentic 19th-century rolling machines at work, and sip delicate Silver Tips tea overlooking the hills.',
        didYouKnow:
          'Only the tender top "two leaves and a bud" are hand-plucked for premium high-grown Ceylon Tea.',
      },
      {
        title: 'Horton Plains & World’s End',
        subtitle: '880-Meter Sheer Cliff Drop',
        detail:
          'Trek a 9 km loop across misty highland grasslands to a breathtaking cliff edge plunging almost vertically toward the southern plains.',
        didYouKnow:
          'You must reach World’s End before 9:00 AM—by mid-morning, dramatic mountain clouds rise up and curtain the entire valley.',
      },
      {
        title: 'Gregory Lake & Tudor Post Office',
        subtitle: 'Little England Heritage Charm',
        detail:
          'Enjoy a misty lakeside stroll or high tea on a colonial veranda after mailing a postcard from the iconic 1894 red-brick post office.',
        didYouKnow:
          'Nighttime temperatures in Nuwara Eliya can dip to 10°C—many heritage bungalows still light real wood fireplaces in the evening.',
      },
    ],
    beforeYouGo: {
      ticketInfo: 'Tea factory tours often free/small tip; Horton Plains ~$30–$35 USD',
      difficulty: 'Easy in town • Moderate 9 km loop at Horton Plains',
      dressAndPack: 'Warm fleece or light jacket, umbrella & walking shoes',
      driveTimes: 'Kandy: 2.5 hrs • Ella: 2 hrs (or 2.5 hrs by scenic train from Nanu Oya)',
      bestSeason: 'Best Feb–May (cool & crisp year-round)',
    },
    doList: [
      'Pack a warm layer—tourists are often surprised how chilly highland evenings feel.',
      'Board the famous blue hill-country train from Nanu Oya station (15 mins from town) to Ella.',
      'Taste pure single-estate Nuwara Eliya Pekoe tea straight from the factory.',
    ],
    avoidList: [
      'Don’t arrive at Horton Plains after 9:00 AM or mist will hide the World’s End panorama.',
      'Never bring single-use plastic bags into Horton Plains—rangers inspect bags at the gate.',
    ],
    dayPlan: [
      {
        time: '08:30 AM',
        title: 'Ceylon Tea Estate & Factory Tour',
        note: 'Walk among tea terraces and watch leaves transform into fragrant Ceylon Tea.',
      },
      {
        time: '12:30 PM',
        title: 'Colonial High Tea & Red Post Office',
        note: 'Enjoy warm scones with highland strawberry jam and stroll around Gregory Lake.',
      },
      {
        time: '03:00 PM',
        title: 'Ramboda or Lovers Leap Waterfall',
        note: 'Take in dramatic misty cascades before a cozy fireside highland evening.',
      },
    ],
    image: DESTINATION_IMAGES.nuwaraEliya,
    gallery: [
      {
        url: DESTINATION_IMAGES.nuwaraEliya,
        caption: 'Emerald-green Ceylon tea plantations draped in cool highland mist',
      },
      {
        url: DESTINATION_IMAGES.ella,
        caption: 'Scenic railway linking Nanu Oya directly to Ella’s Nine Arches Bridge',
      },
    ],
    quickFacts: {
      unesco: false,
      bestTimeOfDay: 'Morning tea factory tours & clear skies',
      durationNeeded: '1 – 2 days',
      elevationOrType: '1,868m Tea Highlands',
    },
    localTip:
      'Pack a light jacket—evenings drop to 12–15°C—and board the scenic train to Ella from nearby Nanu Oya station.',
    relatedTourIds: [3, 4],
  },
  {
    id: 8,
    slug: 'polonnaruwa',
    name: 'Polonnaruwa',
    subtitle: 'Medieval Royal Ruins & Granite Buddhas',
    category: 'history-culture',
    region: 'Polonnaruwa',
    description:
      'Sri Lanka’s 12th-century medieval capital is an open-air masterpiece of carved stone temples, royal audience halls, towering stupas, and serene granite Buddha sculptures best explored by bicycle.',
    pullQuote:
      '“Not a single drop of rainwater shall flow to the sea without first serving the people.” — King Parakramabahu the Great',
    history:
      'Flourishing in the 11th and 12th centuries, Polonnaruwa united hydraulic mastery with sublime stone sculpture—culminating in the monumental rock-carved Buddhas of Gal Vihara.',
    storyChapters: [
      {
        era: '1070 – 1232 AD • Golden Age',
        title: 'The Planned Medieval Capital',
        body: 'After Anuradhapura fell, Sri Lankan monarchs shifted east to Polonnaruwa. Under King Parakramabahu I, the city blossomed into a cosmopolitan garden metropolis famed across Asia for trade, art, and engineering.',
      },
      {
        era: 'Engineering • The Sea of Parakrama',
        title: 'An Inland Ocean Built by Hand',
        body: 'Parakramabahu constructed the vast Parakrama Samudra reservoir—covering 25 square kilometers—linking canals that transformed dry plains into Sri Lanka’s fertile rice bowl.',
      },
      {
        era: 'Masterpiece • Gal Vihara',
        title: 'Four Buddhas From One Cliff',
        body: 'Royal sculptors carved four monumental Buddha statues directly into a single living granite rock face, capturing serene expressions that remain masterpieces of South Asian art.',
      },
    ],
    wonders: [
      {
        title: 'Gal Vihara Rock Temple',
        subtitle: 'Masterpiece of Granite Sculpture',
        detail:
          'Stand in awe before a 14-meter reclining Buddha and towering standing and seated figures chiseled from a single striated granite boulder.',
        didYouKnow:
          'Natural swirling bands inside the granite look like flowing silk robes across the 14-meter reclining Buddha.',
      },
      {
        title: 'The Vatadage Circular Relic House',
        subtitle: 'Intricate Moonstones & Guardstones',
        detail:
          'An exquisitely carved circular stone shrine with four directional staircases guarded by finely chiseled dwarves and floral moonstones.',
        didYouKnow:
          'The Vatadage once sheltered Sri Lanka’s Sacred Tooth Relic centuries before it moved to Kandy.',
      },
      {
        title: 'Royal Palace & Audience Hall',
        subtitle: 'Seven-Story Ancient Citadel',
        detail:
          'Walk through massive 3-meter-thick brick walls of Parakramabahu’s palace and the elephant-frieze Council Chamber.',
        didYouKnow:
          'The flat, tree-shaded archaeological park is tailor-made for cycling—making it far more relaxed than crowded temple tours.',
      },
    ],
    beforeYouGo: {
      ticketInfo: '~$25 USD for foreign adults (includes Archaeological Museum)',
      difficulty: 'Easy • Flat paved & shaded cycling lanes',
      dressAndPack: 'Modest temple attire (shoulders/knees covered), socks, hat & water',
      driveTimes: 'Sigiriya: 1.25 hrs • Minneriya: 40 mins • Kandy: 3.5 hrs',
      bestSeason: 'Best Jan–Sep (sunny & dry)',
    },
    doList: [
      'Rent a bicycle right outside the park entrance—it is the most magical way to glide between ruins.',
      'Start at the small Archaeological Museum first so the stone ruins come alive with context.',
      'Bring socks for walking barefoot around Gal Vihara’s sunlit granite courtyard.',
    ],
    avoidList: [
      'Never pose with your back turned to a Buddha statue—it is considered deeply disrespectful in Sri Lanka.',
      'Avoid midday heat; aim for an 8:00 AM start.',
    ],
    dayPlan: [
      {
        time: '08:00 AM',
        title: 'Archaeological Museum & Royal Palace',
        note: 'Pick up bicycles and explore the Royal Citadel and Sacred Quadrangle in cool morning light.',
      },
      {
        time: '10:30 AM',
        title: 'Rankoth Vehera & Gal Vihara',
        note: 'Cycle under shady trees to the monumental granite Buddha sculptures.',
      },
      {
        time: '01:00 PM',
        title: 'Lakeside Rice & Curry Lunch',
        note: 'Dine overlooking the shimmering Parakrama Samudra reservoir.',
      },
    ],
    image: DESTINATION_IMAGES.polonnaruwa,
    gallery: [
      {
        url: DESTINATION_IMAGES.polonnaruwa,
        caption: 'Ancient Vatadage and stone temple ruins of Polonnaruwa at sunrise',
      },
      {
        url: DESTINATION_IMAGES.sigiriya,
        caption: 'Sigiriya Lion Rock located just 1 hour west in the Cultural Triangle',
      },
    ],
    quickFacts: {
      unesco: true,
      bestTimeOfDay: '8:00 AM – 11:00 AM (ideal for cycling)',
      durationNeeded: '3 – 4 hours',
      elevationOrType: '12th-Century Medieval Capital',
    },
    localTip:
      'Rent a bicycle inside the flat, tree-shaded archaeological park—it is the most enjoyable way to explore the ruins at your own pace.',
    relatedTourIds: [4],
  },
  {
    id: 9,
    slug: 'dambulla',
    name: 'Dambulla Cave Temple',
    subtitle: '2,000 Years of Painted Rock Sanctuaries',
    category: 'history-culture',
    region: 'Sigiriya',
    description:
      'Towering 160 meters above the plains, Sri Lanka’s largest cave monastery hides five candle-soft granite sanctuaries filled with 153 Buddha statues and 2,100 square meters of hand-painted ceiling murals.',
    pullQuote:
      'Step beneath a towering granite overhang into five glowing caverns painted continuously across two millennia.',
    history:
      'Gifted to monks in the 1st century BC by King Valagamba after 14 years of exile, Dambulla’s five natural rock caverns preserve Sri Lanka’s finest Buddhist murals and gilded statues.',
    storyChapters: [
      {
        era: '1st Century BC • Royal Refuge',
        title: 'Fourteen Years in the Caves',
        body: 'Driven from his throne in Anuradhapura by South Indian invaders, King Valagamba sheltered inside Dambulla’s natural caves for 14 years. Upon reclaiming his kingdom, he honored his protectors by carving a magnificent monastery.',
      },
      {
        era: '12th – 18th Century • Living Art',
        title: '2,100 Square Meters of Ceiling Murals',
        body: 'King Nissanka Malla gilded the statues in gold leaf in the 12th century, and Kandyan artists later covered every curve of the living rock ceilings with vivid red, ochre, and indigo murals depicting Buddhist stories.',
      },
      {
        era: 'Today • Sacred Pilgrimage',
        title: 'Still Active After 2,100 Years',
        body: 'Unlike silent archaeological ruins, Dambulla remains an active monastery where incense drifts across whitewashed colonnades overlooking the distant silhouette of Sigiriya.',
      },
    ],
    wonders: [
      {
        title: 'Cave of the Great Kings (Cave 2)',
        subtitle: 'The Largest & Most Breathtaking Cavern',
        detail:
          'Measuring 52 meters wide, Cave 2 holds 56 statues beneath an awe-inspiring ceiling painted with over 1,500 miniature Buddha figures.',
        didYouKnow:
          'A natural spring inside Cave 2 drips water upward along a crack in the stone ceiling into a sacred vessel used only for rituals.',
      },
      {
        title: 'Cave of the Divine King (Cave 1)',
        subtitle: '14-Meter Rock-Cut Reclining Buddha',
        detail:
          'Carved directly from solid granite, this serene 14-meter reclining Buddha fills almost the entire length of the first sanctuary.',
        didYouKnow:
          'Look closely at the soles of the Buddha’s feet—you can still see faint traces of original 2,000-year-old floral gold paint.',
      },
      {
        title: 'The Rock Terrace Panorama',
        subtitle: 'Views Across the Cultural Triangle',
        detail:
          'After a scenic 15-minute uphill stone walk, the whitewashed courtyard opens onto sweeping views of jungle plains and Sigiriya Rock in the distance.',
        didYouKnow:
          'Playful toque macaque monkeys line the stone stairs—keep snacks and sunglasses tucked inside your bag.',
      },
    ],
    beforeYouGo: {
      ticketInfo: '~$7 USD (buy ticket at the bottom counter before climbing up)',
      difficulty: 'Easy to Moderate • 15-minute steady uphill stone stairway',
      dressAndPack: 'Shoulders & knees covered, socks for hot stone terrace, water',
      driveTimes: 'Sigiriya: 25 mins • Kandy: 2 hrs • Airport: 3.25 hrs',
      bestSeason: 'Year-round (best early morning or 4:00 PM)',
    },
    doList: [
      'Buy your entrance ticket at the base booth before climbing—there is no ticket booth at the top.',
      'Bring thick socks so you can comfortably walk barefoot across the sunlit courtyard.',
      'Visit en route from the Airport to Sigiriya or between Sigiriya and Kandy to save driving time.',
    ],
    avoidList: [
      'Don’t carry open food or plastic bags up the steps—local monkeys are quick opportunists.',
      'Avoid flash photography inside the caves to help protect the ancient vegetable-dye murals.',
    ],
    dayPlan: [
      {
        time: '08:30 AM',
        title: 'Ascend to the Five Rock Caverns',
        note: 'Walk up the shaded stone path in cool morning air and explore all five painted caves.',
      },
      {
        time: '10:30 AM',
        title: 'Panoramic Terrace & Golden Temple',
        note: 'Take in views toward Sigiriya before descending past the Golden Temple.',
      },
      {
        time: '11:30 AM',
        title: 'Drive 25 Mins to Sigiriya or Matale',
        note: 'Continue effortlessly to your Sigiriya eco-lodge or southward toward Kandy’s spice gardens.',
      },
    ],
    image: DESTINATION_IMAGES.dambulla,
    gallery: [
      {
        url: DESTINATION_IMAGES.dambulla,
        caption: 'Whitewashed monastery complex nestled beneath Dambulla’s granite cliff',
      },
      {
        url: DESTINATION_IMAGES.sigiriya,
        caption: 'Sigiriya Rock Fortress located just 25 minutes north',
      },
    ],
    quickFacts: {
      unesco: true,
      bestTimeOfDay: '8:30 AM or 4:00 PM (cooler stone courtyard)',
      durationNeeded: '1.5 – 2 hours',
      elevationOrType: '1st-Century BC Cave Monastery',
    },
    localTip:
      'Bring socks—shoes are left at the entrance, and the sunlit stone terrace outside the caves gets hot by midday.',
    relatedTourIds: [4],
  },
  {
    id: 10,
    slug: 'arugam-bay',
    name: 'Arugam Bay',
    subtitle: 'The East Coast Surf & Lagoon Haven',
    category: 'beaches',
    region: 'East Coast',
    description:
      'Sri Lanka’s legendary East Coast surf capital shines brightest from May to September—combining world-class right-hand point breaks, barefoot beach cafes, and wild elephants along tranquil lagoons.',
    pullQuote:
      'When monsoon rains hit the South Coast in summer, Arugam Bay glows under dry blue skies and glassy Indian Ocean swells.',
    history:
      'Discovered by wandering surfers in the 1960s, Arugam Bay grew from a quiet east-coast fishing cove into one of the world’s top ten point-break surf towns—bordering untamed Kumana National Park.',
    storyChapters: [
      {
        era: 'May – September • The Other Monsoon',
        title: 'Sri Lanka’s Summer Beach Secret',
        body: 'Because Sri Lanka has two opposite monsoon seasons, Arugam Bay enjoys its driest, sunniest weather from May through September—making it the smart beach choice for European and US summer holidays.',
      },
      {
        era: '1960s – Today • World-Class Swells',
        title: 'A Barefoot Surfer’s Paradise',
        body: 'Long, peeling right-hand swells roll smoothly past Main Point, Whiskey Point, and Peanut Farm—attracting both pro longboarders and first-time surfers learning in warm 28°C water.',
      },
      {
        era: 'Beyond Surf • Wild Lagoons',
        title: 'Elephants & Crocodiles at Dawn',
        body: 'Just minutes inland from the beach cafes lie Pottuvil Lagoon and Kumana National Park, where wild elephants, eagles, and migratory birds roam undisturbed.',
      },
    ],
    wonders: [
      {
        title: 'Main Point & Peanut Farm',
        subtitle: 'Legendary Right-Hand Point Breaks',
        detail:
          'Ride long, forgiving waves at Baby Point or Peanut Farm—or watch pro surfers carve glassy morning barrels at Main Point.',
        didYouKnow:
          'On good swell days, a single ride at Main Point can stretch for more than 400 meters along the bay.',
      },
      {
        title: 'Pottuvil Lagoon Mangrove Safari',
        subtitle: 'Wild Elephants by Wooden Canoe',
        detail:
          'Glide silently by paddle boat at sunrise through mirror-still mangroves where wild elephants come to drink and feed.',
        didYouKnow:
          'Because boats use paddles instead of engines, wildlife stays calm and remarkably close along the shoreline.',
      },
      {
        title: 'Elephant Rock Sunset Climb',
        subtitle: 'Golden Views Over Beach & Jungle',
        detail:
          'A short, easy scramble up a coastal granite boulder offering 360-degree views of crashing surf on one side and wild jungle lakes on the other.',
        didYouKnow:
          'Keep an eye on the dry grasslands behind Elephant Rock at dusk—wild elephants frequently stroll past at sunset.',
      },
    ],
    beforeYouGo: {
      ticketInfo: 'Beaches free; surf lessons ~$20–$30 USD; lagoon boat ~$25 USD',
      difficulty: 'Easy • Beginner-friendly surf & relaxed beach lifestyle',
      dressAndPack: 'Reef-safe zinc sunscreen, swimwear, light sandals & mosquito repellent',
      driveTimes: 'Ella: 3 hrs • Yala: 3.5 hrs • Trincomalee: 4.5 hrs',
      bestSeason: 'Peak dry season May–Sep (quiet off-season Nov–Mar)',
    },
    doList: [
      'Choose Arugam Bay instead of Mirissa if you are visiting Sri Lanka between May and September.',
      'Take a 6:00 AM sunrise surf lesson or Pottuvil Lagoon canoe safari before afternoon winds pick up.',
      'Drive down from Ella (only 3 hours!) for the ultimate mountains-to-surf combo.',
    ],
    avoidList: [
      'Avoid visiting in November–January if you want beach weather—most surf cafes close for the east monsoon.',
      'Don’t walk alone on remote jungle paths after dark where wild elephants cross.',
    ],
    dayPlan: [
      {
        time: '06:30 AM',
        title: 'Morning Surf or Pottuvil Lagoon Canoe',
        note: 'Catch glassy sunrise waves at Peanut Farm or glide quietly past wild elephants.',
      },
      {
        time: '12:00 PM',
        title: 'Sri Lankan Roti & Fresh Mango Juice',
        note: 'Refuel at a shaded barefoot beach cafe along the main bay.',
      },
      {
        time: '05:15 PM',
        title: 'Sunset Atop Elephant Rock',
        note: 'Watch the sky turn amber over the Indian Ocean and wild lagoons.',
      },
    ],
    image: DESTINATION_IMAGES.arugamBay,
    gallery: [
      {
        url: DESTINATION_IMAGES.arugamBay,
        caption: 'Wide golden sands and clean turquoise swells at Arugam Bay',
      },
      {
        url: DESTINATION_IMAGES.trincomalee,
        caption: 'Calm East Coast lagoons further north in Trincomalee',
      },
    ],
    quickFacts: {
      unesco: false,
      bestTimeOfDay: '6:00 AM glassy surf & sunset lagoon boats',
      durationNeeded: '2 – 3 days',
      elevationOrType: 'East Coast Surf Bay (Best May–Sep)',
    },
    localTip:
      'Even if you do not surf, take a sunrise canoe tour on Pottuvil Lagoon to spot wild elephants drinking along the mangroves.',
    relatedTourIds: [4],
  },
  {
    id: 11,
    slug: 'minneriya',
    name: 'Minneriya National Park',
    subtitle: 'Home of The Great Elephant Gathering',
    category: 'wildlife',
    region: 'Sigiriya',
    description:
      'Just 30 minutes from Sigiriya Rock, Minneriya surrounds a 3rd-century royal reservoir where hundreds of wild Asian elephants congregate in the dry season—ranked among the world’s greatest wildlife spectacles.',
    pullQuote:
      'Up to 300 wild Asian elephants grazing together along an ancient royal lake—the largest gathering of its kind on Earth.',
    history:
      'Centered on the colossal 3rd-century Minneriya Tank built by King Mahasen, this sanctuary draws elephant herds from across the dry zone every July to October for fresh lakeside grass and water.',
    storyChapters: [
      {
        era: '3rd Century AD • King Mahasen’s Tank',
        title: 'An Ancient Reservoir That Feeds Wildlife',
        body: 'In 276 AD, King Mahasen engineered the massive 4,670-acre Minneriya Tank to irrigate rice fields. Seventeen centuries later, his ancient reservoir still sustains one of Asia’s richest wildlife ecosystems.',
      },
      {
        era: 'July – October • The Gathering',
        title: 'Nature’s Greatest Elephant Assembly',
        body: 'As dry-season sun shrinks smaller forest waterholes, up to 300 wild Asian elephants migrate to the receding grassy banks of Minneriya—socializing, bathing calves, and grazing side by side.',
      },
      {
        era: 'Year-Round • Cultural Triangle Corridor',
        title: 'Easy Pairing With Sigiriya',
        body: 'Because herds move freely between Minneriya, Kaudulla, and Hurulu Eco Park depending on water levels, a savvy local guide always knows which park holds the largest herds that week.',
      },
    ],
    wonders: [
      {
        title: 'The Great Elephant Gathering',
        subtitle: 'Hundreds of Wild Asian Elephants',
        detail:
          'Watch multi-generational elephant matriarchs, playful baby calves, and lone tuskers grazing peacefully against golden lake horizons.',
        didYouKnow:
          'Lonely Planet named Minneriya’s Elephant Gathering one of the top wildlife wonders of the world.',
      },
      {
        title: 'Lakeside Birdlife & Spotted Deer',
        subtitle: 'Pelicans, Eagles & Sambar',
        detail:
          'Alongside elephants, the ancient lake attracts flocks of spot-billed pelicans, painted storks, white-bellied sea eagles, and Sri Lankan spotted deer.',
        didYouKnow:
          'Grey langurs and purple-faced leaf monkeys often leap through the dry-zone canopy right along the entry track.',
      },
      {
        title: 'Smart Park Switching (Minneriya vs. Kaudulla)',
        subtitle: 'Local Insider Advantage',
        detail:
          'Elephants follow fresh grass across a connected corridor—your local guide checks morning ranger reports to take you to the exact park with the biggest herds.',
        didYouKnow:
          'This flexibility means you get incredible elephant sightings almost every month of the year, not just peak season.',
      },
    ],
    beforeYouGo: {
      ticketInfo: 'Park entry + private 4x4 safari jeep (~$60–$85 USD total per person)',
      difficulty: 'Easy • Relaxed 3.5-hour open-air 4x4 jeep drive',
      dressAndPack: 'Binoculars, wide-angle & zoom camera, light breathable clothing',
      driveTimes: 'Sigiriya: 30 mins • Dambulla: 45 mins • Polonnaruwa: 40 mins',
      bestSeason: 'Peak "Gathering" Jul–Oct; great sightings year-round via Kaudulla/Hurulu',
    },
    doList: [
      'Book the afternoon 2:30 PM safari—elephants stay in forest shade during mornings and emerge by the lake in late afternoon.',
      'Pair Sigiriya morning climb + Minneriya afternoon safari on the exact same day.',
      'Let your local guide check whether Minneriya or neighboring Kaudulla has more herds that day.',
    ],
    avoidList: [
      'Avoid morning safaris here—sightings are significantly lower than the 2:30 PM – 6:00 PM window.',
      'Never feed elephants along the highway—it endangers both animals and motorists.',
    ],
    dayPlan: [
      {
        time: '02:00 PM',
        title: 'Private 4x4 Jeep Pickup in Sigiriya',
        note: 'Short 30-minute scenic drive through rural villages to the national park gate.',
      },
      {
        time: '03:00 PM',
        title: 'Lakeshore Elephant Viewing',
        note: 'Watch family herds emerge from the forest to bathe and graze along the ancient reservoir.',
      },
      {
        time: '05:45 PM',
        title: 'Golden Hour Silhouettes & Return',
        note: 'Capture warm sunset silhouettes across the water before returning to your Sigiriya hotel.',
      },
    ],
    image: DESTINATION_IMAGES.minneriya,
    gallery: [
      {
        url: DESTINATION_IMAGES.minneriya,
        caption: 'Wild Asian elephants grazing beside Minneriya’s ancient lake at golden hour',
      },
      {
        url: DESTINATION_IMAGES.sigiriya,
        caption: 'Sigiriya Lion Rock located just 30 minutes away for an ideal day pairing',
      },
    ],
    quickFacts: {
      unesco: false,
      bestTimeOfDay: '2:30 PM – 6:00 PM (herds emerge to drink)',
      durationNeeded: '3.5-hour afternoon jeep safari',
      elevationOrType: '88.9 km² Elephant Sanctuary',
    },
    localTip:
      'Pair a morning climb of Sigiriya Rock with a 2:30 PM Minneriya safari—afternoon light and elephant sightings are far better than morning.',
    relatedTourIds: [4],
  },
  {
    id: 12,
    slug: 'trincomalee',
    name: 'Trincomalee',
    subtitle: 'Turquoise Lagoons, Coral Reefs & Cliff Temples',
    category: 'beaches',
    region: 'East Coast',
    description:
      'Blessed with one of the world’s finest natural deep-water harbors, Trincomalee shines from May to September with powder-soft Nilaveli Beach, coral-reef snorkeling at Pigeon Island, and dramatic cliffside Koneswaram Temple.',
    pullQuote:
      'Calm turquoise water, coral reefs teeming with sea turtles, and a 2,000-year-old temple perched high above sapphire cliffs.',
    history:
      'Prized by ancient navigators and maritime empires alike, Trincomalee blends sacred Tamil Hindu heritage atop Swami Rock with serene, family-friendly East Coast beaches.',
    storyChapters: [
      {
        era: 'Ancient Maritime Port • Natural Harbor',
        title: 'Coveted Across Empires',
        body: 'Noted in logs by Marco Polo and prized by Portuguese, Dutch, French, and British fleets, Trincomalee’s sheltered bay is one of the deepest natural harbors on Earth.',
      },
      {
        era: '2,000+ Years • Thirukoneswaram',
        title: 'The Temple of a Thousand Pillars',
        body: 'Standing dramatically atop sheer Swami Rock, colorful Koneswaram Temple has drawn Hindu pilgrims for over two millennia—surrounded by friendly spotted deer roaming Fort Frederick.',
      },
      {
        era: 'May – September • Calm Lagoon Paradise',
        title: 'Best Family & Snorkeling Beach in Summer',
        body: 'Unlike big surf breaks further south, Nilaveli and Uppuveli stay glass-calm all summer—ideal for swimming, kids, and short boat rides to Pigeon Island’s coral sanctuary.',
      },
    ],
    wonders: [
      {
        title: 'Pigeon Island National Park',
        subtitle: 'Coral Reefs, Turtles & Reef Sharks',
        detail:
          'A 10-minute boat ride off Nilaveli Beach brings you to crystalline coral gardens inhabited by hawksbill sea turtles and harmless blacktip reef sharks.',
        didYouKnow:
          'Pigeon Island is one of only two marine national parks in Sri Lanka—housing over 100 species of coral and 300 reef fish.',
      },
      {
        title: 'Koneswaram Temple & Swami Rock',
        subtitle: 'Sacred Cliffside Sanctuary',
        detail:
          'Walk through historic Fort Frederick past grazing spotted deer up to this vibrant cliffside temple plunging 130 meters into deep blue water.',
        didYouKnow:
          'From March to August, blue whales and spinner dolphins are occasionally spotted right from the Swami Rock lookout.',
      },
      {
        title: 'Nilaveli & Uppuveli Beaches',
        subtitle: 'Miles of Calm White Sand',
        detail:
          'Unwind along wide, uncrowded pale-gold shores with gentle turquoise water, fresh grilled lagoon prawns, and peaceful sunrises.',
        didYouKnow:
          'Trincomalee is only 2 hours from Sigiriya—making it the easiest beach escape after exploring the Cultural Triangle in summer.',
      },
    ],
    beforeYouGo: {
      ticketInfo: 'Beaches & temple free; Pigeon Island boat + park ticket ~$35–$45 USD',
      difficulty: 'Easy • Calm swimming & beginner-friendly reef snorkeling',
      dressAndPack: 'Swimwear, reef-safe sunscreen, snorkel mask & modest temple wrap for Koneswaram',
      driveTimes: 'Sigiriya: 2 hrs • Polonnaruwa: 2.25 hrs • Kandy: 4.5 hrs',
      bestSeason: 'Peak sunshine May–Sep (wettest Nov–Jan)',
    },
    doList: [
      'Take the 8:30 AM boat to Pigeon Island for the clearest water and calmest snorkeling.',
      'Pair Sigiriya + Trincomalee (only a 2-hour drive!) if traveling between May and September.',
      'Visit Koneswaram Temple at 5:00 PM when light glows across Swami Rock and deer roam the fort.',
    ],
    avoidList: [
      'Never stand on or touch living coral at Pigeon Island—wear a life vest if needed to float effortlessly.',
      'Avoid booking beach days here in November–December during the northeast monsoon.',
    ],
    dayPlan: [
      {
        time: '08:30 AM',
        title: 'Snorkeling Boat to Pigeon Island',
        note: 'Swim alongside sea turtles and colorful reef fish in crystal-clear coral shallows.',
      },
      {
        time: '01:00 PM',
        title: 'Beachfront Seafood on Nilaveli',
        note: 'Relax under palm shade with fresh lime soda and East Coast grilled seafood.',
      },
      {
        time: '05:00 PM',
        title: 'Fort Frederick & Koneswaram Temple',
        note: 'Walk among spotted deer up to Swami Rock for breathtaking sunset views over the harbor.',
      },
    ],
    image: DESTINATION_IMAGES.trincomalee,
    gallery: [
      {
        url: DESTINATION_IMAGES.trincomalee,
        caption: 'Crystal-clear turquoise lagoon and white sand at Nilaveli & Pigeon Island',
      },
      {
        url: DESTINATION_IMAGES.arugamBay,
        caption: 'Golden surf coastline further south along Sri Lanka’s sunny East Coast',
      },
    ],
    quickFacts: {
      unesco: false,
      bestTimeOfDay: '8:30 AM Pigeon Island boat & 5:00 PM Swami Rock',
      durationNeeded: '2 – 3 days',
      elevationOrType: 'East Coast Harbor & Reefs (Best May–Sep)',
    },
    localTip:
      'Take an early morning boat to Pigeon Island National Park for crystal-clear reef visibility with blacktip reef sharks and sea turtles.',
    relatedTourIds: [4],
  },
];

export const top10Destinations = destinations.slice(0, 10);

export const getDestinationBySlug = (slug) =>
  destinations.find((dest) => dest.slug === slug);
