import React, { useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Binoculars,
  Car,
  Check,
  Clock,
  Compass,
  Flame,
  Info,
  Leaf,
  MapPin,
  MessageCircle,
  PhoneCall,
  Sparkles,
  TrainFront,
  Utensils,
  X,
} from 'lucide-react';
import { SafeImage } from '../components';
import {
  driveTimeMatrix,
  trainGuide,
  safariComparison,
  cultureAndEssentials,
  emergencyContacts,
  foodCategories,
  localDishes,
  highwayFoodStops,
} from '../utils/data';
import { DESTINATION_IMAGES } from '../utils/data/destinationImages';
import ellaBlueTrainImg from '../assets/wonders/ella-blue-train.jpg';
import minneriyaJeepSafariImg from '../assets/wonders/minneriya-jeep-safari.jpg';
import yalaWildlifeImg from '../assets/wonders/yala-elephants-sloth-bear.jpg';
import guideFoodImg from '../assets/guide-food.jpg';
import { buildWhatsAppUrl } from '../utils/config';
import usePageMeta from '../hooks/usePageMeta';

const SPICE_BADGE_STYLES = {
  Mild: 'bg-[#0b7a5c]/10 text-[#0b7a5c] border-[#0b7a5c]/20',
  Medium: 'bg-[#c87d14]/12 text-[#9a5f0c] border-[#c87d14]/25',
  Fiery: 'bg-[#b91c1c]/10 text-[#991b1b] border-[#b91c1c]/20',
};

const SAFARI_IMAGES = {
  yala: DESTINATION_IMAGES.yala,
  udawalawe: DESTINATION_IMAGES.udawalawe,
  minneriya: DESTINATION_IMAGES.minneriya,
  wilpattu: yalaWildlifeImg,
};

const TOPIC_CARDS = [
  {
    id: 'drive-times',
    label: 'Real Drive Times',
    subtitle: '8 key hub-to-hub routes',
    image: DESTINATION_IMAGES.nuwaraEliya,
    icon: Car,
  },
  {
    id: 'train-hack',
    label: 'Kandy–Ella Train',
    subtitle: '2.5 hr scenic stretch hack',
    image: ellaBlueTrainImg,
    icon: TrainFront,
  },
  {
    id: 'safari-picker',
    label: 'Safari Picker',
    subtitle: 'Compare 4 national parks',
    image: minneriyaJeepSafariImg,
    icon: Binoculars,
  },
  {
    id: 'culture-essentials',
    label: 'Culture & Poya',
    subtitle: 'Temples, Poya & helplines',
    image: DESTINATION_IMAGES.kandy,
    icon: Info,
  },
  {
    id: 'food',
    label: 'Food Decoder',
    subtitle: '10 dishes & road stops',
    image: guideFoodImg,
    icon: Utensils,
  },
];

const VALID_TOPIC_IDS = new Set(TOPIC_CARDS.map((topic) => topic.id));

const resolveInitialTopic = (hash) => {
  const cleaned = hash.replace('#', '');
  if (VALID_TOPIC_IDS.has(cleaned)) {
    return cleaned;
  }
  return 'drive-times';
};

