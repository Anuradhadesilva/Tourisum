import { DESTINATION_IMAGES } from './destinationImages';
import roadsideThambiliImg from '../../assets/self/IMG-20230827-WA0010.jpg';
import maduRiverBoatImg from '../../assets/self/IMG-20230827-WA0014.jpg';
import maduRiverCruiseImg from '../../assets/self/IMG-20230827-WA0015.jpg';
import galleCoffeeStopImg from '../../assets/self/IMG-20230827-WA0024.jpg';
import homeHospitalityImg from '../../assets/self/IMG-20250826-WA0009.jpg';
import kandyLakeFamilyImg from '../../assets/self/IMG-20261114-WA0005.jpg';

export const guideProfile = {
  name: 'Lal De Silva',
  role: 'Founder & Lead Driver-Guide',
  photo: 'https://res.cloudinary.com/dyurxo3oj/image/upload/v1789964608/images.jpg',
  heroImage: DESTINATION_IMAGES.nuwaraEliya,
  vehicleImage: homeHospitalityImg,
  trustStats: [
    { value: '15+ Years', label: 'Guiding Across Sri Lanka' },
    { value: 'SLTDA', label: 'Licensed & Insured Service' },
    { value: '100% Direct', label: 'Chat Directly With Lal' },
  ],
  vehicleHighlights: [
    {
      title: 'Modern Air-Conditioned Vehicles',
      detail: 'Clean, comfortable private AC cars, vans, and mini-buses matched to your group size and luggage.',
    },
    {
      title: 'Unlimited Flexible Photo Stops',
      detail: 'Pause anytime for roadside king coconuts, scenic tea viewpoints, or hidden village bakeries.',
    },
    {
      title: 'Kandy–Ella Train Luggage Transfer',
      detail: 'Enjoy the scenic hill-country train hands-free while your driver carries your suitcases to Ella station.',
    },
    {
      title: 'Experienced Island-Wide Drivers',
      detail: 'Calm, defensive driving across winding Hill Country passes, expressways, and coastal towns.',
    },
  ],
};

export const tourMemories = [
  {
    id: 'kandy-lake-family',
    image: kandyLakeFamilyImg,
    caption: 'A joyful multi-generation family afternoon relaxing together by Kandy Lake.',
    location: 'Kandy Lake',
    groupLabel: 'Multi-Generation Family Tour',
    tourTag: 'Hill Country & Culture',
  },
  {
    id: 'roadside-thambili-stop',
    image: roadsideThambiliImg,
    caption: 'Cooling down with fresh roadside King Coconuts (Thambili) on a sunny island drive.',
    location: 'Sri Lanka Countryside',
    groupLabel: 'Family Road Trip',
    tourTag: 'Private Island Tour',
  },
  {
    id: 'home-hospitality-welcome',
    image: homeHospitalityImg,
    caption: 'Warm Sri Lankan hospitality—come as a guest, leave as part of the family.',
    location: 'Southern Sri Lanka',
    groupLabel: 'Family & Local Welcome',
    tourTag: 'Private AC Van Tour',
  },
  {
    id: 'galle-coffee-break',
    image: galleCoffeeStopImg,
    caption: 'Sharing espresso and gelato breaks together between coastal sightseeing stops.',
    location: 'Galle Fort',
    groupLabel: 'Coastal Coffee Break',
    tourTag: 'South Coast Escape',
  },
  {
    id: 'madu-river-wildlife',
    image: maduRiverBoatImg,
    caption: 'Up-close river wildlife moments during a private Madu River mangrove boat safari.',
    location: 'Madu River, Balapitiya',
    groupLabel: 'River Boat Safari',
    tourTag: 'Mangrove Experience',
  },
  {
    id: 'madu-river-cruise',
    image: maduRiverCruiseImg,
    caption: 'Gliding through sunlit tropical mangrove channels with the whole family on board.',
    location: 'Madu River Lagoons',
    groupLabel: 'Family Boat Excursion',
    tourTag: 'South Coast Escape',
  },
];
