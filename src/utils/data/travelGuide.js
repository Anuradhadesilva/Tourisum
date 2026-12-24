import templeEtiquetteImg from '../../assets/guide-temple-etiquette.svg';
import hortonPlainsImg from '../../assets/wonders/nuwara-horton-plains.jpg';
import arrivalEssentialsImg from '../../assets/guide-arrival-essentials.jpg';
import { DESTINATION_IMAGES } from './destinationImages';

export const driveHubFilters = [
  { id: 'all', label: 'All Routes' },
  { id: 'airport', label: 'Airport' },
  { id: 'sigiriya', label: 'Sigiriya' },
  { id: 'kandy', label: 'Kandy' },
  { id: 'nuwara-eliya', label: 'Nuwara Eliya' },
  { id: 'ella', label: 'Ella' },
  { id: 'yala', label: 'Yala' },
  { id: 'galle', label: 'Galle / Mirissa' },
];

export const driveTimeMatrix = [
  {
    id: 'airport-sigiriya',
    from: 'BIA Airport / Negombo',
    to: 'Sigiriya / Dambulla',
    hubs: ['airport', 'sigiriya'],
    distanceKm: 150,
    realTime: '3.5 – 4 hrs',
    roadType: 'Highway + A6 Main Road',
    roadFeel: 'Scenic Main Road',
    image: DESTINATION_IMAGES.sigiriya,
    note: 'Morning departures beat Kurunegala town traffic. Great first-day transfer.',
  },
  {
    id: 'sigiriya-kandy',
    from: 'Sigiriya',
    to: 'Kandy',
    hubs: ['sigiriya', 'kandy'],
    distanceKm: 90,
    realTime: '2.5 – 3 hrs',
    roadType: 'A9 Scenic Corridor',
    roadFeel: 'Scenic Main Road',
    image: DESTINATION_IMAGES.kandy,
    note: 'Easy to pair with Dambulla Cave Temple and Matale along the way.',
  },
  {
    id: 'kandy-nuwara-eliya',
    from: 'Kandy',
    to: 'Nuwara Eliya',
    hubs: ['kandy', 'nuwara-eliya'],
    distanceKm: 76,
    realTime: '2.5 – 3 hrs',
    roadType: 'Winding Hill Climb',
    roadFeel: 'Hill Country · Winding',
    image: DESTINATION_IMAGES.nuwaraEliya,
    note: 'Short distance on the map, but steep tea-country hairpins slow traffic.',
  },
  {
    id: 'nuwara-eliya-ella',
    from: 'Nuwara Eliya',
    to: 'Ella',
    hubs: ['nuwara-eliya', 'ella'],
    distanceKm: 55,
    realTime: '2 – 2.5 hrs',
    roadType: 'Mountain Road (or 2.5 hr Train)',
    roadFeel: 'Hill Country · Winding',
    image: DESTINATION_IMAGES.ella,
    note: 'Take the scenic train from Nanu Oya while your driver meets you at Ella station.',
  },
  {
    id: 'kandy-ella',
    from: 'Kandy',
    to: 'Ella (Direct)',
    hubs: ['kandy', 'ella'],
    distanceKm: 135,
    realTime: '4.5 – 5 hrs',
    roadType: 'Winding Hill Country',
    roadFeel: 'Hill Country · Winding',
    image: DESTINATION_IMAGES.ella,
    note: 'Map apps often underestimate this by 60–90 minutes due to buses and curves.',
  },
  {
    id: 'ella-yala',
    from: 'Ella',
    to: 'Yala / Tissamaharama',
    hubs: ['ella', 'yala'],
    distanceKm: 98,
    realTime: '2.5 – 3 hrs',
    roadType: 'Hill Descent to Dry Zone',
    roadFeel: 'Scenic Main Road',
    image: DESTINATION_IMAGES.yala,
    note: 'Scenic drop past Ravana Falls and Wellawaya. Arrive in time for an afternoon safari.',
  },
  {
    id: 'yala-mirissa',
    from: 'Yala / Tissamaharama',
    to: 'Mirissa / Weligama',
    hubs: ['yala', 'galle'],
    distanceKm: 135,
    realTime: '2.5 – 3 hrs',
    roadType: 'Southern Expressway (E01)',
    roadFeel: 'Expressway · Fast',
    image: DESTINATION_IMAGES.mirissa,
    note: 'Using the Southern Expressway cuts coastal town traffic dramatically.',
  },
  {
    id: 'galle-airport',
    from: 'Galle Fort',
    to: 'BIA Airport (Katunayake)',
    hubs: ['galle', 'airport'],
    distanceKm: 155,
    realTime: '2.5 – 3 hrs',
    roadType: 'Southern + Outer Circular + Airport Expressway',
    roadFeel: 'Expressway · Fast',
    image: DESTINATION_IMAGES.galleFort,
    note: 'Fastest corridor on the island—leave 4.5+ hours before international flights.',
  },
];