const TravelGuide = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const activeTopic = resolveInitialTopic(location.hash);
  const [selectedFoodCategory, setSelectedFoodCategory] = useState('all');
  const [selectedDishId, setSelectedDishId] = useState(null);
  const [selectedEssentialId, setSelectedEssentialId] = useState(null);

  const guideJsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'Sri Lanka Travel & Food Guide — Insider Logistics, Train Hacks & Local Dishes',
      description:
        'Practical Sri Lanka travel knowledge for international and local travelers: real drive times, Kandy–Ella train hack, safari park comparison, Poya days, temple etiquette, and a Sri Lankan food decoder.',
    }),
    []
  );

  usePageMeta({
    title: 'Sri Lanka Travel & Food Guide',
    description:
      'Insider Sri Lanka travel guide for international and local visitors: real drive times, Kandy–Ella train hack, safari picker, temple & Poya Day rules, and local food decoder.',
    jsonLd: guideJsonLd,
  });

  const filteredDishes = useMemo(() => {
    if (selectedFoodCategory === 'all') {
      return localDishes;
    }
    if (selectedFoodCategory === 'vegetarian') {
      return localDishes.filter((dish) => dish.isVegetarian);
    }
    return localDishes.filter((dish) => dish.category === selectedFoodCategory);
  }, [selectedFoodCategory]);

  const selectedDish = useMemo(
    () => filteredDishes.find((dish) => dish.id === selectedDishId) || null,
    [filteredDishes, selectedDishId]
  );

  const selectedEssential = useMemo(
    () => cultureAndEssentials.find((item) => item.id === selectedEssentialId) || null,
    [selectedEssentialId]
  );

  const selectTopic = (topicId) => {
    navigate(`#${topicId}`, { replace: true });
    setSelectedDishId(null);
    setSelectedEssentialId(null);
  };

  const toggleDish = (dishId) => {
    setSelectedDishId((current) => (current === dishId ? null : dishId));
  };

  const toggleEssential = (essentialId) => {
    setSelectedEssentialId((current) => (current === essentialId ? null : essentialId));
  };

  const whatsAppHref = buildWhatsAppUrl(
    'Ayubowan Lal! I was reading your Sri Lanka Travel & Food Guide and would love help planning my trip.'
  );

  return (
    <main className="min-h-screen bg-[#faf8f4] text-[#16201c]">
      {/* Hero + 5 Big Real-Photo Topic Selector Cards */}
      <section className="bg-[#0d1412] text-white pt-30 pb-16 border-b border-white/10">
        <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
          <div className="max-w-3xl mb-10">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#f7a01a] text-sm font-semibold tracking-wide mb-4">
              <Compass size={15} />
              For International & Local Travelers
            </span>
            <h1 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight leading-tight mb-4">
              Sri Lanka Travel & Food Guide
            </h1>
            <p className="text-lg text-stone-300 leading-relaxed">
              Choose a photo card below to explore—everything opens cleanly right on the page.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Travel guide topics"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5"
          >
            {TOPIC_CARDS.map((topic) => {
              const Icon = topic.icon;
              const isActive = activeTopic === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => selectTopic(topic.id)}
                  className={`group relative h-56 sm:h-60 rounded-3xl overflow-hidden text-left transition-all duration-300 cursor-pointer block border-2 ${
                    isActive
                      ? 'border-[#f7a01a] shadow-2xl scale-[1.02]'
                      : 'border-white/15 hover:border-white/40'
                  }`}
                >
                  <SafeImage
                    src={topic.image}
                    alt={topic.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div
                    className={`absolute inset-0 transition-opacity duration-300 ${
                      isActive
                        ? 'bg-gradient-to-t from-[#0b7a5c]/95 via-[#0d1412]/45 to-[#0d1412]/25'
                        : 'bg-gradient-to-t from-[#0d1412]/95 via-[#0d1412]/45 to-[#0d1412]/20'
                    }`}
                  />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="w-10 h-10 rounded-xl bg-[#0d1412]/70 backdrop-blur-sm text-[#f7a01a] flex items-center justify-center border border-white/15">
                      <Icon size={20} />
                    </span>
                    {isActive && (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#f7a01a] text-[#0d1412] text-xs font-bold uppercase tracking-wider">
                        <Check size={12} />
                        Viewing
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-xl font-serif font-bold text-white leading-snug">
                      {topic.label}
                    </p>
                    <p className="text-sm text-stone-200 mt-1 leading-snug">
                      {topic.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Active Topic Panel */}
      <section className="py-16 bg-[#faf8f4]">
        <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
          {/* 1. Real Drive Times */}
          {activeTopic === 'drive-times' && (
            <div id="drive-times">
              <div className="max-w-3xl mb-10">
                <p className="text-[#c87d14] font-semibold uppercase tracking-widest text-sm mb-2">
                  Road Reality
                </p>
                <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#16201c] mb-3">
                  Real Sri Lanka Drive-Time Matrix
                </h2>
                <p className="text-lg text-[#4b5853] leading-relaxed">
                  Map apps often underestimate winding hill-country roads. Use these honest door-to-door driving times to plan relaxed days.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {driveTimeMatrix.map((leg) => (
                  <article
                    key={leg.id}
                    className="bg-white rounded-3xl p-7 border border-[#e7e2d8] shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <h3 className="text-xl font-serif font-bold text-[#16201c]">
                          {leg.from} <span className="text-[#c87d14]">→</span> {leg.to}
                        </h3>
                        <p className="text-sm font-medium text-[#64706b] mt-1">
                          {leg.distanceKm} km · {leg.roadType}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#0b7a5c]/10 text-[#0b7a5c] text-base font-bold shrink-0">
                        <Clock size={16} />
                        {leg.realTime}
                      </span>
                    </div>
                    <p className="text-base text-[#4b5853] leading-relaxed">{leg.note}</p>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* 2. Kandy–Ella Scenic Train Hack */}
          {activeTopic === 'train-hack' && (
            <div id="train-hack">
              <div className="bg-[#0d1412] text-white rounded-3xl overflow-hidden shadow-xl">
                <div className="relative h-64 sm:h-80 w-full">
                  <SafeImage
                    src={ellaBlueTrainImg}
                    alt="Sri Lanka Blue Train crossing the Hill Country toward Ella"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1412] via-[#0d1412]/50 to-transparent" />
                  <div className="absolute bottom-6 left-8 right-8 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
                    <div>
                      <span className="inline-flex items-center gap-2 text-[#f7a01a] text-sm font-semibold uppercase tracking-widest mb-2">
                        <TrainFront size={16} />
                        {trainGuide.eyebrow}
                      </span>
                      <h2 className="text-3xl lg:text-4xl font-serif font-bold text-white">
                        {trainGuide.title}
                      </h2>
                    </div>
                    <div className="bg-[#0d1412]/85 backdrop-blur-sm border border-white/20 rounded-2xl px-6 py-4 shrink-0">
                      <p className="text-xs uppercase tracking-wider text-[#f7a01a] font-semibold">
                        Insider Sweet-Spot Stretch
                      </p>
                      <p className="text-xl font-serif font-bold text-white mt-0.5">
                        {trainGuide.sweetSpotRoute}
                      </p>
                      <p className="text-sm text-stone-200">
                        Scenic ride: <strong className="text-white">{trainGuide.sweetSpotDuration}</strong>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-8 sm:p-12">
                  <p className="text-stone-200 text-lg leading-relaxed max-w-3xl mb-8">
                    {trainGuide.summary}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                    {trainGuide.highlights.map((item) => (
                      <div
                        key={item.title}
                        className="bg-white/6 border border-white/12 rounded-2xl p-6"
                      >
                        <h3 className="text-xl font-serif font-bold text-[#f7a01a] mb-2">
                          {item.title}
                        </h3>
                        <p className="text-base text-stone-200 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
                    <p className="text-base text-stone-200 max-w-2xl">
                      Travelling with SL Tours? We drop you at Nanu Oya station, carry all your bags safely by road, and welcome you right outside Ella station.
                    </p>
                    <Link
                      to="/plan-trip"
                      className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0b7a5c] hover:bg-[#086149] text-white font-semibold text-base transition-colors"
                    >
                      Build This Into Your Route
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 3. Safari Park Picker */}
          {activeTopic === 'safari-picker' && (
            <div id="safari-picker">
              <div className="max-w-3xl mb-10">
                <p className="text-[#c87d14] font-semibold uppercase tracking-widest text-sm mb-2">
                  Wildlife Decision Helper
                </p>
                <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#16201c] mb-3">
                  Which Sri Lanka Safari Park Should You Pick?
                </h2>
                <p className="text-lg text-[#4b5853] leading-relaxed">
                  Match your national park to the wildlife you most want to see and the month you are travelling.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                {safariComparison.map((park) => (
                  <article
                    key={park.id}
                    className="bg-white rounded-3xl overflow-hidden border border-[#e7e2d8] shadow-sm flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative h-52 w-full">
                        <SafeImage
                          src={SAFARI_IMAGES[park.id]}
                          alt={park.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1412]/80 via-transparent to-transparent" />
                        <span className="absolute top-4 right-4 px-3.5 py-1.5 rounded-full bg-white/95 text-sm font-semibold text-[#0b7a5c] shadow-sm">
                          {park.bestMonths}
                        </span>
                        <h3 className="absolute bottom-4 left-6 right-6 text-2xl font-serif font-bold text-white">
                          {park.name}
                        </h3>
                      </div>

                      <div className="p-7">
                        <dl className="space-y-2.5 text-base mb-5">
                          <div className="flex gap-2">
                            <dt className="font-semibold text-[#16201c] shrink-0">Best for:</dt>
                            <dd className="text-[#4b5853]">{park.bestFor}</dd>
                          </div>
                          <div className="flex gap-2">
                            <dt className="font-semibold text-[#16201c] shrink-0">Crowd vibe:</dt>
                            <dd className="text-[#4b5853]">{park.crowdLevel}</dd>
                          </div>
                        </dl>

                        <p className="text-base text-[#4b5853] leading-relaxed bg-[#faf8f4] rounded-2xl p-5 border border-[#e7e2d8] mb-6">
                          {park.honestNote}
                        </p>

                        <Link
                          to={`/destination/${park.destinationSlug}`}
                          className="inline-flex items-center gap-2 text-base font-semibold text-[#0b7a5c] hover:text-[#086149] transition-colors"
                        >
                          Open {park.name} Guide
                          <ArrowRight size={16} />
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* 4. Culture, Poya Days & Essentials (Inline Featured Reader Panel — No Right Sidebar) */}
          {activeTopic === 'culture-essentials' && (
            <div id="culture-essentials">
              <div className="max-w-3xl mb-10">
                <p className="text-[#c87d14] font-semibold uppercase tracking-widest text-sm mb-2">
                  Respectful & Smooth Travel
                </p>
                <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#16201c] mb-3">
                  Culture, Poya Days & Practical Essentials
                </h2>
                <p className="text-lg text-[#4b5853] leading-relaxed">
                  Click any card below to expand its full checklist right here on the page.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {cultureAndEssentials.map((card) => {
                  const isOpen = selectedEssentialId === card.id;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleEssential(card.id)}
                      className={`group text-left rounded-3xl p-8 border-2 transition-all cursor-pointer flex flex-col justify-between ${
                        isOpen
                          ? 'bg-[#0b7a5c] text-white border-[#0b7a5c] shadow-lg'
                          : 'bg-white text-[#16201c] border-[#e7e2d8] hover:border-[#0b7a5c] hover:shadow-md'
                      }`}
                    >
                      <div>
                        <span
                          className={`inline-block px-3.5 py-1 rounded-full text-sm font-semibold mb-4 ${
                            isOpen
                              ? 'bg-white/15 text-[#f7a01a]'
                              : 'bg-[#faf8f4] border border-[#e7e2d8] text-[#c87d14]'
                          }`}
                        >
                          {card.audience}
                        </span>
                        <h3 className="text-2xl font-serif font-bold mb-3">
                          {card.title}
                        </h3>
                        <p
                          className={`text-base leading-relaxed mb-5 ${
                            isOpen ? 'text-stone-100' : 'text-[#4b5853]'
                          }`}
                        >
                          {card.summary}
                        </p>
                      </div>
                      <span
                        className={`inline-flex items-center gap-2 text-base font-semibold ${
                          isOpen ? 'text-[#f7a01a]' : 'text-[#0b7a5c] group-hover:text-[#086149]'
                        }`}
                      >
                        {isOpen ? 'Showing full checklist below' : `Read ${card.points.length} practical tips`}
                        <ArrowRight size={16} />
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Inline Expanded Panel for Selected Culture/Essential Card */}
              {selectedEssential && (
                <section
                  aria-label={selectedEssential.title}
                  className="bg-white rounded-3xl p-8 sm:p-10 border-2 border-[#0b7a5c] shadow-lg mb-10"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                    <div>
                      <span className="inline-block px-3.5 py-1 rounded-full bg-[#faf8f4] border border-[#e7e2d8] text-sm font-semibold text-[#c87d14] mb-3">
                        {selectedEssential.audience}
                      </span>
                      <h3 className="text-3xl font-serif font-bold text-[#16201c]">
                        {selectedEssential.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      aria-label="Close guide details"
                      onClick={() => setSelectedEssentialId(null)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#faf8f4] hover:bg-[#e7e2d8] text-[#16201c] text-sm font-semibold cursor-pointer transition-colors"
                    >
                      <X size={16} />
                      Close
                    </button>
                  </div>

                  <p className="text-lg text-[#4b5853] leading-relaxed mb-7 max-w-3xl">
                    {selectedEssential.summary}
                  </p>

                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedEssential.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3.5 text-base text-[#16201c] leading-relaxed bg-[#faf8f4] p-5 rounded-2xl border border-[#e7e2d8]"
                      >
                        <span className="w-2.5 h-2.5 rounded-full bg-[#0b7a5c] mt-2 shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Emergency & Useful Numbers */}
              <div className="bg-[#0d1412] text-white rounded-3xl p-8">
                <div className="flex items-center gap-2.5 text-[#f7a01a] text-sm font-semibold uppercase tracking-widest mb-5">
                  <PhoneCall size={16} />
                  Save These Sri Lanka Helplines
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {emergencyContacts.map((contact) => (
                    <div
                      key={contact.number}
                      className="bg-white/6 border border-white/12 rounded-2xl p-5"
                    >
                      <p className="text-3xl font-serif font-bold text-[#f7a01a] mb-1">
                        {contact.number}
                      </p>
                      <p className="text-base font-semibold text-white mb-1">{contact.label}</p>
                      <p className="text-sm text-stone-300 leading-relaxed">{contact.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 5. Sri Lankan Food & Local Dish Decoder (Inline Featured Dish Panel — No Right Sidebar) */}
          {activeTopic === 'food' && (
            <div id="food">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
                <div className="max-w-2xl">
                  <p className="text-[#c87d14] font-semibold uppercase tracking-widest text-sm mb-2">
                    Eat Like A Local
                  </p>
                  <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#16201c] mb-3">
                    Sri Lankan Food & Local Dish Decoder
                  </h2>
                  <p className="text-lg text-[#4b5853] leading-relaxed">
                    Tap any dish card to open its full tasting notes and local tip right above the grid.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2" role="group" aria-label="Filter local dishes">
                  {foodCategories.map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => setSelectedFoodCategory(category.id)}
                      className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                        selectedFoodCategory === category.id
                          ? 'bg-[#0b7a5c] text-white shadow-sm'
                          : 'bg-white text-[#4b5853] border border-[#e7e2d8] hover:border-[#0b7a5c] hover:text-[#0b7a5c]'
                      }`}
                    >
                      {category.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Inline Expanded Featured Dish Panel */}
              {selectedDish && (
                <section
                  aria-label={selectedDish.name}
                  className="bg-white rounded-3xl p-8 sm:p-10 border-2 border-[#0b7a5c] shadow-lg mb-8"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-sm font-semibold border ${SPICE_BADGE_STYLES[selectedDish.spiceLevel]}`}
                      >
                        <Flame size={14} />
                        {selectedDish.spiceLevel} Spice
                      </span>
                      {selectedDish.isVegetarian && (
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-sm font-semibold bg-[#0b7a5c]/10 text-[#0b7a5c] border border-[#0b7a5c]/20">
                          <Leaf size={14} />
                          Veg Friendly
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      aria-label="Close dish details"
                      onClick={() => setSelectedDishId(null)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#faf8f4] hover:bg-[#e7e2d8] text-[#16201c] text-sm font-semibold cursor-pointer transition-colors"
                    >
                      <X size={16} />
                      Close
                    </button>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    <div className="lg:col-span-2">
                      <h3 className="text-3xl font-serif font-bold text-[#16201c]">
                        {selectedDish.name}
                      </h3>
                      <p className="text-base font-semibold text-[#c87d14] mt-1 mb-4">
                        Local name: {selectedDish.localName}
                      </p>
                      <p className="text-lg text-[#4b5853] leading-relaxed mb-6">
                        {selectedDish.description}
                      </p>

                      <div className="bg-[#faf8f4] rounded-2xl p-6 border border-[#e7e2d8]">
                        <p className="text-sm font-semibold uppercase tracking-wider text-[#c87d14] inline-flex items-center gap-1.5 mb-2">
                          <Sparkles size={15} />
                          Local Tip
                        </p>
                        <p className="text-base text-[#16201c] leading-relaxed">
                          {selectedDish.localTip}
                        </p>
                      </div>
                    </div>

                    <div className="bg-[#faf8f4] rounded-2xl p-6 border border-[#e7e2d8] space-y-5">
                      <div className="flex items-start gap-3 text-base text-[#4b5853]">
                        <Clock size={18} className="text-[#0b7a5c] mt-1 shrink-0" />
                        <div>
                          <p className="font-semibold text-[#16201c]">Best Time to Eat</p>
                          <p>{selectedDish.bestTime}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3 text-base text-[#4b5853]">
                        <MapPin size={18} className="text-[#0b7a5c] mt-1 shrink-0" />
                        <div>
                          <p className="font-semibold text-[#16201c]">Best Region / Place to Try</p>
                          <p>{selectedDish.bestRegion}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
                {filteredDishes.map((dish) => {
                  const spiceStyle = SPICE_BADGE_STYLES[dish.spiceLevel];
                  const isOpen = selectedDishId === dish.id;
                  return (
                    <button
                      key={dish.id}
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleDish(dish.id)}
                      className={`group text-left rounded-3xl p-7 border-2 transition-all cursor-pointer flex flex-col justify-between ${
                        isOpen
                          ? 'bg-[#0b7a5c] text-white border-[#0b7a5c] shadow-lg'
                          : 'bg-white text-[#16201c] border-[#e7e2d8] hover:border-[#0b7a5c] hover:shadow-md'
                      }`}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-4">
                          <span
                            className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-sm font-semibold border ${
                              isOpen ? 'bg-white/15 text-white border-white/25' : spiceStyle
                            }`}
                          >
                            <Flame size={14} />
                            {dish.spiceLevel} Spice
                          </span>
                          {dish.isVegetarian && (
                            <span
                              className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-sm font-semibold border ${
                                isOpen
                                  ? 'bg-white/15 text-[#f7a01a] border-white/25'
                                  : 'bg-[#0b7a5c]/10 text-[#0b7a5c] border-[#0b7a5c]/20'
                              }`}
                            >
                              <Leaf size={14} />
                              Veg Friendly
                            </span>
                          )}
                        </div>

                        <h3 className="text-2xl font-serif font-bold">
                          {dish.name}
                        </h3>
                        <p
                          className={`text-sm font-semibold mt-1 mb-3 ${
                            isOpen ? 'text-[#f7a01a]' : 'text-[#c87d14]'
                          }`}
                        >
                          {dish.localName}
                        </p>
                        <p
                          className={`text-base leading-relaxed line-clamp-2 mb-6 ${
                            isOpen ? 'text-stone-100' : 'text-[#4b5853]'
                          }`}
                        >
                          {dish.description}
                        </p>
                      </div>

                      <span
                        className={`inline-flex items-center gap-2 text-base font-semibold ${
                          isOpen ? 'text-[#f7a01a]' : 'text-[#0b7a5c] group-hover:text-[#086149]'
                        }`}
                      >
                        {isOpen ? 'Showing details above' : 'View details & local tip'}
                        <ArrowRight size={16} />
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Highway & Roadside Food Stops */}
              <div className="bg-white rounded-3xl p-8 border border-[#e7e2d8] shadow-sm">
                <div className="max-w-2xl mb-6">
                  <p className="text-sm font-semibold uppercase tracking-widest text-[#c87d14] mb-1">
                    Road-Trip Traditions
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#16201c]">
                    Ask Your Driver to Stop For These Roadside Treats
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {highwayFoodStops.map((stop) => (
                    <div
                      key={stop.region}
                      className="bg-[#faf8f4] rounded-2xl p-6 border border-[#e7e2d8]"
                    >
                      <p className="text-sm font-semibold text-[#0b7a5c] mb-1.5">
                        {stop.region}
                      </p>
                      <h4 className="text-lg font-serif font-bold text-[#16201c] mb-2">
                        {stop.treat}
                      </h4>
                      <p className="text-base text-[#4b5853] leading-relaxed">{stop.whyStop}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-white border-t border-[#e7e2d8]">
        <div className="container mx-auto px-6 lg:px-12 max-w-5xl text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#16201c] mb-4">
            Want Local Help Planning Your Sri Lanka Journey?
          </h2>
          <p className="text-lg text-[#4b5853] max-w-2xl mx-auto mb-8 leading-relaxed">
            Whether you want to coordinate the Nanu Oya–Ella train luggage transfer, pick the best safari park for your month, or stop at authentic village kitchens—we are happy to help.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/plan-trip"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#0b7a5c] hover:bg-[#086149] text-white font-semibold text-base transition-colors shadow-md"
            >
              Open Smart Route Planner
              <ArrowRight size={18} />
            </Link>
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1fb857] text-[#0d1412] font-semibold text-base transition-colors shadow-md"
            >
              <MessageCircle size={18} />
              Ask Lal on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default TravelGuide;
