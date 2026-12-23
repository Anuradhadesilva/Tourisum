import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  Clock,
  Sun,
  Mountain,
  MapPin,
  Compass,
  MessageCircle,
} from 'lucide-react';
import { SafeImage, TourPackageCard } from '../components';
import { getDestinationBySlug, tourData } from '../utils/data';
import { buildWhatsAppUrl } from '../utils/config';
import usePageMeta from '../hooks/usePageMeta';

const DestinationGuide = () => {
  const { slug } = useParams();
  const destination = getDestinationBySlug(slug);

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

  const relatedTours = tourData.filter((tour) =>
    destination.relatedTourIds.includes(tour.id)
  );

  const whatsAppUrl = buildWhatsAppUrl(
    `Hi! I just read your guide to ${destination.name} and would love to include it in my Sri Lanka trip.`
  );

  return (
    <div className="bg-[#faf8f4] text-[#16201c] min-h-screen pb-24">
      {/* Editorial Hero */}
      <div className="relative h-[62vh] min-h-[480px] w-full">
        <SafeImage
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1412]/90 via-[#0d1412]/45 to-[#0d1412]/25" />

        <div className="absolute top-28 left-6 z-20">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 text-white bg-[#0d1412]/55 px-4 py-2 rounded-full backdrop-blur-md hover:bg-[#0d1412]/80 transition-all border border-white/15"
          >
            <ArrowLeft size={18} /> All Destinations
          </Link>
        </div>

        <div className="absolute bottom-10 left-0 w-full px-6 z-10">
          <div className="container max-w-5xl mx-auto">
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
      <div className="container max-w-5xl mx-auto px-6 -mt-8 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-[#e7e2d8] shadow-md">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c87d14] mb-1.5">
              <Sun size={15} /> Best Time of Day
            </div>
            <p className="text-sm font-semibold text-[#16201c]">
              {destination.quickFacts.bestTimeOfDay}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-[#e7e2d8] shadow-md">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c87d14] mb-1.5">
              <Clock size={15} /> Duration Needed
            </div>
            <p className="text-sm font-semibold text-[#16201c]">
              {destination.quickFacts.durationNeeded}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-[#e7e2d8] shadow-md">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c87d14] mb-1.5">
              <Mountain size={15} /> Highlight
            </div>
            <p className="text-sm font-semibold text-[#16201c]">
              {destination.quickFacts.elevationOrType}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-[#e7e2d8] shadow-md">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c87d14] mb-1.5">
              <Award size={15} /> Status
            </div>
            <p className="text-sm font-semibold text-[#16201c]">
              {destination.quickFacts.unesco
                ? 'UNESCO World Heritage'
                : 'Signature Sri Lanka Stop'}
            </p>
          </div>
        </div>
      </div>

      {/* Main Editorial Content */}
      <div className="container max-w-5xl mx-auto px-6 mt-16 space-y-16">
        {/* Story & History */}
        <section className="bg-white rounded-3xl p-8 sm:p-12 border border-[#e7e2d8] shadow-sm">
          <h4 className="text-[#c87d14] font-semibold uppercase tracking-widest text-xs mb-2">
            The Story Behind The Place
          </h4>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#16201c] mb-6">
            History &amp; Local Legend
          </h2>
          <p className="text-lg text-[#4b5853] leading-relaxed mb-6">
            {destination.description}
          </p>
          <p className="text-lg text-[#4b5853] leading-relaxed mb-8">
            {destination.history}
          </p>

          <div className="bg-[#faf8f4] border-l-4 border-[#0b7a5c] rounded-r-2xl p-6">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0b7a5c] mb-2">
              <Compass size={16} /> Local Guide Insider Tip
            </div>
            <p className="text-[#16201c] leading-relaxed font-medium">
              {destination.localTip}
            </p>
          </div>
        </section>

        {/* Photo Gallery */}
        <section>
          <h4 className="text-[#c87d14] font-semibold uppercase tracking-widest text-xs mb-2">
            Visual Highlights
          </h4>
          <h2 className="text-3xl font-serif font-bold text-[#16201c] mb-6">
            Photo Gallery
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {destination.gallery.map((photo) => (
              <figure
                key={photo.url}
                className="bg-white rounded-2xl overflow-hidden border border-[#e7e2d8] shadow-sm group"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <SafeImage
                    src={photo.url}
                    alt={photo.caption}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <figcaption className="p-4 text-sm text-[#4b5853]">
                  {photo.caption}
                </figcaption>
              </figure>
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
            Want to include {destination.name} in your route?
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
    </div>
  );
};

export default DestinationGuide;
