import { DESTINATION_IMAGES } from './destinationImages';
import ellaBlueTrainImg from '../../assets/wonders/ella-blue-train.jpg';
import minneriyaJeepSafariImg from '../../assets/wonders/minneriya-jeep-safari.jpg';

/**
 * Swap these imports with Lal's real photos inside `src/assets/lal/` when ready
 * (e.g., `import lalPortrait from '../../assets/lal/lal-portrait.jpg'`).
 */
export const guideProfile = {
  name: 'Lal De Silva',
  role: 'Founder & Lead Driver-Guide',
  photo: 'https://res.cloudinary.com/dyurxo3oj/image/upload/v1789964608/images.jpg',
  heroImage: DESTINATION_IMAGES.nuwaraEliya,
  vehicleImage: DESTINATION_IMAGES.ella,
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
    id: 'sigiriya-morning',
    image: DESTINATION_IMAGES.sigiriya,
    caption: 'Early-morning Lion Rock climb before the midday crowds arrived.',
    location: 'Sigiriya Rock Fortress',
    guestFrom: 'United Kingdom',
    tourTag: '7-Day Explorer',
  },
  {
    id: 'ella-train-bridge',
    image: ellaBlueTrainImg,
    caption: 'Waiting by the Nine Arches Bridge after a scenic Nanu Oya to Ella train ride.',
    location: 'Ella, Hill Country',
    guestFrom: 'Germany',
    tourTag: '5-Day Hill Country',
  },
  {
    id: 'minneriya-safari',
    image: minneriyaJeepSafariImg,
    caption: 'Unforgettable afternoon watching wild elephant herds gather by the lake.',
    location: 'Minneriya National Park',
    guestFrom: 'Australia',
    tourTag: '10-Day Grand Loop',
  },
  {
    id: 'galle-sunset',
    image: DESTINATION_IMAGES.galleFort,
    caption: 'Golden-hour walk along the historic Dutch Fort ramparts overlooking the Indian Ocean.',
    location: 'Galle Fort',
    guestFrom: 'Netherlands',
    tourTag: '3-Day Southern Escape',
  },
  {
    id: 'kandy-heritage',
    image: DESTINATION_IMAGES.kandy,
    caption: 'Evening visit to the Temple of the Sacred Tooth Relic and Kandy Lake.',
    location: 'Kandy',
    guestFrom: 'France',
    tourTag: '7-Day Explorer',
  },
  {
    id: 'mirissa-coast',
    image: DESTINATION_IMAGES.mirissa,
    caption: 'Relaxed final mornings on Sri Lanka’s palm-lined southern coast.',
    location: 'Mirissa Beach',
    guestFrom: 'Canada',
    tourTag: '10-Day Grand Loop',
  },
];
