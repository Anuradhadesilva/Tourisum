import { DESTINATION_IMAGES } from './destinationImages';

export const tourData = [
  {
    id: 1,
    title: 'Colombo City & Culture',
    duration: '1 Day',
    category: '1-day',
    route: 'Colombo - Kelaniya - Galle Face',
    image: DESTINATION_IMAGES.colombo,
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
      DESTINATION_IMAGES.colombo,
      DESTINATION_IMAGES.galleFort,
      DESTINATION_IMAGES.kandy,
    ],
  },
  {
    id: 2,
    title: 'Southern Beach Escape',
    duration: '3 Days',
    category: '3-day',
    route: 'Galle - Mirissa - Bentota',
    image: DESTINATION_IMAGES.galleFort,
    features: [
      { icon: 'car', text: 'AC Vehicle' },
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
      'Private AC vehicle with experienced coastal driver-guide',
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
      DESTINATION_IMAGES.mirissa,
      DESTINATION_IMAGES.galleFort,
      DESTINATION_IMAGES.trincomalee,
    ],
  },
  {
    id: 3,
    title: 'Hill Country Heritage',
    duration: '5 Days',
    category: '5-day',
    route: 'Kandy - Nuwara Eliya - Ella',
    image: DESTINATION_IMAGES.ella,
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
      DESTINATION_IMAGES.nuwaraEliya,
      DESTINATION_IMAGES.kandy,
      DESTINATION_IMAGES.ella,
    ],
  },
  {
    id: 4,
    title: 'The Ultimate Explorer',
    duration: '7 Days',
    category: '7-day',
    route: 'Sigiriya - Kandy - Ella - Yala - Mirissa',
    image: DESTINATION_IMAGES.sigiriya,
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
      DESTINATION_IMAGES.yala,
      DESTINATION_IMAGES.polonnaruwa,
      DESTINATION_IMAGES.dambulla,
    ],
  },
  {
    id: 5,
    title: 'Grand Sri Lanka Explorer',
    duration: '10 Days',
    category: '10-day',
    route: 'Sigiriya - Polonnaruwa - Kandy - Nuwara Eliya - Ella - Yala - Mirissa - Galle',
    image: DESTINATION_IMAGES.polonnaruwa,
    features: [
      { icon: 'car', text: 'Premium Van' },
      { icon: 'map', text: '2 Safaris' },
      { icon: 'map', text: 'Train & Coast' },
    ],
    overview:
      'Our unhurried 10-day island loop covering ancient royal capitals, misty tea estates, both elephant and leopard safaris, the blue hill-country train, and 3 relaxing coastal nights.',
    badge: 'Best Value',
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Dambulla Cave Temple',
        description:
          'Airport meet-and-greet and scenic drive to the Cultural Triangle. Explore the painted rock caverns of Dambulla before checking into your Sigiriya eco-lodge.',
        placeSlugs: ['dambulla'],
      },
      {
        day: 2,
        title: 'Sigiriya Lion Rock & Minneriya Elephants',
        description:
          'Early 7:00 AM ascent of Sigiriya Rock Fortress followed by a relaxed village lunch and an afternoon 4x4 elephant safari in Minneriya National Park.',
        placeSlugs: ['sigiriya', 'minneriya'],
      },
      {
        day: 3,
        title: 'Ancient Polonnaruwa by Bicycle',
        description:
          'Cycle through the shaded 12th-century ruins of Polonnaruwa, marveling at the Vatadage and giant granite Buddhas of Gal Vihara.',
        placeSlugs: ['polonnaruwa'],
      },
      {
        day: 4,
        title: 'Spice Gardens & Sacred Kandy',
        description:
          'Journey south through Matale spice groves to Kandy. Walk Peradeniya Botanical Gardens and experience the evening Temple of the Tooth drumming ceremony.',
        placeSlugs: ['kandy'],
      },
      {
        day: 5,
        title: 'Ceylon Tea Highlands of Nuwara Eliya',
        description:
          'Wind up into cool mountain mist past waterfalls to Nuwara Eliya. Tour a working tea factory and enjoy colonial high tea overlooking the hills.',
        placeSlugs: ['nuwara-eliya'],
      },
      {
        day: 6,
        title: 'The Blue Train to Ella',
        description:
          'Board the world-famous scenic train from Nanu Oya to Ella while your driver transfers your luggage. Sunset views over Ella Gap.',
        placeSlugs: ['ella'],
      },
      {
        day: 7,
        title: 'Ella Peaks & Nine Arches Bridge',
        description:
          "Sunrise hike up Little Adam's Peak, watch the blue train cross Nine Arches Bridge, and enjoy Ella's laid-back mountain cafes.",
        placeSlugs: ['ella'],
      },
      {
        day: 8,
        title: 'Yala Leopard Safari',
        description:
          'Descend to the wild southern plains for a guided 4x4 safari in Yala National Park in search of leopards, sloth bears, and elephants.',
        placeSlugs: ['yala'],
      },
      {
        day: 9,
        title: 'Coastal Paradise (Mirissa or East Coast)',
        description:
          'Unwind on golden sands with seasonal whale watching or snorkeling (South Coast Dec–Apr, or swapped seamlessly to Trincomalee/Arugam Bay May–Sep).',
        placeSlugs: ['mirissa', 'trincomalee'],
      },
      {
        day: 10,
        title: 'UNESCO Galle Fort & Airport Transfer',
        description:
          'Explore the cobblestone ramparts and lighthouse of Galle Fort before a smooth 2-hour Southern Expressway transfer to the airport.',
        placeSlugs: ['galle-fort'],
      },
    ],
    included: [
      'Private premium AC van & dedicated English-speaking guide for 10 days',
      'Airport pickup, drop-off & all Expressway highway tolls',
      'Luggage transfer while you ride the Nanu Oya – Ella scenic train',
      'All fuel, parking, driver accommodation & 24/7 WhatsApp concierge',
    ],
    notIncluded: [
      'International flights & Sri Lanka Visa (ETA)',
      'Hotels & meals (handpicked recommendations or full package on request)',
      'Heritage site tickets, train seats & 4x4 safari jeep fees',
    ],
    photos: [
      DESTINATION_IMAGES.sigiriya,
      DESTINATION_IMAGES.ella,
      DESTINATION_IMAGES.yala,
      DESTINATION_IMAGES.galleFort,
    ],
  },
];