export const trainGuide = {
  eyebrow: 'The Famous Hill-Country Rail',
  title: 'The Kandy – Ella Scenic Train Hack',
  summary:
    'The blue hill-country train is one of the most iconic rides in the world—but the full Kandy-to-Ella journey takes 7+ hours and reserved seats sell out 30 days ahead.',
  sweetSpotRoute: 'Nanu Oya (Nuwara Eliya) → Ella',
  sweetSpotDuration: '2.5 – 3 hours',
  highlights: [
    {
      title: 'Skip the 7-Hour Fatigue',
      detail:
        'The Kandy to Hatton leg is slower and often crowded. The real postcard scenery—tea estates, pine forests, tunnels, and the Nine Arches approach—peaks between Nanu Oya and Ella.',
    },
    {
      title: 'Travel Light With Driver Luggage Transfer',
      detail:
        'Board the train at Nanu Oya with just a daypack and camera. Your private driver carries your suitcases by road and waits for you right outside Ella Railway Station.',
    },
    {
      title: 'Which Side to Sit On',
      detail:
        'Heading Kandy → Ella, sit on the right-hand side from Kandy to Nanu Oya, then switch to the left-hand side from Nanu Oya to Ella for the dramatic valley drops.',
    },
    {
      title: 'Class & Booking Reality',
      detail:
        'Official Sri Lanka Railways online reservations open 30 days ahead and sell out within minutes. Second Class unreserved or reserved lets you open windows for photos; First Class has AC and sealed windows.',
    },
  ],
};

export const safariComparison = [
  {
    id: 'yala',
    name: 'Yala National Park',
    destinationSlug: 'yala',
    bestFor: 'Leopards, Sloth Bears & Dramatic Coastline',
    bestMonths: 'Feb – Jul (Dry season)',
    crowdLevel: 'High in Block 1; quieter in Block 5',
    honestNote:
      'Block 1 closes annually in September for wildlife rest and drought recovery. Early 5:30 AM entry beats mid-morning jeep queues.',
  },
  {
    id: 'udawalawe',
    name: 'Udawalawe National Park',
    destinationSlug: 'udawalawe',
    bestFor: 'Guaranteed Wild Elephants All Year',
    bestMonths: 'Year-round',
    crowdLevel: 'Moderate & Relaxed',
    honestNote:
      'Open grasslands make elephant herds easy to spot in any month—ideal for families, kids, and travelers visiting when Yala is closed.',
  },
  {
    id: 'minneriya',
    name: 'Minneriya & Kaudulla',
    destinationSlug: 'minneriya',
    bestFor: 'The Great Elephant Gathering (100–300+ Elephants)',
    bestMonths: 'Jul – Oct (Dry season)',
    crowdLevel: 'Moderate; elephants shift between parks',
    honestNote:
      'Located right next to Sigiriya & Habarana. Local jeep drivers check each morning whether the herds are at Minneriya, Kaudulla, or Hurulu Eco Park.',
  },
  {
    id: 'wilpattu',
    name: 'Wilpattu National Park',
    destinationSlug: 'wilpattu',
    bestFor: 'Leopards & Sloth Bears Without the Crowds',
    bestMonths: 'Feb – Oct',
    crowdLevel: 'Low & Peaceful',
    honestNote:
      'Sri Lanka’s largest national park, known for natural sand-rimmed lakes (villus). Longer forest drives, far fewer jeeps, and deeply atmospheric.',
  },
];

