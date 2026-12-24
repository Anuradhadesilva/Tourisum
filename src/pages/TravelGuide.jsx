import React, { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Binoculars,
  Car,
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
} from 'lucide-react';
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
import { buildWhatsAppUrl } from '../utils/config';
import usePageMeta from '../hooks/usePageMeta';

const SPICE_BADGE_STYLES = {
  Mild: 'bg-[#0b7a5c]/10 text-[#0b7a5c] border-[#0b7a5c]/20',
  Medium: 'bg-[#c87d14]/12 text-[#9a5f0c] border-[#c87d14]/25',
  Fiery: 'bg-[#b91c1c]/10 text-[#991b1b] border-[#b91c1c]/20',
};

const SECTION_LINKS = [
  { href: '#drive-times', label: 'Real Drive Times', icon: Car },
  { href: '#train-hack', label: 'Kandy–Ella Train Hack', icon: TrainFront },
  { href: '#safari-picker', label: 'Safari Park Picker', icon: Binoculars },
  { href: '#culture-essentials', label: 'Culture & Poya Days', icon: Info },
  { href: '#food', label: 'Local Food Decoder', icon: Utensils },
];

const TravelGuide = () => {
  const location = useLocation();
  const [selectedFoodCategory, setSelectedFoodCategory] = useState('all');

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

  useEffect(() => {
    if (!location.hash) {
      return;
    }
    const targetId = location.hash.slice(1);
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, [location.hash]);

  const filteredDishes = useMemo(() => {
    if (selectedFoodCategory === 'all') {
      return localDishes;
    }
    if (selectedFoodCategory === 'vegetarian') {
      return localDishes.filter((dish) => dish.isVegetarian);
    }
    return localDishes.filter((dish) => dish.category === selectedFoodCategory);
  }, [selectedFoodCategory]);

  const whatsAppHref = buildWhatsAppUrl(
    'Ayubowan Lal! I was reading your Sri Lanka Travel & Food Guide and would love help planning my trip.'
  );

  return (
    <main className="min-h-screen bg-[#faf8f4] text-[#16201c]">
      {/* Hero */}
      <section className="bg-[#0d1412] text-white pt-32 pb-20 border-b border-white/10">
        <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-[#f7a01a] text-xs font-semibold uppercase tracking-[0.2em] mb-6">
              <Compass size={14} />
              Insider Island Knowledge · International & Local Travelers
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight leading-tight mb-6">
              Sri Lanka Travel & Food Guide
            </h1>
            <p className="text-lg sm:text-xl text-stone-300 leading-relaxed mb-10">
              The real-world local knowledge that map apps and generic brochures leave out—honest drive times, the Kandy–Ella train hack, which safari park fits your month, Poya Day & temple etiquette, and what Sri Lankan dishes to order on the road.
            </p>
          </div>

          {/* Quick Jump Pills */}
          <nav aria-label="Travel guide sections" className="flex flex-wrap gap-3">
            {SECTION_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-[#0b7a5c] text-stone-100 text-sm font-medium border border-white/15 transition-colors"
                >
                  <Icon size={16} className="text-[#f7a01a]" />
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      </section>

      {/* Section 1: Real Drive-Time Reality Matrix */}
      <section id="drive-times" className="py-20 bg-[#faf8f4] scroll-mt-24">
        <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
          <div className="max-w-3xl mb-12">
            <h4 className="text-[#c87d14] font-semibold uppercase tracking-widest text-sm mb-2">
              Road Reality
            </h4>
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#16201c] mb-4">
              Real Sri Lanka Drive-Time Matrix
            </h2>
            <p className="text-base sm:text-lg text-[#4b5853] leading-relaxed">
              Sri Lanka looks compact on a map, but winding mountain roads and lively town corridors mean 100 km in the Hill Country takes much longer than on an expressway. Use these realistic door-to-door estimates to avoid rushed days.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {driveTimeMatrix.map((leg) => (
              <article
                key={leg.id}
                className="bg-white rounded-2xl p-6 border border-[#e7e2d8] shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="text-lg font-serif font-bold text-[#16201c]">
                      {leg.from} <span className="text-[#c87d14]">→</span> {leg.to}
                    </h3>
                    <p className="text-xs font-medium uppercase tracking-wider text-[#64706b] mt-1">
                      {leg.distanceKm} km · {leg.roadType}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0b7a5c]/10 text-[#0b7a5c] text-sm font-bold shrink-0">
                    <Clock size={14} />
                    {leg.realTime}
                  </span>
                </div>
                <p className="text-sm text-[#4b5853] leading-relaxed">{leg.note}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Kandy–Ella Scenic Train Hack */}
      <section id="train-hack" className="py-20 bg-white border-y border-[#e7e2d8] scroll-mt-24">
        <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
          <div className="bg-[#0d1412] text-white rounded-3xl p-8 sm:p-12 shadow-xl overflow-hidden">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10 pb-8 border-b border-white/10">
              <div className="max-w-2xl">
                <span className="inline-flex items-center gap-2 text-[#f7a01a] text-xs font-semibold uppercase tracking-[0.2em] mb-3">
                  <TrainFront size={15} />
                  {trainGuide.eyebrow}
                </span>
                <h2 className="text-3xl lg:text-4xl font-serif font-bold text-white mb-4">
                  {trainGuide.title}
                </h2>
                <p className="text-stone-300 text-base sm:text-lg leading-relaxed">
                  {trainGuide.summary}
                </p>
              </div>

              <div className="bg-white/10 border border-white/15 rounded-2xl p-5 shrink-0">
                <p className="text-xs uppercase tracking-widest text-[#f7a01a] font-semibold mb-1">
                  Insider Sweet-Spot Stretch
                </p>
                <p className="text-xl font-serif font-bold text-white">
                  {trainGuide.sweetSpotRoute}
                </p>
                <p className="text-sm text-stone-300 mt-1">
                  Scenic ride time: <strong className="text-white">{trainGuide.sweetSpotDuration}</strong>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {trainGuide.highlights.map((item) => (
                <div
                  key={item.title}
                  className="bg-white/5 border border-white/10 rounded-2xl p-6"
                >
                  <h3 className="text-lg font-serif font-bold text-[#f7a01a] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-stone-200 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
              <p className="text-sm text-stone-300 max-w-2xl">
                Travelling with SL Tours? We drop you at Nanu Oya station, carry all your bags safely by road, and welcome you right outside Ella station.
              </p>
              <Link
                to="/plan-trip"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0b7a5c] hover:bg-[#086149] text-white font-semibold text-sm transition-colors"
              >
                Build This Into Your Route
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Safari Park Picker */}
      <section id="safari-picker" className="py-20 bg-[#faf8f4] scroll-mt-24">
        <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
          <div className="max-w-3xl mb-12">
            <h4 className="text-[#c87d14] font-semibold uppercase tracking-widest text-sm mb-2">
              Wildlife Decision Helper
            </h4>
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#16201c] mb-4">
              Which Sri Lanka Safari Park Should You Pick?
            </h2>
            <p className="text-base sm:text-lg text-[#4b5853] leading-relaxed">
              Every national park in Sri Lanka has a distinct personality and peak season. Match your park to what you most want to see—and when you are visiting.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {safariComparison.map((park) => (
              <article
                key={park.id}
                className="bg-white rounded-3xl p-7 border border-[#e7e2d8] shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <h3 className="text-2xl font-serif font-bold text-[#16201c]">
                      {park.name}
                    </h3>
                    <span className="px-3 py-1 rounded-full bg-[#faf8f4] border border-[#e7e2d8] text-xs font-semibold text-[#0b7a5c]">
                      {park.bestMonths}
                    </span>
                  </div>

                  <dl className="space-y-2.5 text-sm mb-5">
                    <div className="flex gap-2">
                      <dt className="font-semibold text-[#16201c] shrink-0">Best for:</dt>
                      <dd className="text-[#4b5853]">{park.bestFor}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="font-semibold text-[#16201c] shrink-0">Crowd vibe:</dt>
                      <dd className="text-[#4b5853]">{park.crowdLevel}</dd>
                    </div>
                  </dl>

                  <p className="text-sm text-[#4b5853] leading-relaxed bg-[#faf8f4] rounded-xl p-4 border border-[#e7e2d8]/80 mb-6">
                    {park.honestNote}
                  </p>
                </div>

                <Link
                  to={`/destination/${park.destinationSlug}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b7a5c] hover:text-[#086149] transition-colors"
                >
                  Open {park.name} Guide
                  <ArrowRight size={15} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Culture, Poya Days & Essentials */}
      <section id="culture-essentials" className="py-20 bg-white border-y border-[#e7e2d8] scroll-mt-24">
        <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
          <div className="max-w-3xl mb-12">
            <h4 className="text-[#c87d14] font-semibold uppercase tracking-widest text-sm mb-2">
              Respectful & Smooth Travel
            </h4>
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#16201c] mb-4">
              Culture, Poya Days & Practical Essentials
            </h2>
            <p className="text-base sm:text-lg text-[#4b5853] leading-relaxed">
              Helpful reminders for both international visitors and Sri Lankan families heading out on an island road trip.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 mb-12">
            {cultureAndEssentials.map((card) => (
              <article
                key={card.id}
                className="bg-[#faf8f4] rounded-3xl p-7 border border-[#e7e2d8]"
              >
                <span className="inline-block px-3 py-1 rounded-full bg-white border border-[#e7e2d8] text-xs font-semibold uppercase tracking-wider text-[#c87d14] mb-3">
                  {card.audience}
                </span>
                <h3 className="text-2xl font-serif font-bold text-[#16201c] mb-3">
                  {card.title}
                </h3>
                <p className="text-sm sm:text-base text-[#4b5853] leading-relaxed mb-5">
                  {card.summary}
                </p>
                <ul className="space-y-3">
                  {card.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm text-[#16201c] leading-relaxed">
                      <span className="w-2 h-2 rounded-full bg-[#0b7a5c] mt-2 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Emergency & Useful Numbers */}
          <div className="bg-[#0d1412] text-white rounded-3xl p-7 sm:p-9">
            <div className="flex items-center gap-2.5 text-[#f7a01a] text-xs font-semibold uppercase tracking-[0.2em] mb-4">
              <PhoneCall size={15} />
              Save These Sri Lanka Helplines
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {emergencyContacts.map((contact) => (
                <div
                  key={contact.number}
                  className="bg-white/5 border border-white/10 rounded-2xl p-5"
                >
                  <p className="text-2xl font-serif font-bold text-[#f7a01a] mb-1">
                    {contact.number}
                  </p>
                  <p className="text-sm font-semibold text-white mb-1">{contact.label}</p>
                  <p className="text-xs text-stone-300 leading-relaxed">{contact.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Sri Lankan Food & Local Dish Decoder */}
      <section id="food" className="py-20 bg-[#faf8f4] scroll-mt-24">
        <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <h4 className="text-[#c87d14] font-semibold uppercase tracking-widest text-sm mb-2">
                Eat Like A Local
              </h4>
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#16201c] mb-4">
                Sri Lankan Food & Local Dish Decoder
              </h2>
              <p className="text-base sm:text-lg text-[#4b5853] leading-relaxed">
                Skip the guesswork at local menus and roadside stalls—here is what every iconic Sri Lankan dish actually is, how spicy it gets, and the best region to taste it fresh.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter local dishes">
              {foodCategories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedFoodCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {filteredDishes.map((dish) => {
              const spiceStyle = SPICE_BADGE_STYLES[dish.spiceLevel];
              return (
                <article
                  key={dish.id}
                  className="bg-white rounded-3xl p-7 border border-[#e7e2d8] shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      <span
                        className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold border ${spiceStyle}`}
                      >
                        <Flame size={12} />
                        {dish.spiceLevel} Spice
                      </span>
                      {dish.isVegetarian && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-[#0b7a5c]/10 text-[#0b7a5c] border border-[#0b7a5c]/20">
                          <Leaf size={12} />
                          Veg Friendly
                        </span>
                      )}
                    </div>

                    <h3 className="text-2xl font-serif font-bold text-[#16201c]">
                      {dish.name}
                    </h3>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#c87d14] mt-1 mb-4">
                      Local name: {dish.localName}
                    </p>

                    <p className="text-sm text-[#4b5853] leading-relaxed mb-5">
                      {dish.description}
                    </p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-[#e7e2d8]">
                    <div className="flex items-start gap-2 text-xs text-[#4b5853]">
                      <Clock size={14} className="text-[#0b7a5c] mt-0.5 shrink-0" />
                      <span>
                        <strong className="text-[#16201c]">Best time:</strong> {dish.bestTime}
                      </span>
                    </div>
                    <div className="flex items-start gap-2 text-xs text-[#4b5853]">
                      <MapPin size={14} className="text-[#0b7a5c] mt-0.5 shrink-0" />
                      <span>
                        <strong className="text-[#16201c]">Where to try:</strong> {dish.bestRegion}
                      </span>
                    </div>
                    <div className="bg-[#faf8f4] rounded-xl p-3.5 border border-[#e7e2d8]/80 text-xs text-[#16201c] leading-relaxed">
                      <span className="font-semibold text-[#c87d14] inline-flex items-center gap-1 mr-1">
                        <Sparkles size={12} />
                        Local tip:
                      </span>
                      {dish.localTip}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Highway & Roadside Food Stops */}
          <div className="bg-white rounded-3xl p-8 border border-[#e7e2d8] shadow-sm">
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#c87d14] mb-2">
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
                  className="bg-[#faf8f4] rounded-2xl p-5 border border-[#e7e2d8]"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#0b7a5c] mb-1.5">
                    {stop.region}
                  </p>
                  <h4 className="text-base font-serif font-bold text-[#16201c] mb-2">
                    {stop.treat}
                  </h4>
                  <p className="text-xs text-[#4b5853] leading-relaxed">{stop.whyStop}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 bg-white border-t border-[#e7e2d8]">
        <div className="container mx-auto px-6 lg:px-12 max-w-5xl text-center">
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#16201c] mb-4">
            Want Local Help Planning Your Sri Lanka Journey?
          </h2>
          <p className="text-base sm:text-lg text-[#4b5853] max-w-2xl mx-auto mb-8 leading-relaxed">
            Whether you want to coordinate the Nanu Oya–Ella train luggage transfer, pick the best safari park for your month, or stop at authentic village kitchens along the way—we are happy to help.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/plan-trip"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#0b7a5c] hover:bg-[#086149] text-white font-semibold transition-colors shadow-md"
            >
              Open Smart Route Planner
              <ArrowRight size={17} />
            </Link>
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1fb857] text-[#0d1412] font-semibold transition-colors shadow-md"
            >
              <MessageCircle size={17} />
              Ask Lal on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default TravelGuide;
