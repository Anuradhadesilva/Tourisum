export const tourData = [
  {
    id: 1,
    title: 'Colombo City & Culture',
    duration: '1 Day',
    category: '1-day',
    route: 'Colombo - Kelaniya - Galle Face',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Colombo_skyline.jpg/1280px-Colombo_skyline.jpg',
    features: [
      { icon: 'car', text: 'Luxury Van' },
      { icon: 'map', text: 'City Guide' },
    ],
    overview:
      'Explore the bustling commercial capital of Sri Lanka. From historical temples to the vibrant street food scene at Galle Face Green.',
    itinerary: [
      {
        day: 1,
        title: 'City Highlights',
        description:
          'Morning visit to the Kelaniya Raja Maha Vihara. Afternoon city tour exploring Pettah markets, Independence Square, and a sunset walk at Galle Face Green.',
        placeSlugs: [],
      },
    ],
    included: [
      'Private air-conditioned vehicle & fuel',
      'English-speaking licensed local driver-guide',
      'Hotel or airport pickup & drop-off in Colombo',
      'Bottled drinking water throughout the day',
    ],
    notIncluded: [
      'Temple & museum entrance tickets',
      'Lunch, street food tastings & personal expenses',
      'Optional tips for your guide',
    ],
    photos: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Gangaramaya_Temple.jpg/800px-Gangaramaya_Temple.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Galle_Face_Green_sunset.jpg/800px-Galle_Face_Green_sunset.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Independence_Square_Colombo.jpg/800px-Independence_Square_Colombo.jpg',
    ],
  },
  {
    id: 2,
    title: 'Southern Beach Escape',
    duration: '3 Days',
    category: '3-day',
    route: 'Galle - Mirissa - Bentota',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Galle_Fort.jpg/1280px-Galle_Fort.jpg',
    features: [
      { icon: 'car', text: 'AC Car' },
      { icon: 'map', text: 'Snorkeling' },
    ],
    overview:
      'A quick getaway to the pristine southern coast. Experience the historic Galle Fort, go whale watching in Mirissa, and relax on golden sands.',
    itinerary: [
      {
        day: 1,
        title: 'Galle Fort Heritage',
        description:
          'Arrive in Galle. Walk through the cobblestone streets of the UNESCO World Heritage Galle Fort. Sunset views from the ramparts.',
        placeSlugs: ['galle-fort'],
      },
      {
        day: 2,
        title: 'Mirissa Ocean Safari',
        description:
          'Early morning whale watching cruise in Mirissa. Afternoon relaxing on Secret Beach or surfing in Weligama.',
        placeSlugs: ['mirissa'],
      },
      {
        day: 3,
        title: 'Bentota Water Sports',
        description:
          'Travel to Bentota for jet skiing and a Madu River boat safari before heading back.',
        placeSlugs: [],
      },
    ],
    included: [
      'Private AC car with experienced coastal driver-guide',
      'All highway tolls, parking & driver accommodation',
      'Flexible stops at hidden southern beaches & viewpoints',
      '24/7 WhatsApp concierge support during your trip',
    ],
    notIncluded: [
      'Hotel accommodation (we can recommend & arrange on request)',
      'Whale watching boat & Madu River safari tickets',
      'Meals & personal beverages',
    ],
    photos: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Mirissa_Beach.jpg/800px-Mirissa_Beach.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Galle_lighthouse.jpg/800px-Galle_lighthouse.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Bentota_beach.jpg/800px-Bentota_beach.jpg',
    ],
  },
  {
    id: 3,
    title: 'Hill Country Heritage',
    duration: '5 Days',
    category: '5-day',
    route: 'Kandy - Nuwara Eliya - Ella',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Nine_Arches_Bridge%2C_Demodara.jpg/1280px-Nine_Arches_Bridge%2C_Demodara.jpg',
    features: [
      { icon: 'car', text: 'Mini Bus' },
      { icon: 'map', text: 'Train Ride' },
      { icon: 'map', text: 'Tea Factory' },
    ],
    overview:
      'Journey into the misty mountains of Sri Lanka. Discover ancient temples, endless tea plantations, and the world-famous Ella train ride.',
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Kandy',
        description:
          'Visit the Temple of the Sacred Tooth Relic and enjoy a traditional cultural dance show.',
        placeSlugs: ['kandy'],
      },
      {
        day: 2,
        title: 'Royal Botanical Gardens',
        description:
          'Stroll through Peradeniya Botanical Gardens. Evening walk around Kandy Lake.',
        placeSlugs: ['kandy'],
      },
      {
        day: 3,
        title: 'Little England',
        description:
          'Scenic drive to Nuwara Eliya. Visit a working tea factory and pluck your own tea leaves.',
        placeSlugs: ['nuwara-eliya'],
      },
      {
        day: 4,
        title: 'Horton Plains',
        description:
          "Early morning trek to World's End in Horton Plains National Park.",
        placeSlugs: ['nuwara-eliya'],
      },
      {
        day: 5,
        title: 'The Blue Train',
        description:
          'Take the iconic scenic train ride from Nanu Oya to Ella. A journey through the clouds.',
        placeSlugs: ['ella'],
      },
    ],
    included: [
      'Private comfortable vehicle & mountain-experienced driver-guide',
      'Luggage transfer while you ride the Nanu Oya – Ella train',
      'Guided visit to a working Ceylon Tea factory',
      'All fuel, parking, highway fees & driver expenses',
    ],
    notIncluded: [
      'Hotels & meals (curated recommendations provided)',
      'Kandy–Ella train tickets & national park entry fees',
      'Personal expenses & tips',
    ],
    photos: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/NuwaraEliya_from_top.jpg/800px-NuwaraEliya_from_top.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/eb/SL_Kandy_asv2020-01_img33_Sacred_Tooth_Temple.jpg/800px-SL_Kandy_asv2020-01_img33_Sacred_Tooth_Temple.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Tea_plantation_in_Nuwara_Eliya.jpg/800px-Tea_plantation_in_Nuwara_Eliya.jpg',
    ],
  },
  {
    id: 4,
    title: 'The Ultimate Explorer',
    duration: '7 Days',
    category: '7-day',
    route: 'Sigiriya - Kandy - Ella - Yala - Mirissa',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Sigiriya_%28141688197%29.jpeg/1280px-Sigiriya_%28141688197%29.jpeg',
    features: [
      { icon: 'car', text: 'Premium Van' },
      { icon: 'map', text: 'Safari' },
      { icon: 'map', text: 'All Inclusive' },
    ],
    overview:
      'The complete 7-day Sri Lankan experience. From the ancient cultural triangle to the misty hills, thrilling wildlife safaris, and tropical beaches.',
    badge: 'Popular',
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Cultural Triangle',
        description:
          'Airport pickup and drive to Dambulla. Visit the ancient Dambulla Cave Temple and settle in near Sigiriya.',
        placeSlugs: ['dambulla'],
      },
      {
        day: 2,
        title: 'Sigiriya Lion Rock & Safari',
        description:
          'Morning climb of Sigiriya Rock Fortress. Afternoon elephant safari in Minneriya National Park.',
        placeSlugs: ['sigiriya', 'minneriya'],
      },
      {
        day: 3,
        title: 'Spice Gardens & Kandy',
        description:
          'Travel to Kandy with a stop at Matale spice gardens. Evening visit to the Temple of the Sacred Tooth Relic and cultural show.',
        placeSlugs: ['kandy'],
      },
      {
        day: 4,
        title: 'Tea Country & Nuwara Eliya',
        description:
          'Scenic drive through lush tea plantations to Nuwara Eliya. Tour a working tea factory and relax by Gregory Lake.',
        placeSlugs: ['nuwara-eliya'],
      },
      {
        day: 5,
        title: 'Scenic Train to Ella',
        description:
          "Board the iconic hill country train to Ella. Visit the famous Nine Arches Bridge and Little Adam's Peak.",
        placeSlugs: ['ella'],
      },
      {
        day: 6,
        title: 'Yala Wildlife Safari',
        description:
          'Head south to Yala National Park for an unforgettable afternoon jeep safari in search of leopards, elephants, and sloth bears.',
        placeSlugs: ['yala'],
      },
      {
        day: 7,
        title: 'Mirissa Beach & Galle Fort',
        description:
          'Relax on the golden sands of Mirissa, explore historic UNESCO-listed Galle Fort, and transfer back to Colombo or the airport.',
        placeSlugs: ['mirissa', 'galle-fort'],
      },
    ],
    included: [
      'Airport meet-and-greet & private premium AC van throughout',
      'Dedicated English-speaking local guide for all 7 days',
      'Luggage transfer during the scenic hill-country train ride',
      'All fuel, tolls, parking & driver accommodation',
    ],
    notIncluded: [
      'International flights & Sri Lanka Visa (ETA)',
      'Hotels & meals (can be bundled on request)',
      'Site entry tickets & 4x4 safari jeep fees',
    ],
    photos: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Yala_Beach.jpg/800px-Yala_Beach.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Polonnaruwa_01.jpg/800px-Polonnaruwa_01.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Dambulla-buddhastupa.jpg/800px-Dambulla-buddhastupa.jpg',
    ],
  },
];
