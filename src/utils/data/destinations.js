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
    subtitle: 'The Ancient 8th Wonder',
    category: 'history-culture',
    region: 'Sigiriya',
    description:
      "Rising dramatically from the central plains, the enigmatic rocky outcrop of Sigiriya is perhaps Sri Lanka's single most dramatic sight. Reaching the flat-topped summit involves climbing stairs attached to sheer rock walls, rewarding you with palace ruins and panoramic jungle views.",
    history:
      "In the late 5th century AD, King Kashyapa seized the throne from his father and built a sky palace atop this 200-meter volcanic rock column—both as an impregnable fortress and a royal pleasure city. Visitors walk through symmetrical hydraulic Water Gardens that still spout fountains in the rainy season, past vibrant 1,500-year-old frescoes of celestial maidens and the polished Mirror Wall, before ascending between colossal carved Lion's Paws to the summit citadel. After Kashyapa's defeat in 495 AD, the rock returned to Buddhist monks as a quiet monastery until the jungle reclaimed it for centuries.",
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Sigiriya_%28141688197%29.jpeg/1280px-Sigiriya_%28141688197%29.jpeg',
    gallery: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Sigiriya_%28141688197%29.jpeg/1280px-Sigiriya_%28141688197%29.jpeg',
        caption: 'Lion Rock rising 200 meters above the central jungle plains',
      },
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Polonnaruwa_01.jpg/800px-Polonnaruwa_01.jpg',
        caption: 'Ancient royal stonework across Sri Lanka’s Cultural Triangle',
      },
    ],
    quickFacts: {
      unesco: true,
      bestTimeOfDay: '7:00 AM (beat the heat & crowds)',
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
    subtitle: 'Misty Mountain Magic',
    category: 'hill-country',
    region: 'Ella',
    description:
      'A laid-back village in the hill country surrounded by emerald tea plantations and cascading waterfalls. The iconic Nine Arches Bridge, built entirely without steel during the British colonial period, is a marvel of engineering set against lush green jungle.',
    history:
      'Perched in the Uva Highlands, Ella grew from a sleepy railway stop into Sri Lanka’s favorite mountain sanctuary. Local legend ties Ravana’s Cave and Ravana Falls to the epic Ramayana, where King Ravana is said to have hidden Princess Sita. During World War I, when steel shipments for the Demodara bridge were diverted to Europe, local master builder P. K. Appuhamy stepped forward to construct the Nine Arches Bridge purely from brick, stone, and cement—still carrying the famous blue hill-country trains a century later.',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Nine_Arches_Bridge%2C_Demodara.jpg/1280px-Nine_Arches_Bridge%2C_Demodara.jpg',
    gallery: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Nine_Arches_Bridge%2C_Demodara.jpg/1280px-Nine_Arches_Bridge%2C_Demodara.jpg',
        caption: 'The stone-and-brick Nine Arches Bridge framed by tea hills',
      },
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Tea_plantation_in_Nuwara_Eliya.jpg/800px-Tea_plantation_in_Nuwara_Eliya.jpg',
        caption: 'Rolling highland tea estates surrounding the Ella valley',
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
    subtitle: 'The Leopard Kingdom',
    category: 'wildlife',
    region: 'Yala',
    description:
      'Famous for having one of the highest leopard densities in the world, Yala offers an unforgettable wildlife safari experience. Beyond leopards, the park is home to elephants, crocodiles, sloth bears, and rich birdlife across its dry plains and coastal lagoons.',
    history:
      'Long before Yala became a wildlife sanctuary in 1900 and a national park in 1938, its scrub jungles were the thriving heart of the ancient Ruhuna Kingdom. Hidden inside the park are centuries-old monastic rock caves like Sithulpawwa and ancient irrigation tanks that still sustain wild herds today. Where thorny dry forest meets wild Indian Ocean dunes, Yala protects the endemic Sri Lankan leopard (Panthera pardus kotiya) alongside herds of Asian elephants and shaggy sloth bears.',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Yala_Beach.jpg/1280px-Yala_Beach.jpg',
    gallery: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Yala_Beach.jpg/1280px-Yala_Beach.jpg',
        caption: 'Wild Indian Ocean coastline bordering Yala National Park',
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
    subtitle: 'Whale Watching & Sunsets',
    category: 'beaches',
    region: 'Galle & Mirissa',
    description:
      'A crescent-shaped slice of paradise on the southern coast. Mirissa is globally renowned for seasonal blue whale watching tours, beginner-friendly surf breaks, and palm-fringed Secret Beach, coming alive at sunset with fresh beachfront seafood.',
    history:
      'Once a quiet southern fishing cove with traditional stilt fishermen and wooden outrigger boats, Mirissa sits just off Sri Lanka’s narrow continental shelf. Because deep ocean trenches drop off only a few miles from shore, migrating blue whales and sperm whales pass remarkably close to Mirissa Harbor between November and April. Today, Coconut Tree Hill and Parrot Rock have made it one of the most photographed coastal viewpoints in Asia.',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Mirissa_Beach.jpg/1280px-Mirissa_Beach.jpg',
    gallery: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Mirissa_Beach.jpg/1280px-Mirissa_Beach.jpg',
        caption: 'Golden crescent shoreline and turquoise bay at Mirissa',
      },
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Bentota_beach.jpg/800px-Bentota_beach.jpg',
        caption: 'Calm palm-lined southern beaches during the dry season',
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
    subtitle: 'The Cultural Capital',
    category: 'history-culture',
    region: 'Kandy',
    description:
      'The last capital of Sri Lanka’s ancient kings, Kandy is nestled among misty hills around a serene central lake. It houses the revered Temple of the Sacred Tooth Relic (Sri Dalada Maligawa) and the lush Royal Botanical Gardens of Peradeniya.',
    history:
      'Protected by rugged mountain passes, the Kingdom of Kandy resisted Portuguese and Dutch colonizers for over 200 years until 1815, preserving traditional Kandyan drumming, dance, woodcarving, and temple rituals. At the heart of the city stands the golden-roofed Sri Dalada Maligawa, housing the Sacred Tooth Relic of the Buddha—historically believed to confer legitimate sovereignty over the island. Every evening, ceremonial drums echo across Kandy Lake during the sacred Thevava offering.',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/SL_Kandy_asv2020-01_img33_Sacred_Tooth_Temple.jpg/1280px-SL_Kandy_asv2020-01_img33_Sacred_Tooth_Temple.jpg',
    gallery: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/SL_Kandy_asv2020-01_img33_Sacred_Tooth_Temple.jpg/1280px-SL_Kandy_asv2020-01_img33_Sacred_Tooth_Temple.jpg',
        caption: 'Temple of the Sacred Tooth Relic overlooking Kandy Lake',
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
    subtitle: 'Colonial Charm by the Sea',
    category: 'history-culture',
    region: 'Galle & Mirissa',
    description:
      'A living UNESCO World Heritage fortress built first by the Portuguese and extensively fortified by the Dutch. Today, its cobblestone lanes are lined with boutique galleries, spice shops, cafes, and restored colonial villas overlooking the Indian Ocean.',
    history:
      'For over two millennia, Galle was a key maritime spice port welcoming Arab, Persian, Chinese, and European traders. In 1588 the Portuguese erected a coastal fort, which the Dutch captured in 1640 and expanded with massive coral-and-granite bastions, an underground sewage system flushed by ocean tides, and a grid of charming streets. Remarkably, the 400-year-old walls stood firm against the 2004 Indian Ocean tsunami, sheltering the historic town inside.',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Galle_Fort.jpg/1280px-Galle_Fort.jpg',
    gallery: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Galle_Fort.jpg/1280px-Galle_Fort.jpg',
        caption: 'Historic Dutch ramparts overlooking the Indian Ocean',
      },
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Galle_lighthouse.jpg/800px-Galle_lighthouse.jpg',
        caption: 'Iconic white Galle Lighthouse along the southern bastion',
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
    subtitle: 'Little England in the Clouds',
    category: 'hill-country',
    region: 'Nuwara Eliya',
    description:
      'Often called "Little England", Nuwara Eliya is the cool-climate capital of Ceylon Tea. Colonial-era bungalows, manicured rose gardens, misty lakes, and undulating hills of bright green tea bushes create a refreshing highland escape.',
    history:
      'Discovered by British officers on an elephant-hunting expedition in 1819, Nuwara Eliya became the cool summer retreat for colonial governors escaping Colombo’s tropical heat. They built timbered cottages, a Victorian post office, a golf club, and racecourse—before Scottish planter James Taylor pioneered Ceylon Tea in the 1860s. Today, the surrounding high-grown estates produce some of the finest fragrant loose-leaf tea in the world.',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/NuwaraEliya_from_top.jpg/1280px-NuwaraEliya_from_top.jpg',
    gallery: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/NuwaraEliya_from_top.jpg/1280px-NuwaraEliya_from_top.jpg',
        caption: 'Panoramic view across Nuwara Eliya’s highland valley',
      },
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Tea_plantation_in_Nuwara_Eliya.jpg/800px-Tea_plantation_in_Nuwara_Eliya.jpg',
        caption: 'Emerald-green Ceylon Tea estates carpeting the hills',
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
    subtitle: 'Ancient Royal Ruins & Temples',
    category: 'history-culture',
    region: 'Polonnaruwa',
    description:
      'The second ancient capital of Sri Lanka, Polonnaruwa is one of the best-preserved archaeological cities in South Asia—featuring towering granite Buddha statues, royal audience halls, and vast man-made lakes.',
    history:
      'Flourishing in the 11th and 12th centuries under great monarchs like Vijayabahu I and Parakramabahu the Great, Polonnaruwa was an engineering masterpiece. Parakramabahu famously declared that not a single drop of rainwater should reach the ocean without serving the people—building the massive Parakrama Samudra ("Sea of Parakrama") reservoir. The crowning jewel of the ruins is Gal Vihara, where four serene Buddha figures were sculpted from a single granite cliff face.',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Polonnaruwa_01.jpg/1280px-Polonnaruwa_01.jpg',
    gallery: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Polonnaruwa_01.jpg/1280px-Polonnaruwa_01.jpg',
        caption: 'Ancient stone temples and carved pavilions of Polonnaruwa',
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
    subtitle: 'The Golden Cave Sanctuary',
    category: 'history-culture',
    region: 'Sigiriya',
    description:
      'The largest and best-preserved cave temple complex in Sri Lanka. Towering 160 meters above the plains, its five painted sanctuaries hold over 150 Buddha statues and 2,100 square meters of intricate ceiling murals.',
    history:
      'In the 1st century BC, King Valagamba took refuge in these natural granite caverns for 14 years while exiled from Anuradhapura. When he reclaimed his throne, he transformed the caves into a magnificent royal monastery. Over two thousand years of continuous worship, successive Kandyan kings added gilded statues and vibrant hand-painted murals depicting the Buddha’s life and Sri Lankan history across every inch of the curved stone ceilings.',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Dambulla-buddhastupa.jpg/1280px-Dambulla-buddhastupa.jpg',
    gallery: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Dambulla-buddhastupa.jpg/1280px-Dambulla-buddhastupa.jpg',
        caption: 'Golden Temple complex at the base of Dambulla rock',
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
    subtitle: 'The East Coast Surf Haven',
    category: 'beaches',
    region: 'East Coast',
    description:
      'Located on the sun-drenched East Coast, Arugam Bay is ranked among the top ten point-break surf destinations in the world—paired with laid-back beach cafes, lagoon safaris, and wild elephants in nearby Kumana National Park.',
    history:
      'Discovered by travelling surfers in the 1960s, this moon-shaped bay evolved from a remote fishing village into Sri Lanka’s premier summer beach escape. While the South and West coasts receive monsoon rains from May to September, Arugam Bay enjoys dry blue skies, warm water, and consistent right-hand reef swells at Main Point, Peanut Farm, and Whiskey Point.',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Beach_of_Arugam_Bay.jpg/1280px-Beach_of_Arugam_Bay.jpg',
    gallery: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Beach_of_Arugam_Bay.jpg/1280px-Beach_of_Arugam_Bay.jpg',
        caption: 'Wide golden sands and surf breaks along Arugam Bay',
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
      'Just 30 minutes from Sigiriya, Minneriya National Park surrounds an ancient reservoir that hosts the largest seasonal congregation of wild Asian elephants on Earth—with hundreds of elephants grazing together on the lush lakeside plains.',
    history:
      'Built in the 3rd century AD by King Mahasen, the Minneriya Tank is a colossal ancient reservoir that still irrigates the dry zone today. Every dry season between July and October, as smaller jungle waterholes evaporate, up to 300 wild Asian elephants migrate across the Cultural Triangle to the receding grassy shores of Minneriya—a wildlife spectacle known globally as "The Gathering".',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Sigiriya_%28141688197%29.jpeg/1280px-Sigiriya_%28141688197%29.jpeg',
    gallery: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Sigiriya_%28141688197%29.jpeg/1280px-Sigiriya_%28141688197%29.jpeg',
        caption: 'Cultural Triangle plains linking Sigiriya and Minneriya',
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
    subtitle: 'Turquoise Lagoons & Coral Reefs',
    category: 'beaches',
    region: 'East Coast',
    description:
      'Boasting one of the finest natural deep-water harbors in the world, Trincomalee shines from May to September with calm, crystal-clear beaches at Nilaveli and Uppuveli, vibrant reef snorkeling at Pigeon Island, and cliffside Koneswaram Temple.',
    history:
      'Revered in ancient maritime logs from Marco Polo to Admiral Nelson, Trincomalee’s strategic harbor made it a coveted prize for Portuguese, Dutch, French, and British fleets. High atop Swami Rock sits the colorful Thirukoneswaram Hindu temple, whose sacred history stretches back over 2,000 years above plunging sapphire cliffs where blue whales and spinner dolphins glide below.',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Bentota_beach.jpg/1280px-Bentota_beach.jpg',
    gallery: [
      {
        url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Bentota_beach.jpg/1280px-Bentota_beach.jpg',
        caption: 'Calm turquoise waters ideal for swimming and snorkeling',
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