export const cultureAndEssentials = [
  {
    id: 'temple-etiquette',
    audience: 'All Travelers',
    image: templeEtiquetteImg,
    title: 'Temple Dress Code & Buddha Photo Etiquette',
    summary:
      'Buddhist temples, Hindu kovils, and sacred heritage sites like Kandy, Dambulla, Anuradhapura, and Polonnaruwa are active places of worship with strict dress and photography rules.',
    visualRules: [
      {
        type: 'avoid',
        icon: 'dress',
        label: 'No Shorts, Mini Skirts or Bare Shoulders',
        detail: 'Both men and women must cover shoulders and knees. Sleeveless tops, tank tops, and above-the-knee shorts are not permitted.',
      },
      {
        type: 'avoid',
        icon: 'camera-off',
        label: 'No Back-Turned Selfies With Buddha',
        detail: 'Never turn your back to a Buddha statue to take a selfie, and never pose beside or climb onto sacred statues.',
      },
      {
        type: 'avoid',
        icon: 'ban',
        label: 'No Photos in Restricted Sanctums',
        detail: 'Always obey "No Photography" signs (such as inner relic rooms and sensitive shrines) and keep camera flash turned OFF.',
      },
      {
        type: 'avoid',
        icon: 'footprints',
        label: 'No Shoes, Hats or Caps Inside',
        detail: 'Remove footwear and headwear before entering temple grounds. Carry a pair of dark socks for hot stone courtyards at midday.',
      },
      {
        type: 'do',
        icon: 'shirt',
        label: 'Carry a Light Sarong or Shawl',
        detail: 'Keep a breathable sarong or scarf in your daypack so you can cover shoulders or knees easily at any spontaneous temple stop.',
      },
      {
        type: 'do',
        icon: 'check',
        label: 'Stay Quiet & Face Statues Respectfully',
        detail: 'Lower your voice, avoid pointing your feet toward monks or shrines when seated, and ask your guide before photographing.',
      },
    ],
    points: [
      'Cover shoulders and knees (both men and women). Keep a light sarong or shawl in your daypack for spontaneous temple stops.',
      'Remove shoes and hats before entering sacred compounds—bring a pair of dark socks for hot stone courtyards at midday.',
      'Never turn your back to a Buddha statue for a selfie or pose beside it; facing the statue respectfully when photographing is expected.',
      'Respect "No Photography" zones inside inner shrines and always switch off camera flash near ancient murals.',
    ],
  },
  {
    id: 'poya-days',
    audience: 'Local & International',
    image: DESTINATION_IMAGES.kandy,
    title: 'Poya Days (Monthly Full Moon Holidays)',
    summary:
      'Every full moon day in Sri Lanka is a public holiday ("Poya Day"). It is culturally special, but affects dining, shopping, and road traffic.',
    points: [
      'Bars, wine stores, and hotel alcohol service are legally closed island-wide on Poya Days (and meat stalls remain closed).',
      'Many independent shops, banks, and local markets close or operate reduced hours—stock up on snacks or essentials the evening before.',
      'Major temples (especially Kandy, Anuradhapura, and Kelaniya) fill with thousands of devotees dressed in white—beautiful to witness, so allow extra travel time.',
      'Vesak Poya (May) and Poson Poya (June) feature illuminated lanterns and free community food stalls (Dansal) across the island.',
    ],
  },
  {
    id: 'coastal-changes',
    audience: 'Local & International',
    image: DESTINATION_IMAGES.mirissa,
    title: 'Coastal Season Changes (South/West vs. East Coast)',
    summary:
      'Sri Lanka’s two coastlines flip seasons completely—ocean safety, beach vibe, and open cafes depend on which coast you visit.',
    points: [
      'South & West Coast (Mirissa, Weligama, Unawatuna, Bentota, Galle): Calm turquoise water, swimming, and whale watching peak from November to April.',
      'South Coast Off-Season (May – September): Southwest monsoon brings rough swells, strong rip currents, and red-flag beaches; many seasonal beach shacks close temporarily.',
      'East Coast (Trincomalee, Nilaveli, Pasikudah, Arugam Bay): Swaps into calm glassy lagoons, Pigeon Island snorkeling, and prime surf from May to September.',
      'Beach & Town Etiquette: Always check lifeguard flags before swimming, and throw on a shirt or sarong when stepping off the beach into coastal towns and restaurants.',
    ],
  },
  {
    id: 'hill-country-packing',
    audience: 'Local & International',
    image: hortonPlainsImg,
    title: 'Packing for Two Climates on One Island',
    summary:
      'Sri Lanka is tropical at sea level (30–33°C), but Hill Country evenings in Nuwara Eliya, Horton Plains, and Ella can drop to 10–15°C.',
    points: [
      'Pack one light fleece or windbreaker for Nuwara Eliya evenings, Horton Plains sunrise, and misty Ella mornings.',
      'Carry a compact rain poncho—short tropical afternoon showers can appear even during dry season.',
      'Bring grippy sneakers or sandals for Sigiriya steps, Pidurangala boulders, and Little Adam’s Peak.',
      'Insect repellent is handy at dusk near lakes, jungles, and wildlife parks.',
    ],
  },
  {
    id: 'arrival-essentials',
    audience: 'International & Road-Trip',
    image: arrivalEssentialsImg,
    title: 'Visa (ETA), Airport SIMs & Road Essentials',
    summary:
      'A few practical details make arriving at Bandaranaike International Airport (BIA) and travelling across the island effortless.',
    points: [
      'Apply for your Sri Lanka Electronic Travel Authorization (ETA) only through the official government portal (eta.gov.lk) to avoid inflated third-party sites.',
      'Dialog and Mobitel counters right inside BIA Arrivals Hall offer reliable 4G/5G tourist SIMs and eSIMs in under 10 minutes.',
      'Sri Lanka uses Type D (three round pins) and Type G (UK three-pin rectangular) sockets at 230V—a universal adapter covers every hotel.',
      'Keep small Sri Lankan Rupee notes (LKR 100, 500, 1,000) handy for expressway tolls, roadside fruit stands, and village bakeries where cards are not accepted.',
    ],
  },
];

export const emergencyContacts = [
  {
    label: 'Tourist Police (24/7)',
    number: '1912',
    detail: 'Dedicated assistance for travelers across Sri Lanka',
  },
  {
    label: 'Suwa Seriya Ambulance',
    number: '1990',
    detail: 'Free island-wide emergency medical ambulance service',
  },
  {
    label: 'Police Emergency',
    number: '119',
    detail: 'National police emergency hotline',
  },
  {
    label: 'Government Information',
    number: '1919',
    detail: 'Official public services & railway/transport inquiries',
  },
];
