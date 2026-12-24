import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  Clock,
  Sun,
  Mountain,
  MapPin,
  Sparkles,
  MessageCircle,
  Footprints,
  Backpack,
  Car,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
  BookOpen,
} from 'lucide-react';
import { SafeImage, TourPackageCard } from '../components';
import { getDestinationBySlug, tourData } from '../utils/data';
import { buildWhatsAppUrl } from '../utils/config';
import usePageMeta from '../hooks/usePageMeta';

const DestinationGuide = () => {
  const { slug } = useParams();
  const destination = getDestinationBySlug(slug);
  const [selectedWonderIndex, setSelectedWonderIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const destinationJsonLd = useMemo(() => {
    if (!destination) {
      return null;
    }
    return {
      '@context': 'https://schema.org',
      '@type': 'TouristDestination',
      name: destination.name,
      description: destination.description,
      image: destination.image,
      touristType: destination.category,
    };
  }, [destination]);

  usePageMeta({
    title: destination
      ? `${destination.name} Travel Guide & History`
      : 'Destination Not Found',
    description: destination
      ? destination.description
      : 'The requested Sri Lanka destination guide could not be found.',
    jsonLd: destinationJsonLd,
  });

  useEffect(() => {
    if (lightboxIndex === null || !destination) {
      return undefined;
    }

    const total = destination.gallery.length;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % total);
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + total) % total);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, destination]);

  if (!destination) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#faf8f4] text-[#16201c] px-6 pt-24 text-center">
        <h1 className="text-4xl font-serif font-bold mb-4">
          Destination Not Found
        </h1>
        <p className="text-[#4b5853] max-w-md mb-8">
          We couldn’t find that destination guide. Browse all curated Sri Lanka places below.
        </p>
        <Link
          to="/destinations"
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#0b7a5c] hover:bg-[#086149] text-white rounded-full font-semibold transition-colors"
        >
          <ArrowLeft size={18} /> Back to Discover Sri Lanka
        </Link>
      </div>
    );
  }

  const safeWonderIndex =
    selectedWonderIndex < destination.wonders.length ? selectedWonderIndex : 0;
  const activeWonder = destination.wonders[safeWonderIndex];

  const relatedTours = tourData.filter((tour) =>
    destination.relatedTourIds.includes(tour.id)
  );

  const whatsAppUrl = buildWhatsAppUrl(
    `Hi! I just read your guide to ${destination.name} and would love to include it in my Sri Lanka trip.`
  );

  const stepLightbox = (delta) => {
    const total = destination.gallery.length;
    setLightboxIndex((prev) => (prev + delta + total) % total);
  };

  return (
    <div className="bg-[#faf8f4] text-[#16201c] min-h-screen pb-24">
      {/* Editorial Hero */}
      <div className="relative h-[68vh] min-h-[520px] w-full">
        <SafeImage
          src={destination.image}
          alt={destination.name}
          loading="eager"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1412]/90 via-[#0d1412]/40 to-[#0d1412]/25" />

        <div className="absolute top-28 left-6 z-20">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 text-white bg-[#0d1412]/55 px-4 py-2 rounded-full backdrop-blur-md hover:bg-[#0d1412]/80 transition-all border border-white/15"
          >
            <ArrowLeft size={18} /> All Destinations
          </Link>
        </div>

        <div className="absolute bottom-14 left-0 w-full px-6 z-10">
          <div className="container max-w-6xl mx-auto">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="inline-flex items-center gap-1.5 bg-[#0b7a5c] text-white px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider shadow-md">
                <MapPin size={14} /> {destination.region}
              </span>
              {destination.quickFacts.unesco && (
                <span className="inline-flex items-center gap-1.5 bg-[#f7a01a] text-[#0d1412] px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-md">
                  <Award size={14} /> UNESCO World Heritage
                </span>
              )}
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-3 drop-shadow-lg">
              {destination.name}
            </h1>
            <p className="text-xl text-stone-200 max-w-2xl">
              {destination.subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Quick Facts Bar */}
      <div className="container max-w-6xl mx-auto px-6 -mt-8 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-[#e7e2d8] shadow-md">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c87d14] mb-1.5">
              <Sun size={15} /> Best Time of Day
            </div>
            <p className="text-base font-semibold text-[#16201c]">
              {destination.quickFacts.bestTimeOfDay}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-[#e7e2d8] shadow-md">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c87d14] mb-1.5">
              <Clock size={15} /> Duration Needed
            </div>
            <p className="text-base font-semibold text-[#16201c]">
              {destination.quickFacts.durationNeeded}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-[#e7e2d8] shadow-md">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c87d14] mb-1.5">
              <Mountain size={15} /> Highlight
            </div>
            <p className="text-base font-semibold text-[#16201c]">
              {destination.quickFacts.elevationOrType}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-[#e7e2d8] shadow-md">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c87d14] mb-1.5">
              <Award size={15} /> Status
            </div>
            <p className="text-base font-semibold text-[#16201c]">
              {destination.quickFacts.unesco
                ? 'UNESCO World Heritage'
                : 'Signature Sri Lanka Stop'}
            </p>
          </div>
        </div>
      </div>

      {/* Main Editorial Content */}
      <div className="container max-w-6xl mx-auto px-6 mt-16 space-y-16">
        {/* 1. Pull Quote & 3-Chapter Legend */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-[#e7e2d8] shadow-sm">
          <h4 className="text-[#c87d14] font-semibold uppercase tracking-widest text-xs mb-2">
            The Story &amp; Majesty
          </h4>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#16201c] mb-6">
            History &amp; Local Legend
          </h2>

          <blockquote className="border-l-4 border-[#f7a01a] pl-6 py-2 mb-10 bg-[#faf8f4] rounded-r-2xl pr-6">
            <p className="font-serif italic text-xl sm:text-2xl text-[#16201c] leading-snug">
              &ldquo;{destination.pullQuote}&rdquo;
            </p>
          </blockquote>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {destination.storyChapters.map((chapter, index) => (
              <div
                key={chapter.title}
                className="bg-[#faf8f4] rounded-2xl p-7 border border-[#e7e2d8] flex flex-col"
              >
                <span className="text-xs font-bold uppercase tracking-wider text-[#0b7a5c] mb-2.5">
                  0{index + 1} &bull; {chapter.era}
                </span>
                <h3 className="text-2xl font-serif font-bold text-[#16201c] mb-3 leading-snug">
                  {chapter.title}
                </h3>
                <p className="text-base text-[#4b5853] leading-relaxed">
                  {chapter.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Interactive Must-See Wonders Walkthrough */}
        <section>
          <div className="mb-8">
            <h4 className="text-[#c87d14] font-semibold uppercase tracking-widest text-xs mb-2">
              Interactive Exploration
            </h4>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#16201c]">
              Must-See Wonders Inside {destination.name}
            </h2>
            <p className="text-[#4b5853] mt-2">
              Select each highlight to uncover the architecture, nature, and hidden facts locals love to share.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Selectable Wonder Tabs */}
            <div className="lg:col-span-5 space-y-3">
              {destination.wonders.map((wonder, index) => {
                const isSelected = index === safeWonderIndex;
                return (
                  <button
                    key={wonder.title}
                    type="button"
                    onClick={() => setSelectedWonderIndex(index)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
                      isSelected
                        ? 'bg-[#0b7a5c] text-white border-[#0b7a5c] shadow-lg'
                        : 'bg-white text-[#16201c] border-[#e7e2d8] hover:border-[#0b7a5c]/50'
                    }`}
                  >
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-[#faf8f4] text-[#0b7a5c] border border-[#e7e2d8]'
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <div>
                      <div className="font-serif font-bold text-lg">
                        {wonder.title}
                      </div>
                      <div
                        className={`text-sm mt-0.5 ${
                          isSelected ? 'text-stone-200' : 'text-[#4b5853]'
                        }`}
                      >
                        {wonder.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Wonder Card */}
            <div className="lg:col-span-7 bg-white rounded-3xl overflow-hidden border border-[#e7e2d8] shadow-sm">
              {activeWonder.image && (
                <div className="relative aspect-[16/9] overflow-hidden">
                  <SafeImage
                    src={activeWonder.image}
                    alt={activeWonder.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1412]/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white bg-[#0d1412]/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15">
                    <BookOpen size={14} className="text-[#f7a01a]" /> Wonder 0
                    {safeWonderIndex + 1} of 0{destination.wonders.length}
                  </div>
                </div>
              )}

              <div className="p-8">
                {!activeWonder.image && (
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0b7a5c] bg-[#0b7a5c]/10 px-3.5 py-1.5 rounded-full mb-4">
                    <BookOpen size={14} /> Wonder 0{safeWonderIndex + 1} of 0
                    {destination.wonders.length}
                  </div>
                )}
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#16201c] mb-2">
                  {activeWonder.title}
                </h3>
                <p className="text-sm font-semibold text-[#c87d14] uppercase tracking-wider mb-5">
                  {activeWonder.subtitle}
                </p>
                <p className="text-base sm:text-lg text-[#4b5853] leading-relaxed mb-6">
                  {activeWonder.detail}
                </p>

                <div className="bg-[#faf8f4] border border-[#e7e2d8] rounded-2xl p-6">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#c87d14] mb-2">
                    <Sparkles size={15} /> Did You Know?
                  </div>
                  <p className="text-base text-[#16201c] leading-relaxed font-medium">
                    {activeWonder.didYouKnow}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Before You Go Practical Cheat Sheet */}
        <section>
          <div className="mb-8">
            <h4 className="text-[#c87d14] font-semibold uppercase tracking-widest text-xs mb-2">
              Practical Planning
            </h4>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#16201c]">
              Before You Go Cheat Sheet
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-white rounded-2xl p-6 border border-[#e7e2d8]">
              <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0b7a5c] mb-2">
                <Footprints size={17} /> Difficulty &amp; Pace
              </div>
              <p className="text-base text-[#4b5853] leading-relaxed">
                {destination.beforeYouGo.difficulty}
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#e7e2d8]">
              <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0b7a5c] mb-2">
                <Backpack size={17} /> Dress Code &amp; Pack
              </div>
              <p className="text-base text-[#4b5853] leading-relaxed">
                {destination.beforeYouGo.dressAndPack}
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#e7e2d8]">
              <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0b7a5c] mb-2">
                <Car size={17} /> Getting Here (Drive Times)
              </div>
              <p className="text-base text-[#4b5853] leading-relaxed">
                From nearby stops &mdash; {destination.beforeYouGo.driveTimes}
              </p>
            </div>
            <div className="bg-white rounded-2xl p-6 border border-[#e7e2d8]">
              <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0b7a5c] mb-2">
                <Calendar size={17} /> Best Season
              </div>
              <p className="text-base text-[#4b5853] leading-relaxed">
                {destination.beforeYouGo.bestSeason}
              </p>
            </div>
          </div>
        </section>

        {/* 4. Do This vs. Avoid This Local Expert Box */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-3xl p-8 border border-[#0b7a5c]/25 shadow-sm">
            <h3 className="text-2xl font-serif font-bold text-[#0b7a5c] mb-5 flex items-center gap-2.5">
              <CheckCircle2 size={24} /> Do This (Local Secrets)
            </h3>
            <ul className="space-y-4">
              {destination.doList.map((tip) => (
                <li
                  key={tip}
                  className="flex items-start gap-3 text-[#4b5853] text-sm sm:text-base leading-relaxed"
                >
                  <CheckCircle2
                    size={18}
                    className="text-[#0b7a5c] flex-shrink-0 mt-0.5"
                  />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-3xl p-8 border border-[#c87d14]/25 shadow-sm">
            <h3 className="text-2xl font-serif font-bold text-[#16201c] mb-5 flex items-center gap-2.5">
              <AlertTriangle size={24} className="text-[#c87d14]" /> Avoid These
              Mistakes
            </h3>
            <ul className="space-y-4">
              {destination.avoidList.map((mistake) => (
                <li
                  key={mistake}
                  className="flex items-start gap-3 text-[#4b5853] text-sm sm:text-base leading-relaxed"
                >
                  <AlertTriangle
                    size={18}
                    className="text-[#c87d14] flex-shrink-0 mt-0.5"
                  />
                  <span>{mistake}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 5. How a Local Plans Your Day Here */}
        <section className="bg-white rounded-3xl p-8 sm:p-10 border border-[#e7e2d8] shadow-sm">
          <h4 className="text-[#c87d14] font-semibold uppercase tracking-widest text-xs mb-2">
            Sample Flow
          </h4>
          <h2 className="text-3xl font-serif font-bold text-[#16201c] mb-8">
            How a Local Guide Plans Your Day Here
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {destination.dayPlan.map((step) => (
              <div
                key={step.time}
                className="bg-[#faf8f4] rounded-2xl p-6 border border-[#e7e2d8]"
              >
                <span className="inline-block px-3 py-1 rounded-full bg-[#0b7a5c] text-white text-xs font-bold tracking-wider mb-3">
                  {step.time}
                </span>
                <h3 className="text-xl font-serif font-bold text-[#16201c] mb-2">
                  {step.title}
                </h3>
                <p className="text-base text-[#4b5853] leading-relaxed">
                  {step.note}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Interactive Lightbox Photo Gallery */}
        <section>
          <div className="mb-6">
            <h4 className="text-[#c87d14] font-semibold uppercase tracking-widest text-xs mb-2">
              Visual Highlights
            </h4>
            <h2 className="text-3xl font-serif font-bold text-[#16201c]">
              Photo Gallery
            </h2>
            <p className="text-sm text-[#4b5853] mt-1">
              Click any photo to view full-screen.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destination.gallery.map((photo, index) => (
              <button
                key={photo.caption}
                type="button"
                onClick={() => setLightboxIndex(index)}
                className="text-left bg-white rounded-2xl overflow-hidden border border-[#e7e2d8] shadow-sm group cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0b7a5c]"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <SafeImage
                    src={photo.url}
                    alt={photo.caption}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#0d1412]/65 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 size={14} />
                  </span>
                </div>
                <div className="p-4 text-base text-[#4b5853] leading-snug">
                  {photo.caption}
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Tours That Visit This Place */}
        {relatedTours.length > 0 && (
          <section>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <h4 className="text-[#c87d14] font-semibold uppercase tracking-widest text-xs mb-2">
                  Experience It With Us
                </h4>
                <h2 className="text-3xl font-serif font-bold text-[#16201c]">
                  Tours That Visit {destination.name}
                </h2>
              </div>
              <Link
                to="/?category=all#tours"
                className="text-sm font-semibold text-[#0b7a5c] hover:text-[#086149] transition-colors"
              >
                View All Tour Packages &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedTours.map((tour) => (
                <TourPackageCard key={tour.id} tour={tour} />
              ))}
            </div>
          </section>
        )}

        {/* Custom Trip CTA */}
        <section className="bg-[#0d1412] text-white rounded-3xl p-8 sm:p-12 text-center shadow-xl">
          <h4 className="text-[#f7a01a] font-semibold uppercase tracking-widest text-xs mb-3">
            Tailor-Made Sri Lanka
          </h4>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold mb-4">
            Want to experience {destination.name} the smart way?
          </h2>
          <p className="text-stone-300 max-w-2xl mx-auto mb-8 leading-relaxed">
            Tell us your travel dates and pace — we will build a smooth private route around {destination.region} with zero wasted driving hours.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#25D366] hover:bg-[#1ea853] text-white font-bold transition-colors shadow-lg"
            >
              <MessageCircle size={20} /> Plan This Stop on WhatsApp
            </a>
            <Link
              to={`/contact?tour=${encodeURIComponent(`Custom Trip with ${destination.name}`)}`}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/25 hover:bg-white/10 text-white font-semibold transition-colors"
            >
              Send Custom Inquiry
            </Link>
          </div>
        </section>
      </div>

      {/* Full-Screen Photo Lightbox */}
      {lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Photo lightbox"
          className="fixed inset-0 z-50 bg-[#0d1412]/95 backdrop-blur-md flex flex-col items-center justify-center p-6"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close photo lightbox"
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <X size={22} />
          </button>

          <div className="relative max-w-5xl w-full flex items-center justify-center gap-4">
            {destination.gallery.length > 1 && (
              <button
                type="button"
                onClick={() => stepLightbox(-1)}
                aria-label="Previous photo"
                className="w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer flex-shrink-0 transition-colors"
              >
                <ChevronLeft size={24} />
              </button>
            )}

            <div className="flex-1 text-center">
              <img
                src={destination.gallery[lightboxIndex].url}
                alt={destination.gallery[lightboxIndex].caption}
                className="max-h-[75vh] w-auto mx-auto rounded-2xl shadow-2xl object-contain"
              />
              <p className="text-stone-200 mt-4 text-sm sm:text-base">
                {destination.gallery[lightboxIndex].caption}
              </p>
            </div>

            {destination.gallery.length > 1 && (
              <button
                type="button"
                onClick={() => stepLightbox(1)}
                aria-label="Next photo"
                className="w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer flex-shrink-0 transition-colors"
              >
                <ChevronRight size={24} />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default DestinationGuide;
