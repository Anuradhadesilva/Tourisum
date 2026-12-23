import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Calendar,
  Car,
  Sun,
  Sparkles,
  AlertTriangle,
  MessageCircle,
  BookOpen,
  Compass,
  MapPin,
  ChevronRight,
  Umbrella,
} from 'lucide-react';
import { SafeImage, PlaceDetailDrawer, TourPackageCard } from '../components';
import {
  routeBlueprints,
  tripVibes,
  seasonGuide,
  tourData,
  getRouteBlueprintByDays,
  getSeasonByMonth,
  getDestinationBySlug,
} from '../utils/data';
import { DESTINATION_IMAGES } from '../utils/data/destinationImages';
import { buildWhatsAppUrl } from '../utils/config';
import usePageMeta from '../hooks/usePageMeta';

const parseDaysParam = (rawDays) => {
  const parsed = parseInt(rawDays, 10);
  if (parsed === 5 || parsed === 7 || parsed === 10) {
    return parsed;
  }
  return 7;
};

const parseMonthParam = (rawMonth) => {
  const parsed = parseInt(rawMonth, 10);
  if (parsed >= 1 && parsed <= 12) {
    return parsed;
  }
  return 1;
};

const PlanTrip = () => {
  const [searchParams] = useSearchParams();
  const [selectedDays, setSelectedDays] = useState(() =>
    parseDaysParam(searchParams.get('days'))
  );
  const [selectedMonth, setSelectedMonth] = useState(() =>
    parseMonthParam(searchParams.get('month'))
  );
  const [selectedVibe, setSelectedVibe] = useState('relaxed');
  const [selectedPlace, setSelectedPlace] = useState(null);

  usePageMeta({
    title: 'Smart Sri Lanka Route Planner',
    description:
      'Build your ideal 5, 7, or 10-day Sri Lanka route matched to your travel month, monsoon coast, and travel style — with real driving times and instant WhatsApp handoff.',
  });

  const route = getRouteBlueprintByDays(selectedDays);
  const season = getSeasonByMonth(selectedMonth);
  const activeVibe =
    tripVibes.find((item) => item.id === selectedVibe) || tripVibes[0];
  const recommendedTour = tourData.find(
    (tour) => tour.id === route.recommendedTourId
  );

  const routeNames = route.stops.map((stop) => stop.place).join(' → ');
  const customWhatsAppMessage = [
    `Hi SL Tours! I built a custom Sri Lanka route on your Smart Planner:`,
    `• Trip Length: ${route.days} Days (${route.title})`,
    `• Travel Month: ${season.month} (Best Coast: ${season.bestCoast})`,
    `• Travel Style: ${activeVibe.label}`,
    `• Route: ${routeNames}`,
    `Can you help refine this itinerary and share pricing?`,
  ].join('\n');

  const whatsAppUrl = buildWhatsAppUrl(customWhatsAppMessage);

  return (
    <div className="bg-[#faf8f4] text-[#16201c] min-h-screen pb-24">
      {/* Hero Banner */}
      <div className="relative h-[48vh] min-h-[420px] pt-24 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <SafeImage
            src={DESTINATION_IMAGES.galleFort}
            alt="Smart Sri Lanka Route Planner"
            loading="eager"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0d1412]/65" />
        </div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <h4 className="text-[#f7a01a] font-semibold uppercase tracking-widest text-sm mb-3 drop-shadow-md">
            Plan Smarter, See More, Book Locally
          </h4>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white mb-5 drop-shadow-xl">
            Smart Sri Lanka Route Planner
          </h1>
          <p className="text-lg sm:text-xl text-stone-200 max-w-2xl mx-auto leading-relaxed">
            Pick your days, travel month, and vibe — we&apos;ll match you to the smartest island loop, the sunniest coast, and real driving times.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 max-w-6xl -mt-10 relative z-20 space-y-12">
        {/* Step Controls Card */}
        <section className="bg-white rounded-3xl p-8 sm:p-10 border border-[#e7e2d8] shadow-lg space-y-8">
          {/* 1. Days Selector */}
          <div>
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0b7a5c] mb-3">
              <Calendar size={17} /> 1. How many days do you have?
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {routeBlueprints.map((blueprint) => {
                const isSelected = blueprint.days === selectedDays;
                return (
                  <button
                    key={blueprint.id}
                    type="button"
                    onClick={() => setSelectedDays(blueprint.days)}
                    aria-pressed={isSelected}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#0b7a5c] text-white border-[#0b7a5c] shadow-md'
                        : 'bg-[#faf8f4] text-[#16201c] border-[#e7e2d8] hover:border-[#0b7a5c]'
                    }`}
                  >
                    <div className="text-xl font-serif font-bold">
                      {blueprint.days} Days
                    </div>
                    <div
                      className={`text-sm mt-1 ${
                        isSelected ? 'text-stone-200' : 'text-[#4b5853]'
                      }`}
                    >
                      {blueprint.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Travel Month Selector */}
          <div>
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0b7a5c] mb-3">
              <Sun size={17} /> 2. Which month are you visiting?
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-2">
              {seasonGuide.map((item) => {
                const isSelected = item.monthIndex === selectedMonth;
                return (
                  <button
                    key={item.month}
                    type="button"
                    onClick={() => setSelectedMonth(item.monthIndex)}
                    aria-pressed={isSelected}
                    className={`py-2.5 rounded-xl text-base font-semibold transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#0b7a5c] text-white shadow-md'
                        : 'bg-[#faf8f4] text-[#4b5853] border border-[#e7e2d8] hover:border-[#0b7a5c] hover:text-[#0b7a5c]'
                    }`}
                  >
                    {item.shortMonth}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Travel Vibe Selector */}
          <div>
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0b7a5c] mb-3">
              <Sparkles size={17} /> 3. What is your travel vibe?
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {tripVibes.map((vibe) => {
                const isSelected = vibe.id === selectedVibe;
                return (
                  <button
                    key={vibe.id}
                    type="button"
                    onClick={() => setSelectedVibe(vibe.id)}
                    aria-pressed={isSelected}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#0d1412] text-white border-[#0d1412] shadow-md'
                        : 'bg-[#faf8f4] text-[#16201c] border-[#e7e2d8] hover:border-[#0b7a5c]'
                    }`}
                  >
                    <div className="text-lg font-serif font-bold">
                      {vibe.label}
                    </div>
                    <div
                      className={`text-sm mt-1 leading-snug ${
                        isSelected ? 'text-stone-300' : 'text-[#4b5853]'
                      }`}
                    >
                      {vibe.subtitle}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Live Smart Recommendation Output */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 8 Cols: Season Match + Stop-by-Stop Route */}
          <div className="lg:col-span-8 space-y-8">
            {/* Monsoon Coast Match Card */}
            <section className="bg-white rounded-3xl p-8 border border-[#e7e2d8] shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0b7a5c] text-white text-sm font-bold">
                  <Sun size={16} /> {season.month} Best Coast: {season.bestCoast}
                </span>
                <span className="text-sm font-semibold text-[#c87d14]">
                  Top Beaches: {season.topBeaches.join(' • ')}
                </span>
              </div>
              <p className="text-base text-[#4b5853] leading-relaxed mb-4">
                {season.monsoonSummary}
              </p>

              {season.coastKey === 'east' && (
                <div className="bg-[#faf8f4] border-l-4 border-[#c87d14] rounded-r-2xl p-4 mb-4">
                  <p className="text-base font-medium text-[#16201c]">
                    <strong>Smart {season.month} Coast Swap:</strong>{' '}
                    {route.eastCoastSwapNote}
                  </p>
                </div>
              )}

              <div className="flex items-start gap-2.5 text-base text-[#4b5853]">
                <Umbrella
                  size={18}
                  className="text-[#c87d14] flex-shrink-0 mt-1"
                />
                <span>{season.avoidNote}</span>
              </div>
            </section>

            {/* Recommended Loop with Real Drive Times */}
            <section className="bg-white rounded-3xl p-8 border border-[#e7e2d8] shadow-sm">
              <h4 className="text-[#c87d14] font-semibold uppercase tracking-widest text-sm mb-2">
                Your Recommended {route.days}-Day Loop
              </h4>
              <h2 className="text-3xl font-serif font-bold text-[#16201c] mb-3">
                {route.title}
              </h2>
              <p className="text-base text-[#4b5853] leading-relaxed mb-8">
                {route.summary}
              </p>

              <div className="space-y-4">
                {route.stops.map((stop, index) => {
                  const linkedPlace = stop.placeSlug
                    ? getDestinationBySlug(stop.placeSlug)
                    : null;

                  return (
                    <div
                      key={`${route.id}-${index}-${stop.place}`}
                      className="flex gap-5 bg-[#faf8f4] p-5 rounded-2xl border border-[#e7e2d8]"
                    >
                      <div className="flex-shrink-0 flex flex-col items-center">
                        <div className="w-10 h-10 flex-shrink-0 rounded-full bg-[#0b7a5c] text-white font-bold flex items-center justify-center text-base">
                          {index + 1}
                        </div>
                        {index !== route.stops.length - 1 && (
                          <div className="w-0.5 flex-1 bg-[#e7e2d8] mt-1.5" />
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                          <h3 className="text-xl font-serif font-bold text-[#16201c] flex items-center gap-1.5">
                            <MapPin size={17} className="text-[#0b7a5c]" />
                            {stop.place}
                          </h3>
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#e7e2d8] text-sm font-semibold text-[#c87d14]">
                            <Car size={14} /> {stop.driveTimeFromPrev}
                          </span>
                        </div>
                        <p className="text-base text-[#4b5853] leading-relaxed">
                          {stop.highlight}
                        </p>

                        {linkedPlace && (
                          <button
                            type="button"
                            onClick={() => setSelectedPlace(linkedPlace)}
                            className="mt-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold bg-[#0b7a5c]/10 border border-[#0b7a5c]/40 text-[#0b7a5c] hover:bg-[#0b7a5c] hover:text-white transition-colors cursor-pointer"
                          >
                            <BookOpen size={15} />
                            <span>
                              Explore {linkedPlace.name} &mdash; History &amp;
                              Photos
                            </span>
                            <ChevronRight size={15} />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Vibe Tip + Mistake Warning */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-3xl p-7 border border-[#0b7a5c]/25 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0b7a5c] mb-2">
                  <Compass size={18} /> Tailored {activeVibe.label} Tip
                </div>
                <p className="text-base text-[#4b5853] leading-relaxed">
                  {route.vibeNotes[selectedVibe]}
                </p>
              </div>

              <div className="bg-white rounded-3xl p-7 border border-[#c87d14]/25 shadow-sm">
                <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#c87d14] mb-2">
                  <AlertTriangle size={18} /> Avoid This Common Mistake
                </div>
                <p className="text-base font-semibold text-[#16201c] mb-1">
                  {route.mistakeWarning.wrongRoute}
                </p>
                <p className="text-base text-[#4b5853] leading-relaxed">
                  {route.mistakeWarning.explanation}
                </p>
              </div>
            </div>
          </div>

          {/* Right 4 Cols: Sticky WhatsApp Summary & Matching Tour */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <div className="bg-[#0d1412] text-white rounded-3xl p-8 shadow-xl">
              <h4 className="text-[#f7a01a] font-semibold uppercase tracking-widest text-sm mb-2">
                Your Custom Blueprint
              </h4>
              <h3 className="text-2xl font-serif font-bold mb-5">
                {route.days} Days in {season.month}
              </h3>

              <dl className="space-y-3 text-base border-y border-white/15 py-5 mb-6">
                <div className="flex justify-between gap-2">
                  <dt className="text-stone-400">Best Coast</dt>
                  <dd className="font-semibold text-right">
                    {season.bestCoast}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-stone-400">Travel Vibe</dt>
                  <dd className="font-semibold">{activeVibe.label}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-stone-400">Route Stops</dt>
                  <dd className="font-semibold">{route.stops.length} Legs</dd>
                </div>
              </dl>

              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 w-full py-4 px-5 rounded-full bg-[#25D366] hover:bg-[#1ea853] text-white font-bold text-base transition-colors shadow-lg text-center"
              >
                <MessageCircle size={20} /> Send This Custom Route on WhatsApp
              </a>

              <Link
                to={`/contact?tour=${encodeURIComponent(`${route.days}-Day ${activeVibe.label} Route (${season.month})`)}`}
                className="mt-3 flex items-center justify-center w-full py-3.5 px-5 rounded-full border border-white/25 hover:bg-white/10 text-white font-semibold text-base transition-colors"
              >
                Request Quote via Email Form
              </Link>
            </div>

            {recommendedTour && (
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-[#4b5853] mb-3 px-1">
                  Closest Ready-Made Package
                </h4>
                <TourPackageCard tour={recommendedTour} />
              </div>
            )}
          </aside>
        </div>
      </div>

      <PlaceDetailDrawer
        destination={selectedPlace}
        onClose={() => setSelectedPlace(null)}
      />
    </div>
  );
};

export default PlanTrip;
