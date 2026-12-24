import riceAndCurryImg from '../../assets/food/rice-and-curry.jpg';
import eggHoppersImg from '../../assets/food/egg-hoppers.jpg';
import kottuRotiImg from '../../assets/food/kottu-roti.jpg';
import lampraisImg from '../../assets/food/lamprais.jpg';
import polRotiImg from '../../assets/food/pol-roti.jpg';
import ambulThiyalImg from '../../assets/food/ambul-thiyal.jpg';
import stringHoppersImg from '../../assets/food/string-hoppers.jpg';
import curdTreacleImg from '../../assets/food/curd-treacle.jpg';
import thambiliImg from '../../assets/food/thambili.jpg';
import woodAppleWatalappanImg from '../../assets/food/wood-apple-watalappan.jpg';

export const foodCategories = [
  { id: 'all', label: 'All Dishes' },
  { id: 'classic-meals', label: 'Classic Meals' },
  { id: 'highway-street', label: 'Highway & Street Stops' },
  { id: 'drinks-sweets', label: 'Drinks & Sweets' },
  { id: 'vegetarian', label: 'Vegetarian Friendly' },
];

export const localDishes = [
  {
    id: 'rice-and-curry',
    name: 'Sri Lankan Rice & Curry',
    localName: 'Bath saha Malu',
    category: 'classic-meals',
    isVegetarian: true,
    spiceLevel: 'Medium',
    image: riceAndCurryImg,
    bestTime: 'Lunch (12:00 – 2:30 PM)',
    bestRegion: 'Island-wide (village clay-pot buffets in Sigiriya & Kandy)',
    description:
      'Steamed red or white rice surrounded by 5–8 vibrant sides: creamy dhal (parippu), pol sambol, crispy papadam, caramelized jackfruit (polos), green beans, and your choice of fish, chicken, or purely vegetable curries.',
    localTip:
      'Always order Rice & Curry for lunch rather than dinner—that is when local kitchens cook the freshest variety of vegetable curries.',
  },
  {
    id: 'egg-hoppers',
    name: 'Egg Hoppers & Lunu Miris',
    localName: 'Biththara Appa',
    category: 'classic-meals',
    isVegetarian: true,
    spiceLevel: 'Mild',
    image: eggHoppersImg,
    bestTime: 'Breakfast or Dinner',
    bestRegion: 'Colombo, Kandy & South Coast guesthouses',
    description:
      'Bowl-shaped fermented rice-flour and coconut-milk pancakes with lacy crispy edges and a soft center, cradling a freshly cooked egg. Served with fiery onion-chili lunu miris or sweet milk hoppers (kiri appa).',
    localTip:
      'Eat them straight off the pan while the edges are still crisp—paired with a mild seeni sambol (caramelized onion relish) if you prefer less heat.',
  },
  {
    id: 'kottu-roti',
    name: 'Kottu Roti',
    localName: 'Kottu',
    category: 'highway-street',
    isVegetarian: true,
    spiceLevel: 'Medium',
    image: kottuRotiImg,
    bestTime: 'Dinner (6:30 PM onwards)',
    bestRegion: 'Colombo, Galle, Ella & every lively town junction',
    description:
      'Sri Lanka’s unmistakable rhythmic street food: flaky godamba flatbread chopped on a sizzling iron griddle with vegetables, egg, aromatic curry gravy, and optional chicken, beef, seafood, or melted cheese.',
    localTip:
      'Ask for "less spicy" (adu miris) if you are sensitive to chili, and try Cheese Kottu or Dolphin Kottu (made with thicker parotta) for a rich local favorite.',
  },
  {
    id: 'lamprais',
    name: 'Lamprais',
    localName: 'Lamprais',
    category: 'classic-meals',
    isVegetarian: false,
    spiceLevel: 'Medium',
    image: lampraisImg,
    bestTime: 'Lunch',
    bestRegion: 'Colombo & Galle Fort (Dutch Burgher heritage)',
    description:
      'Fragrant short-grain samba rice cooked in stock, packed with slow-cooked meat curry, frikkadels (spiced meatballs), ash plantain, brinjal moju, and blachan, then wrapped and baked in a banana leaf.',
    localTip:
      'Unwrapping the steaming banana leaf releases the signature smoky aroma—authentic versions are baked, not just wrapped for takeaway.',
  },
  {
    id: 'pol-roti',
    name: 'Pol Roti & Katta Sambol',
    localName: 'Pol Roti',
    category: 'highway-street',
    isVegetarian: true,
    spiceLevel: 'Medium',
    image: polRotiImg,
    bestTime: 'Breakfast or Mountain Tea Break',
    bestRegion: 'Nuwara Eliya, Ella & Hill Country roadside cafes',
    description:
      'Warm, rustic flatbreads made with freshly grated coconut, flour, and chopped green chilies, toasted on a hot pan and eaten with spicy red chili-onion sambol or dhal curry.',
    localTip:
      'Nothing beats hot Pol Roti with a cup of hot plain tea (kahata) while watching the mist roll across a hill-country tea valley.',
  },
  {
    id: 'ambul-thiyal',
    name: 'Southern Sour Fish Curry',
    localName: 'Maalu Ambul Thiyal',
    category: 'classic-meals',
    isVegetarian: false,
    spiceLevel: 'Fiery',
    image: ambulThiyalImg,
    bestTime: 'Lunch or Dinner',
    bestRegion: 'Galle, Matara & Mirissa (South Coast specialty)',
    description:
      'Firm cubes of tuna slow-braised in goraka (dried Malabar tamarind), roasted black pepper, curry leaves, and garlic until dark, tangy, and intensely savory.',
    localTip:
      'Originally invented as a natural way to preserve ocean catch without refrigeration—it tastes even deeper the next day with red rice.',
  },
  {
    id: 'string-hoppers',
    name: 'String Hoppers & Kiri Hodi',
    localName: 'Idiyappam',
    category: 'classic-meals',
    isVegetarian: true,
    spiceLevel: 'Mild',
    image: stringHoppersImg,
    bestTime: 'Breakfast or Dinner',
    bestRegion: 'Island-wide',
    description:
      'Delicate steamed nests of rice-flour noodles served with velvety turmeric coconut gravy (kiri hodi), pol sambol, and spicy dhal or fish curry.',
    localTip:
      'Choose red rice string hoppers when offered—they have a nuttier flavor and keep you full through a morning climb at Sigiriya or Ella.',
  },
  {
    id: 'curd-treacle',
    name: 'Buffalo Curd & Kithul Treacle',
    localName: 'Meekiri saha Kithul Pani',
    category: 'drinks-sweets',
    isVegetarian: true,
    spiceLevel: 'Mild',
    image: curdTreacleImg,
    bestTime: 'Dessert or Afternoon Stop',
    bestRegion: 'Tissamaharama, Hambantota & Southern Highway exits',
    description:
      'Thick, tangy water-buffalo yogurt set in traditional terracotta clay pots, drizzled generously with dark, smoky-sweet palm syrup tapped from the kithul flower.',
    localTip:
      'Stop at a clay-pot roadside hut near Yala or Tissa—pure kithul treacle has a deep caramel-smoky aroma rather than plain sugar sweetness.',
  },
  {
    id: 'thambili',
    name: 'King Coconut',
    localName: 'Thambili',
    category: 'drinks-sweets',
    isVegetarian: true,
    spiceLevel: 'Mild',
    image: thambiliImg,
    bestTime: 'Midday Heat',
    bestRegion: 'Roadside stalls across the entire island',
    description:
      'Bright orange coconuts native to Sri Lanka, hacked open fresh to order for naturally sweet, mineral-rich electrolyte water.',
    localTip:
      'After finishing the water, hand it back and ask the vendor to split it open so you can scoop out the tender jelly inside with a natural husk spoon.',
  },
  {
    id: 'wood-apple-watalappan',
    name: 'Wood Apple Juice & Watalappan',
    localName: 'Divul & Watalappan',
    category: 'drinks-sweets',
    isVegetarian: true,
    spiceLevel: 'Mild',
    image: woodAppleWatalappanImg,
    bestTime: 'Afternoon Refreshment or Dessert',
    bestRegion: 'Cultural Triangle, Colombo & East Coast',
    description:
      'Two unforgettable island flavors: tangy, earthy wood-apple fruit blended chilled with a touch of jaggery, and Watalappan—a silky spiced coconut custard steamed with cardamom, nutmeg, and kithul jaggery.',
    localTip:
      'Try freshly blended Wood Apple juice right after climbing Sigiriya or exploring Polonnaruwa—locals swear by it for cooling down.',
  },
];

export const highwayFoodStops = [
  {
    region: 'Yala / Tissamaharama Road',
    treat: 'Clay-Pot Buffalo Curd & Pure Kithul Treacle',
    whyStop: 'Freshly set village curd sold in handmade terracotta pots right along the southern dry-zone roads.',
  },
  {
    region: 'Kandy – Nuwara Eliya – Ella',
    treat: 'Hot Pol Roti, Wade & Estate Plain Tea',
    whyStop: 'Small family-run tea boutiques serve steaming rotis and freshly fried lentil wade at scenic viewpoints.',
  },
  {
    region: 'Cultural Triangle (Dambulla / Sigiriya)',
    treat: 'Chilled Thambili & Boiled Sweet Corn',
    whyStop: 'Roadside farmer stalls offer crisp golden sweet corn brushed with butter and lime alongside fresh king coconuts.',
  },
  {
    region: 'Colombo (Galle Face) & South Coast',
    treat: 'Crispy Isso Wade (Prawn Fritters)',
    whyStop: 'Spiced lentil fritters topped with whole crunchy prawns and onion chili relish—best eaten at sunset by the ocean.',
  },
];
