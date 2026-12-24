export const bookableExperiences = [
  {
    id: 'madu-river',
    label: 'Madu River Mangrove & Cinnamon Island Boat',
    seasonTag: 'Year-Round',
  },
  {
    id: 'kosgoda-turtles',
    label: 'Kosgoda Sea Turtle Hatchery',
    seasonTag: 'Year-Round',
  },
  {
    id: 'moonstone-mines',
    label: 'Meetiyagoda Moonstone Mines',
    seasonTag: 'Year-Round',
  },
  {
    id: 'kitulgala-rafting',
    label: 'Kitulgala White-Water Rafting',
    seasonTag: 'Year-Round',
  },
  {
    id: 'matale-spices',
    label: 'Matale Spice & Herbal Garden',
    seasonTag: 'Year-Round',
  },
  {
    id: 'mirissa-whales-dolphins',
    label: 'Mirissa Whale & Dolphin Watching',
    seasonTag: 'Dec–Apr Peak',
  },
  {
    id: 'pigeon-island-trinco',
    label: 'Pigeon Island Snorkeling & Trinco Dolphin/Whale Boat',
    seasonTag: 'May–Sep Peak',
  },
  {
    id: 'wildlife-safari',
    label: 'Yala / Minneriya 4x4 Wildlife Safari',
    seasonTag: 'Year-Round',
  },
  {
    id: 'blue-train',
    label: 'Kandy–Ella Scenic Blue Train',
    seasonTag: 'Year-Round',
  },
];

export const tripVibes = [
  {
    id: 'relaxed',
    label: 'Relaxed',
    subtitle: 'Slow mornings, scenic cafes & unhurried beach time',
  },
  {
    id: 'adventure',
    label: 'Adventure',
    subtitle: 'Kitulgala rafting, sunrise hikes, surf & big-cat safaris',
  },
  {
    id: 'culture',
    label: 'Culture & Local Life',
    subtitle: 'Temples, moonstone mines, spice gardens & village crafts',
  },
  {
    id: 'family',
    label: 'Family',
    subtitle: 'Gentle wildlife, turtle hatcheries, train & calm bays',
  },
];

