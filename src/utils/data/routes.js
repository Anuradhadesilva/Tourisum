export const tripVibes = [
  {
    id: 'relaxed',
    label: 'Relaxed',
    subtitle: 'Slow mornings, scenic cafes & unhurried beach time',
  },
  {
    id: 'adventure',
    label: 'Adventure',
    subtitle: 'Sunrise hikes, train rides, surf & big-cat safaris',
  },
  {
    id: 'luxury',
    label: 'Luxury',
    subtitle: 'Boutique tea bungalows, private jeeps & fine dining',
  },
  {
    id: 'family',
    label: 'Family',
    subtitle: 'Shorter drives, gentle wildlife & calm swimming bays',
  },
];

export const routeBlueprints = [
  {
    id: '5-day',
    days: 5,
    title: 'The Cultural & Misty Highlands Sprint',
    summary:
      'Ideal for shorter holidays or stopovers: combine ancient Lion Rock, sacred Kandy, Ceylon tea hills, and Ella’s blue train without rushing across the whole island.',
    stops: [
      {
        place: 'Colombo Airport (CMB)',
        placeSlug: null,
        driveTimeFromPrev: 'Start',
        highlight: 'Private meet-and-greet & smooth highway drive north',
      },
      {
        place: 'Sigiriya & Dambulla',
        placeSlug: 'sigiriya',
        driveTimeFromPrev: '3.5 hrs',
        highlight: '7:00 AM Lion Rock climb & afternoon Minneriya elephant safari',
      },
      {
        place: 'Kandy',
        placeSlug: 'kandy',
        driveTimeFromPrev: '2.5 hrs',
        highlight: 'Evening Temple of the Sacred Tooth drumming ceremony',
      },
      {
        place: 'Nuwara Eliya',
        placeSlug: 'nuwara-eliya',
        driveTimeFromPrev: '2.5 hrs',
        highlight: 'Working Ceylon tea factory & cool colonial highlands',
      },
      {
        place: 'Ella & Nine Arches',
        placeSlug: 'ella',
        driveTimeFromPrev: '2.5 hrs (Blue Train)',
        highlight: 'Iconic Nanu Oya–Ella train ride & Little Adam’s Peak',
      },
      {
        place: 'Colombo Airport (CMB)',
        placeSlug: null,
        driveTimeFromPrev: '4.5 hrs (Expressway)',
        highlight: 'Relaxed final transfer via Southern Expressway',
      },
    ],
    mistakeWarning: {
      wrongRoute: 'Airport → Ella → Sigiriya → Kandy',
      explanation:
        'Jumping straight to Ella first forces you to cross steep mountain roads twice, wasting 7+ hours backtracking. Always go North (Sigiriya) → Center (Kandy) → Highlands (Ella).',
    },
    vibeNotes: {
      relaxed:
        'Skip Horton Plains and spend an extra slow morning at a Nuwara Eliya tea bungalow overlooking misty hills.',
      adventure:
        'Add a 5:30 AM sunrise hike up Pidurangala Rock in Sigiriya and Little Adam’s Peak in Ella.',
      luxury:
        'Stay at a boutique jungle lodge in Sigiriya and a heritage planter’s bungalow in Ella.',
      family:
        'Swap long hikes for Peradeniya Botanical Gardens, a Minneriya elephant jeep safari, and the short scenic train segment.',
    },
    eastCoastSwapNote:
      'Visiting May–Sep? You can easily swap Ella for 2 sunny beach days in Trincomalee (only 2 hours from Sigiriya!).',
    recommendedTourId: 3,
  },
  {
    id: '7-day',
    days: 7,
    title: 'The Classic Island Loop (Most Popular)',
    summary:
      'Sri Lanka’s gold-standard clockwise loop: ancient fortresses, misty tea country, leopard safari, and golden beaches—moving smoothly forward every single day with zero backtracking.',
    stops: [
      {
        place: 'Colombo Airport (CMB)',
        placeSlug: null,
        driveTimeFromPrev: 'Start',
        highlight: 'Direct private transfer to the Cultural Triangle',
      },
      {
        place: 'Sigiriya & Minneriya',
        placeSlug: 'sigiriya',
        driveTimeFromPrev: '3.5 hrs',
        highlight: 'Dambulla Caves, Lion Rock sunrise & wild elephant safari',
      },
      {
        place: 'Kandy',
        placeSlug: 'kandy',
        driveTimeFromPrev: '2.5 hrs',
        highlight: 'Spice gardens en route & Sacred Tooth Relic ceremony',
      },
      {
        place: 'Ella (via Blue Train)',
        placeSlug: 'ella',
        driveTimeFromPrev: '4 hrs (or Nanu Oya Train)',
        highlight: 'Ceylon tea tasting, Nine Arches Bridge & mountain views',
      },
      {
        place: 'Yala National Park',
        placeSlug: 'yala',
        driveTimeFromPrev: '2.5 hrs',
        highlight: 'Dawn or afternoon 4x4 jeep safari for wild leopards',
      },
      {
        place: 'Mirissa & Galle Fort',
        placeSlug: 'mirissa',
        driveTimeFromPrev: '2.5 hrs',
        highlight: 'Golden South Coast beaches, whales & UNESCO Dutch Fort',
      },
      {
        place: 'Colombo Airport (CMB)',
        placeSlug: null,
        driveTimeFromPrev: '2 hrs (Expressway)',
        highlight: 'Effortless 2-hour highway transfer straight from Galle',
      },
    ],
    mistakeWarning: {
      wrongRoute: 'Colombo → Galle → Ella → Sigiriya → Colombo',
      explanation:
        'Ending in Sigiriya leaves you a tiring 4-hour drive from the airport on flight day, and misses the fast 2-hour Southern Expressway from Galle to the airport.',
    },
    vibeNotes: {
      relaxed:
        'Spend two full nights in Mirissa or Galle Fort at the end so you fly home rested instead of rushed.',
      adventure:
        'Combine Sigiriya climb, Ella Rock trek, dawn Yala leopard safari, and sunrise surf at Weligama/Mirissa.',
      luxury:
        'Upgrade to a private safari lodge near Yala and a restored colonial heritage villa inside Galle Fort.',
      family:
        'Keep driving legs under 3 hours by letting your driver transfer luggage while the family enjoys the Nanu Oya–Ella train.',
    },
    eastCoastSwapNote:
      'Visiting May–Sep? Swap Mirissa for sunny Arugam Bay (only 3 hours from Ella!) or Trincomalee for calm summer water.',
    recommendedTourId: 4,
  },
  {
    id: '10-day',
    days: 10,
    title: 'The Grand Unhurried Sri Lanka Loop',
    summary:
      'The ultimate all-in-one pace: two nights in key towns, cycling through ancient Polonnaruwa, both elephant and leopard safaris, the full hill-country train, and 3 unhurried beach days.',
    stops: [
      {
        place: 'Colombo Airport (CMB)',
        placeSlug: null,
        driveTimeFromPrev: 'Start',
        highlight: 'Warm local welcome & drive to Cultural Triangle',
      },
      {
        place: 'Sigiriya, Dambulla & Polonnaruwa',
        placeSlug: 'polonnaruwa',
        driveTimeFromPrev: '3.5 hrs',
        highlight: '2 nights: Lion Rock, bicycle ruins tour & Minneriya elephants',
      },
      {
        place: 'Kandy',
        placeSlug: 'kandy',
        driveTimeFromPrev: '2.5 hrs',
        highlight: 'Botanical Gardens, Kandy Lake & evening temple drums',
      },
      {
        place: 'Nuwara Eliya',
        placeSlug: 'nuwara-eliya',
        driveTimeFromPrev: '2.5 hrs',
        highlight: 'Tea plucking, colonial high tea & Horton Plains sunrise',
      },
      {
        place: 'Ella',
        placeSlug: 'ella',
        driveTimeFromPrev: '2.5 hrs (Blue Train)',
        highlight: '2 nights: Nine Arches Bridge, Little Adam’s Peak & cafes',
      },
      {
        place: 'Yala National Park',
        placeSlug: 'yala',
        driveTimeFromPrev: '2.5 hrs',
        highlight: 'Full-morning leopard, elephant & sloth bear safari',
      },
      {
        place: 'Mirissa / South Coast (or East Coast May–Sep)',
        placeSlug: 'mirissa',
        driveTimeFromPrev: '2.5 hrs',
        highlight: '2–3 nights of whale watching, snorkeling & sunset dining',
      },
      {
        place: 'Galle Fort → Airport',
        placeSlug: 'galle-fort',
        driveTimeFromPrev: '45 mins + 2 hrs Expressway',
        highlight: 'Final rampart sunset & seamless airport drop-off',
      },
    ],
    mistakeWarning: {
      wrongRoute: 'Trying to pack 9 different hotels into 10 nights',
      explanation:
        'Switching hotels every single night drains your vacation energy. Base yourself 2 nights in Sigiriya, 2 nights in Ella, and 2–3 nights at the beach for a truly luxurious rhythm.',
    },
    vibeNotes: {
      relaxed:
        'Enjoy 3 full beach nights with zero alarm clocks after your highlands and safari adventures.',
      adventure:
        'Add Horton Plains World’s End trek, Polonnaruwa cycling, Yala & Minneriya safaris, plus surfing.',
      luxury:
        'Pair Sri Lanka’s finest tea-estate suites, luxury tented safari camps in Yala, and oceanfront beach villas.',
      family:
        'Two-night stays mean minimal unpacking—kids love the train, elephants, sea turtles, and calm coastal pools.',
    },
    eastCoastSwapNote:
      'Visiting May–Sep? Spend your 3 beach nights in Trincomalee (Pigeon Island reefs) or Arugam Bay for guaranteed blue skies.',
    recommendedTourId: 5,
  },
];

export const getRouteBlueprintByDays = (days) =>
  routeBlueprints.find((blueprint) => blueprint.days === days) ||
  routeBlueprints[1];