export const routeBlueprints = [
  {
    id: '5-day',
    days: 5,
    title: 'The Cultural & Misty Highlands Sprint',
    summary:
      'Ideal for shorter holidays or stopovers: choose between ancient fortresses + misty tea hills OR a wildlife safari + sunny beach escape with effortless on-the-way stops.',
    stops: [
      {
        place: 'Colombo Airport (CMB)',
        placeSlug: null,
        driveTimeFromPrev: 'Start',
        highlight: 'Private meet-and-greet & smooth highway drive north',
        onTheWayStops: [],
      },
      {
        place: 'Sigiriya & Dambulla',
        placeSlug: 'sigiriya',
        driveTimeFromPrev: '3.5 hrs',
        highlight: '7:00 AM Lion Rock climb & afternoon Minneriya elephant safari',
        onTheWayStops: ['Dambulla Cave Temple', 'Traditional Village Lunch'],
      },
      {
        place: 'Kandy',
        placeSlug: 'kandy',
        driveTimeFromPrev: '2.5 hrs',
        highlight: 'Evening Temple of the Sacred Tooth drumming ceremony',
        onTheWayStops: ['Matale Spice & Herbal Garden', 'Aluvihare Rock Temple'],
      },
      {
        place: 'Nuwara Eliya',
        placeSlug: 'nuwara-eliya',
        driveTimeFromPrev: '2.5 hrs',
        highlight: 'Working Ceylon tea factory & cool colonial highlands',
        onTheWayStops: ['Ramboda Waterfall', 'Ceylon Tea Plucking & Tasting'],
      },
      {
        place: 'Ella & Nine Arches',
        placeSlug: 'ella',
        driveTimeFromPrev: '2.5 hrs (Blue Train)',
        highlight: 'Iconic Nanu Oya–Ella train ride & Little Adam’s Peak',
        onTheWayStops: ['Ravana Falls'],
      },
      {
        place: 'Colombo Airport (CMB)',
        placeSlug: null,
        driveTimeFromPrev: '4.5 hrs (via Kitulgala or Expressway)',
        highlight: 'Relaxed final transfer with optional rainforest break',
        onTheWayStops: ['Kitulgala White-Water Rafting (optional adventure stop)'],
      },
    ],
    options: [
      {
        optionId: '5-day-highlands',
        label: 'Route A: Culture & Misty Highlands',
        tagline: 'Best for first-timers who love history, tea hills, Kitulgala & the blue train',
        summary:
          'Combine Lion Rock, sacred Kandy, Ceylon tea plantations, and the scenic Nanu Oya–Ella blue train—with zero-detour stops along the road so you never feel rushed.',
        stops: [
          {
            place: 'Colombo Airport (CMB)',
            placeSlug: null,
            driveTimeFromPrev: 'Start',
            highlight: 'Private meet-and-greet & smooth drive north',
            onTheWayStops: [],
          },
          {
            place: 'Sigiriya & Dambulla',
            placeSlug: 'sigiriya',
            driveTimeFromPrev: '3.5 hrs',
            highlight: '7:00 AM Lion Rock climb & afternoon Minneriya elephant safari',
            onTheWayStops: ['Dambulla Cave Temple', 'Hiriwadunna Village Tour'],
          },
          {
            place: 'Kandy',
            placeSlug: 'kandy',
            driveTimeFromPrev: '2.5 hrs',
            highlight: 'Evening Temple of the Sacred Tooth drumming ceremony',
            onTheWayStops: ['Matale Spice Garden', 'Batik & Woodcarving Workshop'],
          },
          {
            place: 'Nuwara Eliya',
            placeSlug: 'nuwara-eliya',
            driveTimeFromPrev: '2.5 hrs',
            highlight: 'Working Ceylon tea factory & cool colonial highlands',
            onTheWayStops: ['Ramboda Falls', 'Ceylon Tea Estate Tasting'],
          },
          {
            place: 'Ella & Nine Arches',
            placeSlug: 'ella',
            driveTimeFromPrev: '2.5 hrs (Blue Train)',
            highlight: 'Iconic Nanu Oya–Ella train ride & Little Adam’s Peak',
            onTheWayStops: ['Nine Arches Viewpoint', 'Ravana Falls'],
          },
          {
            place: 'Colombo Airport (CMB)',
            placeSlug: null,
            driveTimeFromPrev: '4.5 hrs',
            highlight: 'Smooth return via scenic Kitulgala rainforest or Expressway',
            onTheWayStops: ['Kitulgala White-Water Rafting & Kelani River'],
          },
        ],
        eastCoastStops: null,
        recommendedTourId: 3,
      },
      {
        optionId: '5-day-safari-beach',
        label: 'Route B: Wildlife, Moonstones & Golden Coast',
        tagline: 'Short easy drives combining safaris, Galle moonstones & sunny beaches',
        summary:
          'Skip long mountain drives and enjoy thrilling wildlife safaris, Meetiyagoda Moonstone Mines, turtle conservation, and sunny beaches matched to your month.',
        stops: [
          {
            place: 'Colombo Airport (CMB)',
            placeSlug: null,
            driveTimeFromPrev: 'Start',
            highlight: 'Direct expressway cruise to the sunny southern coast',
            onTheWayStops: ['Madu River Mangrove Boat Safari', 'Kosgoda Sea Turtle Hatchery'],
          },
          {
            place: 'Galle Fort',
            placeSlug: 'galle-fort',
            driveTimeFromPrev: '2 hrs (Expressway)',
            highlight: 'UNESCO cobblestone streets, lighthouse & sunset rampart walk',
            onTheWayStops: ['Meetiyagoda Moonstone Mines (30 mins north of Galle)'],
          },
          {
            place: 'Mirissa Beach',
            placeSlug: 'mirissa',
            driveTimeFromPrev: '45 mins',
            highlight: '2 nights: Blue whale & dolphin watching, Coconut Tree Hill & seafood',
            onTheWayStops: ['Koggala Stilt Fishermen', 'Weligama Surf Bay'],
          },
          {
            place: 'Yala National Park',
            placeSlug: 'yala',
            driveTimeFromPrev: '2.5 hrs',
            highlight: 'Dawn 4x4 jeep safari tracking wild Sri Lankan leopards',
            onTheWayStops: ['Hummanaya Blow Hole'],
          },
          {
            place: 'Colombo Airport (CMB)',
            placeSlug: null,
            driveTimeFromPrev: '3.5 hrs (Expressway)',
            highlight: 'Smooth highway return straight to the airport',
            onTheWayStops: [],
          },
        ],
        eastCoastStops: [
          {
            place: 'Colombo Airport (CMB)',
            placeSlug: null,
            driveTimeFromPrev: 'Start',
            highlight: 'Private transfer north into the dry-zone sunshine',
            onTheWayStops: ['Dambulla Golden Cave Temple'],
          },
          {
            place: 'Sigiriya & Minneriya',
            placeSlug: 'minneriya',
            driveTimeFromPrev: '3.5 hrs',
            highlight: 'Lion Rock sunrise + afternoon wild elephant gathering safari',
            onTheWayStops: ['Pidurangala Viewpoint'],
          },
          {
            place: 'Trincomalee (Nilaveli & Pigeon Island)',
            placeSlug: 'trincomalee',
            driveTimeFromPrev: '2 hrs',
            highlight: '2–3 nights: Pigeon Island coral snorkeling, dolphin & whale boat, Marble Beach & Koneswaram Temple',
            onTheWayStops: ['Pigeon Island National Park', 'Trinco Dolphin & Whale Boat', 'Kanniya Hot Springs'],
          },
          {
            place: 'Colombo Airport (CMB)',
            placeSlug: null,
            driveTimeFromPrev: '5 hrs',
            highlight: 'Direct private return via Dambulla & Kurunegala',
            onTheWayStops: [],
          },
        ],
        recommendedTourId: 2,
      },
    ],
    mistakeWarning: {
      wrongRoute: 'Airport → Ella → Sigiriya → Kandy',
      explanation:
        'Jumping straight to Ella first forces you to cross steep mountain roads twice, wasting 7+ hours backtracking. Always go North (Sigiriya) → Center (Kandy) → Highlands (Ella).',
    },
    vibeNotes: {
      relaxed:
        'Skip Horton Plains and spend an extra slow morning at a Nuwara Eliya tea estate or beachfront cafe.',
      adventure:
        'Add Kitulgala white-water rafting on the Kelani River plus a 5:30 AM Pidurangala sunrise hike.',
      culture:
        'Visit Matale spice gardens, Kandyan woodcarving artisans, and Meetiyagoda Moonstone Mines along your route.',
      family:
        'Kids love the Madu River boat safari, Kosgoda Sea Turtle Hatchery, Minneriya elephants, and the short scenic train ride.',
    },
    eastCoastSwapNote:
      'Visiting May–Sep? Route B automatically switches from Mirissa to sunny Trincomalee (only 2 hours from Sigiriya!).',
    recommendedTourId: 3,
  },
  {
    id: '7-day',
    days: 7,
    title: 'The Classic Island Loop (Most Popular)',
    summary:
      'Sri Lanka’s gold-standard clockwise loop: ancient fortresses, misty tea country, leopard safari, and sunny beaches—with effortless en-route stops and zero backtracking.',
    stops: [
      {
        place: 'Colombo Airport (CMB)',
        placeSlug: null,
        driveTimeFromPrev: 'Start',
        highlight: 'Direct private transfer to the Cultural Triangle',
        onTheWayStops: [],
      },
      {
        place: 'Sigiriya & Minneriya',
        placeSlug: 'sigiriya',
        driveTimeFromPrev: '3.5 hrs',
        highlight: 'Dambulla Caves, Lion Rock sunrise & wild elephant safari',
        onTheWayStops: ['Dambulla Cave Temple'],
      },
      {
        place: 'Kandy',
        placeSlug: 'kandy',
        driveTimeFromPrev: '2.5 hrs',
        highlight: 'Spice gardens en route & Sacred Tooth Relic ceremony',
        onTheWayStops: ['Matale Spice Garden', 'Peradeniya Botanical Gardens'],
      },
      {
        place: 'Ella (via Blue Train)',
        placeSlug: 'ella',
        driveTimeFromPrev: '4 hrs (or Nanu Oya Train)',
        highlight: 'Ceylon tea tasting, Nine Arches Bridge & mountain views',
        onTheWayStops: ['Ramboda Falls', 'Working Ceylon Tea Factory'],
      },
      {
        place: 'Yala National Park',
        placeSlug: 'yala',
        driveTimeFromPrev: '2.5 hrs',
        highlight: 'Dawn or afternoon 4x4 jeep safari for wild leopards',
        onTheWayStops: ['Ravana Falls', 'Buduruwagala Rock Statues'],
      },
      {
        place: 'Mirissa & Galle Fort',
        placeSlug: 'mirissa',
        driveTimeFromPrev: '2.5 hrs',
        highlight: 'Golden South Coast beaches, whales & UNESCO Dutch Fort',
        onTheWayStops: ['Koggala Stilt Fishermen', 'Meetiyagoda Moonstone Mines'],
      },
      {
        place: 'Colombo Airport (CMB)',
        placeSlug: null,
        driveTimeFromPrev: '2 hrs (Expressway)',
        highlight: 'Effortless 2-hour highway transfer straight from Galle',
        onTheWayStops: ['Madu River Mangrove & Cinnamon Island Safari', 'Kosgoda Turtle Hatchery'],
      },
    ],
    options: [
      {
        optionId: '7-day-classic',
        label: 'Route A: Classic All-in-One Loop',
        tagline: 'Culture + Tea Hills + Wildlife Safari + Sunny Beach in 7 smooth days',
        summary:
          'Experience all 4 sides of Sri Lanka in one clockwise circle with effortless en-route gems—and automatic East Coast adaptation during May–Sep.',
        stops: [
          {
            place: 'Colombo Airport (CMB)',
            placeSlug: null,
            driveTimeFromPrev: 'Start',
            highlight: 'Direct private transfer to the Cultural Triangle',
            onTheWayStops: [],
          },
          {
            place: 'Sigiriya & Minneriya',
            placeSlug: 'sigiriya',
            driveTimeFromPrev: '3.5 hrs',
            highlight: 'Dambulla Caves, Lion Rock sunrise & wild elephant safari',
            onTheWayStops: ['Dambulla Cave Temple'],
          },
          {
            place: 'Kandy',
            placeSlug: 'kandy',
            driveTimeFromPrev: '2.5 hrs',
            highlight: 'Spice gardens en route & Sacred Tooth Relic ceremony',
            onTheWayStops: ['Matale Spice Garden', 'Gem & Batik Craft Visit'],
          },
          {
            place: 'Ella (via Blue Train)',
            placeSlug: 'ella',
            driveTimeFromPrev: '4 hrs (or Nanu Oya Train)',
            highlight: 'Ceylon tea tasting, Nine Arches Bridge & mountain views',
            onTheWayStops: ['Ramboda Waterfall', 'Ceylon Tea Factory'],
          },
          {
            place: 'Yala National Park',
            placeSlug: 'yala',
            driveTimeFromPrev: '2.5 hrs',
            highlight: 'Dawn or afternoon 4x4 jeep safari for wild leopards',
            onTheWayStops: ['Ravana Falls', 'Buduruwagala Ancient Rock Statues'],
          },
          {
            place: 'Mirissa & Galle Fort',
            placeSlug: 'mirissa',
            driveTimeFromPrev: '2.5 hrs',
            highlight: 'Golden South Coast beaches, whales & UNESCO Dutch Fort',
            onTheWayStops: ['Meetiyagoda Moonstone Mines', 'Koggala Stilt Fishermen'],
          },
          {
            place: 'Colombo Airport (CMB)',
            placeSlug: null,
            driveTimeFromPrev: '2 hrs (Expressway)',
            highlight: 'Effortless 2-hour highway transfer straight from Galle',
            onTheWayStops: ['Madu River Mangrove & Cinnamon Island Safari', 'Kosgoda Sea Turtle Hatchery'],
          },
        ],
        eastCoastStops: [
          {
            place: 'Colombo Airport (CMB)',
            placeSlug: null,
            driveTimeFromPrev: 'Start',
            highlight: 'Direct private transfer to the sunny Cultural Triangle',
            onTheWayStops: ['Dambulla Cave Temple'],
          },
          {
            place: 'Sigiriya & Minneriya',
            placeSlug: 'sigiriya',
            driveTimeFromPrev: '3.5 hrs',
            highlight: 'Lion Rock sunrise & Minneriya Great Elephant Gathering',
            onTheWayStops: ['Traditional Village Cooking Experience'],
          },
          {
            place: 'Trincomalee (Nilaveli & Pigeon Island)',
            placeSlug: 'trincomalee',
            driveTimeFromPrev: '2 hrs',
            highlight: '2 nights: Glass-calm East Coast snorkeling & coral reefs',
            onTheWayStops: ['Kanniya Hot Springs', 'Koneswaram Cliff Temple'],
          },
          {
            place: 'Kandy',
            placeSlug: 'kandy',
            driveTimeFromPrev: '4 hrs',
            highlight: 'Sacred Temple of the Tooth evening ceremony',
            onTheWayStops: ['Matale Spice & Herbal Garden'],
          },
          {
            place: 'Ella (via Blue Train)',
            placeSlug: 'ella',
            driveTimeFromPrev: '4 hrs (or Nanu Oya Train)',
            highlight: 'Tea country train ride & Nine Arches Bridge',
            onTheWayStops: ['Ramboda Falls', 'Ceylon Tea Estate'],
          },
          {
            place: 'Arugam Bay (or Yala Safari)',
            placeSlug: 'arugam-bay',
            driveTimeFromPrev: '3 hrs',
            highlight: 'Sunny East Coast surf vibes & lagoon elephant canoe tour',
            onTheWayStops: ['Ravana Falls', 'Pottuvil Mangrove Lagoon'],
          },
          {
            place: 'Colombo Airport (CMB)',
            placeSlug: null,
            driveTimeFromPrev: '5 hrs (Expressway)',
            highlight: 'Private return via southern expressway corridor',
            onTheWayStops: [],
          },
        ],
        recommendedTourId: 4,
      },
      {
        optionId: '7-day-relaxed-coast',
        label: 'Route B: Kitulgala, Tea Hills & Beach Escape',
        tagline: 'Slower pace with Kitulgala rafting, blue train, moonstones & 3 beach nights',
        summary:
          'Skip the northern plains to enjoy Kitulgala rainforest adventure, misty tea country, and 3 unhurried nights on Sri Lanka’s sunniest coast.',
        stops: [
          {
            place: 'Colombo Airport (CMB)',
            placeSlug: null,
            driveTimeFromPrev: 'Start',
            highlight: 'Scenic drive straight into the central rainforest & hills',
            onTheWayStops: ['Kitulgala White-Water Rafting (on the road to highlands!)'],
          },
          {
            place: 'Kandy',
            placeSlug: 'kandy',
            driveTimeFromPrev: '3 hrs',
            highlight: 'Botanical Gardens & evening Temple of the Tooth drums',
            onTheWayStops: ['Peradeniya Royal Botanical Gardens'],
          },
          {
            place: 'Nuwara Eliya & Ella (Blue Train)',
            placeSlug: 'ella',
            driveTimeFromPrev: '2.5 hrs + Scenic Train',
            highlight: '2 nights: Tea factory tasting, Nine Arches & mountain cafes',
            onTheWayStops: ['Ramboda Falls', 'Ravana Falls'],
          },
          {
            place: 'Mirissa Beach',
            placeSlug: 'mirissa',
            driveTimeFromPrev: '3.5 hrs',
            highlight: '2 nights: Whale watching, Secret Beach & sunset seafood',
            onTheWayStops: ['Koggala Stilt Fishermen'],
          },
          {
            place: 'Galle Fort → Airport',
            placeSlug: 'galle-fort',
            driveTimeFromPrev: '45 mins + 2 hrs Expressway',
            highlight: '1 night inside the UNESCO fort & easy 2-hour airport drop',
            onTheWayStops: ['Meetiyagoda Moonstone Mines', 'Madu River Boat Safari'],
          },
        ],
        eastCoastStops: [
          {
            place: 'Colombo Airport (CMB)',
            placeSlug: null,
            driveTimeFromPrev: 'Start',
            highlight: 'Scenic drive into the lush central rainforest',
            onTheWayStops: ['Kitulgala White-Water Rafting & Waterfalls'],
          },
          {
            place: 'Kandy',
            placeSlug: 'kandy',
            driveTimeFromPrev: '3 hrs',
            highlight: 'Botanical Gardens & evening Temple of the Tooth drums',
            onTheWayStops: ['Peradeniya Royal Botanical Gardens'],
          },
          {
            place: 'Ella (via Nanu Oya Blue Train)',
            placeSlug: 'ella',
            driveTimeFromPrev: '2.5 hrs + Scenic Train',
            highlight: '2 nights: Tea hills, Nine Arches Bridge & Little Adam’s Peak',
            onTheWayStops: ['Ceylon Tea Factory', 'Ravana Falls'],
          },
          {
            place: 'Arugam Bay',
            placeSlug: 'arugam-bay',
            driveTimeFromPrev: '3 hrs',
            highlight: '3 nights: Sunny summer surf bay, beach cafes & lagoon wildlife',
            onTheWayStops: ['Pottuvil Lagoon Elephant Canoe'],
          },
          {
            place: 'Colombo Airport (CMB)',
            placeSlug: null,
            driveTimeFromPrev: '5 hrs',
            highlight: 'Comfortable private transfer back to the airport',
            onTheWayStops: [],
          },
        ],
        recommendedTourId: 3,
      },
    ],
    mistakeWarning: {
      wrongRoute: 'Colombo → Galle → Ella → Sigiriya → Colombo',
      explanation:
        'Ending in Sigiriya leaves you a tiring 4-hour drive from the airport on flight day, and misses the fast 2-hour Southern Expressway from Galle to the airport.',
    },
    vibeNotes: {
      relaxed:
        'Choose Route B for two-night stays and 3 full beach nights so you fly home rested instead of rushed.',
      adventure:
        'Include Kitulgala white-water rafting, Ella Rock trek, dawn Yala leopard safari, and sunrise surf at Mirissa or Arugam Bay.',
      culture:
        'Explore Meetiyagoda Moonstone Mines near Galle, Matale spice gardens, Kandyan temple rituals, and Buduruwagala rock carvings.',
      family:
        'Keep driving legs under 3 hours—add Kosgoda Sea Turtle Hatchery and let your driver carry luggage while you ride the blue train.',
    },
    eastCoastSwapNote:
      'Visiting May–Sep? Your stops automatically switch to sunny Trincomalee & Arugam Bay so you stay in dry summer skies.',
    recommendedTourId: 4,
  },
  {
    id: '10-day',
    days: 10,
    title: 'The Grand Unhurried Sri Lanka Loop',
    summary:
      'The ultimate all-in-one pace: two nights in key towns, cycling through ancient Polonnaruwa, Kitulgala or double safaris, moonstone mines, and 3 beach days without fatigue.',
    stops: [
      {
        place: 'Colombo Airport (CMB)',
        placeSlug: null,
        driveTimeFromPrev: 'Start',
        highlight: 'Warm local welcome & drive to Cultural Triangle',
        onTheWayStops: [],
      },
      {
        place: 'Sigiriya, Dambulla & Polonnaruwa',
        placeSlug: 'polonnaruwa',
        driveTimeFromPrev: '3.5 hrs',
        highlight: '2 nights: Lion Rock, bicycle ruins tour & Minneriya elephants',
        onTheWayStops: ['Dambulla Cave Temple', 'Hiriwadunna Village Lunch'],
      },
      {
        place: 'Kandy',
        placeSlug: 'kandy',
        driveTimeFromPrev: '2.5 hrs',
        highlight: 'Botanical Gardens, Kandy Lake & evening temple drums',
        onTheWayStops: ['Matale Spice Garden', 'Traditional Woodcarving'],
      },
      {
        place: 'Nuwara Eliya',
        placeSlug: 'nuwara-eliya',
        driveTimeFromPrev: '2.5 hrs',
        highlight: 'Tea plucking, colonial high tea & Horton Plains sunrise',
        onTheWayStops: ['Ramboda Falls', 'Ceylon Tea Estate'],
      },
      {
        place: 'Ella',
        placeSlug: 'ella',
        driveTimeFromPrev: '2.5 hrs (Blue Train)',
        highlight: '2 nights: Nine Arches Bridge, Little Adam’s Peak & cafes',
        onTheWayStops: ['Ravana Falls'],
      },
      {
        place: 'Yala National Park',
        placeSlug: 'yala',
        driveTimeFromPrev: '2.5 hrs',
        highlight: 'Full-morning leopard, elephant & sloth bear safari',
        onTheWayStops: ['Buduruwagala Rock Statues'],
      },
      {
        place: 'Mirissa / South Coast',
        placeSlug: 'mirissa',
        driveTimeFromPrev: '2.5 hrs',
        highlight: '2–3 nights of whale watching, snorkeling & sunset dining',
        onTheWayStops: ['Koggala Stilt Fishermen'],
      },
      {
        place: 'Galle Fort → Airport',
        placeSlug: 'galle-fort',
        driveTimeFromPrev: '45 mins + 2 hrs Expressway',
        highlight: 'Final rampart sunset & seamless airport drop-off',
        onTheWayStops: ['Meetiyagoda Moonstone Mines', 'Kosgoda Turtle Hatchery', 'Madu River Safari'],
      },
    ],
    options: [
      {
        optionId: '10-day-grand',
        label: 'Route A: Grand Island Explorer',
        tagline: 'Every iconic highlight + moonstone mines & spice gardens at an easy pace',
        summary:
          'Cover Sri Lanka’s ancient kingdoms, misty highlands, two world-class wildlife parks, and 3 sunny beach nights with effortless on-the-way cultural stops.',
        stops: [
          {
            place: 'Colombo Airport (CMB)',
            placeSlug: null,
            driveTimeFromPrev: 'Start',
            highlight: 'Warm local welcome & drive to Cultural Triangle',
            onTheWayStops: [],
          },
          {
            place: 'Sigiriya, Dambulla & Polonnaruwa',
            placeSlug: 'polonnaruwa',
            driveTimeFromPrev: '3.5 hrs',
            highlight: '2 nights: Lion Rock, bicycle ruins tour & Minneriya elephants',
            onTheWayStops: ['Dambulla Cave Temple', 'Village Catamaran & Cooking'],
          },
          {
            place: 'Kandy',
            placeSlug: 'kandy',
            driveTimeFromPrev: '2.5 hrs',
            highlight: 'Botanical Gardens, Kandy Lake & evening temple drums',
            onTheWayStops: ['Matale Spice Garden', 'Traditional Batik & Crafts'],
          },
          {
            place: 'Nuwara Eliya',
            placeSlug: 'nuwara-eliya',
            driveTimeFromPrev: '2.5 hrs',
            highlight: 'Tea plucking, colonial high tea & Horton Plains sunrise',
            onTheWayStops: ['Ramboda Falls', 'Working Ceylon Tea Factory'],
          },
          {
            place: 'Ella',
            placeSlug: 'ella',
            driveTimeFromPrev: '2.5 hrs (Blue Train)',
            highlight: '2 nights: Nine Arches Bridge, Little Adam’s Peak & cafes',
            onTheWayStops: ['Ravana Falls'],
          },
          {
            place: 'Yala National Park',
            placeSlug: 'yala',
            driveTimeFromPrev: '2.5 hrs',
            highlight: 'Full-morning leopard, elephant & sloth bear safari',
            onTheWayStops: ['Buduruwagala Ancient Rock Statues'],
          },
          {
            place: 'Mirissa / South Coast',
            placeSlug: 'mirissa',
            driveTimeFromPrev: '2.5 hrs',
            highlight: '2–3 nights of whale watching, snorkeling & sunset dining',
            onTheWayStops: ['Koggala Stilt Fishermen'],
          },
          {
            place: 'Galle Fort → Airport',
            placeSlug: 'galle-fort',
            driveTimeFromPrev: '45 mins + 2 hrs Expressway',
            highlight: 'Final rampart sunset & seamless airport drop-off',
            onTheWayStops: ['Meetiyagoda Moonstone Mines', 'Kosgoda Turtle Hatchery', 'Madu River Safari'],
          },
        ],
        eastCoastStops: [
          {
            place: 'Colombo Airport (CMB)',
            placeSlug: null,
            driveTimeFromPrev: 'Start',
            highlight: 'Warm local welcome & drive north to the dry zone',
            onTheWayStops: ['Dambulla Cave Temple'],
          },
          {
            place: 'Sigiriya, Polonnaruwa & Minneriya',
            placeSlug: 'sigiriya',
            driveTimeFromPrev: '3.5 hrs',
            highlight: '2 nights: Lion Rock, ruins cycling & Elephant Gathering',
            onTheWayStops: ['Traditional Village Lunch'],
          },
          {
            place: 'Trincomalee (Nilaveli & Pigeon Island)',
            placeSlug: 'trincomalee',
            driveTimeFromPrev: '2 hrs',
            highlight: '2 nights: Crystal-clear East Coast reef snorkeling & beaches',
            onTheWayStops: ['Kanniya Hot Springs', 'Koneswaram Cliff Temple'],
          },
          {
            place: 'Kandy',
            placeSlug: 'kandy',
            driveTimeFromPrev: '4 hrs',
            highlight: 'Evening Temple of the Tooth & Peradeniya Gardens',
            onTheWayStops: ['Matale Spice Garden'],
          },
          {
            place: 'Nuwara Eliya & Ella (Blue Train)',
            placeSlug: 'ella',
            driveTimeFromPrev: '2.5 hrs + Scenic Train',
            highlight: '2 nights: Tea plantations, Nine Arches & mountain hikes',
            onTheWayStops: ['Ramboda Falls', 'Ceylon Tea Estate'],
          },
          {
            place: 'Arugam Bay (or Yala)',
            placeSlug: 'arugam-bay',
            driveTimeFromPrev: '3 hrs',
            highlight: '2 nights: Summer surf bay, beach cafes & lagoon wildlife',
            onTheWayStops: ['Ravana Falls', 'Pottuvil Mangrove Lagoon'],
          },
          {
            place: 'Galle Fort → Airport',
            placeSlug: 'galle-fort',
            driveTimeFromPrev: '4 hrs + 2 hrs Expressway',
            highlight: 'Historic fort stroll & sheltered year-round Southwest stops before airport drop-off',
            onTheWayStops: ['Meetiyagoda Moonstone Mines', 'Madu River Boat Safari', 'Kosgoda Sea Turtle Hatchery'],
          },
        ],
        recommendedTourId: 5,
      },
      {
        optionId: '10-day-unhurried-adventure',
        label: 'Route B: Unhurried 4-Base Adventure & Nature',
        tagline: 'Only 4 hotel bases in 10 days — Kitulgala rafting, double safaris & zero fatigue',
        summary:
          'Stay 2–3 nights at each base so you unpack less and experience more—combining Kitulgala rainforest rafting, misty highlands, two wildlife parks, and sunny beach days.',
        stops: [
          {
            place: 'Base 1: Sigiriya & Minneriya (2 Nights)',
            placeSlug: 'minneriya',
            driveTimeFromPrev: '3.5 hrs from Airport',
            highlight: 'Private sunrise Lion Rock & golden-hour elephant gathering',
            onTheWayStops: ['Dambulla Cave Temple'],
          },
          {
            place: 'Base 2: Kitulgala & Ella Highlands (3 Nights)',
            placeSlug: 'ella',
            driveTimeFromPrev: '4.5 hrs (scenic mountain route)',
            highlight: 'Kitulgala white-water rafting, tea hills & scenic blue train',
            onTheWayStops: ['Kitulgala Rainforest & Rafting', 'Ramboda Waterfall'],
          },
          {
            place: 'Base 3: Yala Wildlife Safari (2 Nights)',
            placeSlug: 'yala',
            driveTimeFromPrev: '2.5 hrs',
            highlight: 'Two private dawn & dusk 4x4 leopard safaris at an easy pace',
            onTheWayStops: ['Ravana Falls', 'Buduruwagala Rock Statues'],
          },
          {
            place: 'Base 4: Mirissa & Galle Fort (3 Nights)',
            placeSlug: 'galle-fort',
            driveTimeFromPrev: '2.5 hrs + 2 hrs to Airport',
            highlight: 'Beach relaxation, whale watching & colonial rampart sunsets',
            onTheWayStops: ['Meetiyagoda Moonstone Mines', 'Kosgoda Turtle Hatchery', 'Madu River Safari'],
          },
        ],
        eastCoastStops: [
          {
            place: 'Base 1: Sigiriya & Minneriya (2 Nights)',
            placeSlug: 'minneriya',
            driveTimeFromPrev: '3.5 hrs from Airport',
            highlight: 'Private sunrise Lion Rock & golden-hour elephant gathering',
            onTheWayStops: ['Dambulla Cave Temple'],
          },
          {
            place: 'Base 2: Trincomalee Beach & Reefs (3 Nights)',
            placeSlug: 'trincomalee',
            driveTimeFromPrev: '2 hrs',
            highlight: 'Calm summer lagoon swimming, Pigeon Island snorkeling & slow days',
            onTheWayStops: ['Kanniya Hot Springs', 'Koneswaram Temple'],
          },
          {
            place: 'Base 3: Ella Tea Highlands (2 Nights)',
            placeSlug: 'ella',
            driveTimeFromPrev: '5 hrs (scenic highland ascent)',
            highlight: 'Nine Arches Bridge, Little Adam’s Peak & tea estate walks',
            onTheWayStops: ['Matale Spice Garden', 'Ceylon Tea Factory'],
          },
          {
            place: 'Base 4: Yala Safari → Kitulgala / Airport (2 Nights)',
            placeSlug: 'yala',
            driveTimeFromPrev: '2.5 hrs + 3.5 hrs Expressway',
            highlight: 'Private 4x4 wildlife safari & smooth expressway return',
            onTheWayStops: ['Ravana Falls', 'Kitulgala Rafting (optional en-route stop)'],
          },
        ],
        recommendedTourId: 5,
      },
    ],
    mistakeWarning: {
      wrongRoute: 'Trying to pack 9 different hotels into 10 nights',
      explanation:
        'Switching hotels every single night drains your vacation energy. Base yourself 2 nights in Sigiriya, 2 nights in Ella, and 2–3 nights at the beach—and enjoy Kitulgala, Moonstone Mines, and Spice Gardens right along the road.',
    },
    vibeNotes: {
      relaxed:
        'Choose Route B (only 4 hotel bases!) for slow mornings and 3 full beach nights with zero alarm clocks.',
      adventure:
        'Combine Kitulgala white-water rafting, Horton Plains trek, Polonnaruwa cycling, Yala & Minneriya safaris, and surfing.',
      culture:
        'Don’t miss Meetiyagoda Moonstone Mines near Galle, Matale spice gardens, ancient Polonnaruwa, and traditional village cooking.',
      family:
        'Two-night stays mean minimal unpacking—kids love the blue train, Kosgoda turtle hatchery, Madu River boats, and wild elephants.',
    },
    eastCoastSwapNote:
      'Visiting May–Sep? Both 10-day routes automatically swap Mirissa for sunny Trincomalee & Arugam Bay.',
    recommendedTourId: 5,
  },
];

export const getRouteBlueprintByDays = (days) =>
  routeBlueprints.find((blueprint) => blueprint.days === days) ||
  routeBlueprints[1];

export const resolveRouteStops = (option, isEastSeason) => {
  if (isEastSeason && option.eastCoastStops) {
    return option.eastCoastStops;
  }
  return option.stops;
};
