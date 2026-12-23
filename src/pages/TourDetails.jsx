import React, { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Clock,
  MessageCircle,
  Calendar,
  Car,
  BookOpen,
  CheckCircle2,
  XCircle,
  ChevronRight,
} from 'lucide-react';
import { SafeImage, PlaceDetailDrawer } from '../components';
import { tourData, getDestinationBySlug } from '../utils/data';
import { SITE_CONFIG, buildWhatsAppUrl } from '../utils/config';
import usePageMeta from '../hooks/usePageMeta';

const TourDetails = () => {
  const { id } = useParams();
  const [selectedPlace, setSelectedPlace] = useState(null);
  const tour = tourData.find((t) => t.id === parseInt(id, 10));

  const tripJsonLd = useMemo(() => {
    if (!tour) {
      return null;
    }
    return {
      '@context': 'https://schema.org',
      '@type': 'TouristTrip',
      name: tour.title,
      description: tour.overview,
      image: tour.image,
      provider: {
        '@type': 'TravelAgency',
        name: SITE_CONFIG.brandName,
      },
    };
  }, [tour]);

  usePageMeta({
    title: tour ? `${tour.title} (${tour.duration})` : 'Tour Not Found',
    description: tour
      ? tour.overview
      : 'The requested Sri Lanka tour package could not be found.',
    jsonLd: tripJsonLd,
  });

  if (!tour) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#faf8f4] text-[#16201c] px-6 pt-24">
        <h2 className="text-3xl font-serif font-bold mb-4">Tour not found!</h2>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#0b7a5c] hover:bg-[#086149] text-white rounded-full font-semibold transition-colors mt-4"
        >
          <ArrowLeft size={18} /> Go Back Home
        </Link>
      </div>
    );
  }

  const bookingUrl = buildWhatsAppUrl(
    `Hi! I'm interested in booking the "${tour.title}" (${tour.duration}). Can you provide more details?`
  );

  return (
    <div className="bg-[#faf8f4] text-[#16201c] pb-24">
      {/* Hero Banner */}
      <div className="relative h-[60vh] min-h-[460px] w-full">
        <img
          src={tour.image}
          alt={tour.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1412]/90 via-[#0d1412]/45 to-[#0d1412]/25" />
        <div className="absolute top-28 left-6 z-20">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-white bg-[#0d1412]/55 px-4 py-2 rounded-full backdrop-blur-md hover:bg-[#0d1412]/80 transition-all border border-white/15"
          >
            <ArrowLeft size={20} /> Back to Tours
          </Link>
        </div>
        <div className="absolute bottom-10 left-0 w-full px-6 z-10">
          <div className="container max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-[#0b7a5c] text-white px-4 py-1.5 rounded-full mb-4 font-semibold shadow-lg text-sm">
              <Clock size={16} /> {tour.duration}
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-2 drop-shadow-lg">
              {tour.title}
            </h1>
            <p className="text-xl text-stone-200 flex items-center gap-2">
              <MapPin size={20} className="text-[#f7a01a]" /> {tour.route}
            </p>
          </div>
        </div>
      </div>

      <div className="container max-w-5xl mx-auto px-6 mt-14 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content (Left) */}
        <div className="lg:col-span-2">
          {/* Overview */}
          <section className="mb-12">
            <h4 className="text-[#c87d14] font-semibold uppercase tracking-widest text-sm mb-2">
              Journey Summary
            </h4>
            <h2 className="text-3xl font-serif font-bold mb-4 border-b border-[#e7e2d8] pb-4 text-[#16201c]">
              Overview
            </h2>
            <p className="text-lg text-[#4b5853] leading-relaxed">
              {tour.overview}
            </p>
          </section>

          {/* Itinerary / Plan */}
          <section className="mb-12">
            <h4 className="text-[#c87d14] font-semibold uppercase tracking-widest text-sm mb-2">
              Day-by-Day
            </h4>
            <h2 className="text-3xl font-serif font-bold mb-2 border-b border-[#e7e2d8] pb-4 text-[#16201c]">
              The Plan
            </h2>
            <p className="text-base text-[#4b5853] mb-6">
              Tap any highlighted place below to read its history, local tips, and photo gallery without leaving this tour.
            </p>
            <div className="space-y-6">
              {tour.itinerary.map((dayPlan, index) => {
                const linkedPlaces = dayPlan.placeSlugs
                  .map((slug) => getDestinationBySlug(slug))
                  .filter(Boolean);

                return (
                  <div
                    key={dayPlan.day}
                    className="flex gap-6 bg-white p-6 rounded-2xl border border-[#e7e2d8] shadow-sm hover:shadow-md hover:border-[#0b7a5c]/30 transition-all"
                  >
                    <div className="flex-shrink-0 flex flex-col items-center">
                      <div className="w-12 h-12 flex-shrink-0 rounded-full bg-[#0b7a5c] flex items-center justify-center font-bold text-xl mb-2 text-white shadow-md">
                        {dayPlan.day}
                      </div>
                      {index !== tour.itinerary.length - 1 && (
                        <div className="w-0.5 flex-1 bg-[#e7e2d8] mt-1" />
                      )}
                    </div>
                    <div className="pb-2 flex-1">
                      <h3 className="text-xl font-serif font-bold mb-2 text-[#16201c]">
                        Day {dayPlan.day}: {dayPlan.title}
                      </h3>
                      <p className="text-base text-[#4b5853] leading-relaxed">
                        {dayPlan.description}
                      </p>

                      {linkedPlaces.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2.5">
                          {linkedPlaces.map((place) => (
                            <button
                              key={place.slug}
                              type="button"
                              onClick={() => setSelectedPlace(place)}
                              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold bg-[#0b7a5c]/10 border border-[#0b7a5c]/40 text-[#0b7a5c] hover:bg-[#0b7a5c] hover:text-white transition-colors cursor-pointer"
                            >
                              <BookOpen size={15} />
                              <span>Explore {place.name} &mdash; History &amp; Photos</span>
                              <ChevronRight size={15} />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Included / Not Included */}
          <section className="mb-12">
            <h4 className="text-[#c87d14] font-semibold uppercase tracking-widest text-sm mb-2">
              Good To Know
            </h4>
            <h2 className="text-3xl font-serif font-bold mb-6 border-b border-[#e7e2d8] pb-4 text-[#16201c]">
              What&apos;s Included
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-[#e7e2d8]">
                <h3 className="text-xl font-serif font-bold text-[#0b7a5c] mb-4 flex items-center gap-2">
                  <CheckCircle2 size={22} /> Included
                </h3>
                <ul className="space-y-3.5 text-base text-[#4b5853] leading-relaxed">
                  {tour.included.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        size={18}
                        className="text-[#0b7a5c] flex-shrink-0 mt-1"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-[#e7e2d8]">
                <h3 className="text-xl font-serif font-bold text-[#16201c] mb-4 flex items-center gap-2">
                  <XCircle size={22} className="text-[#c87d14]" /> Not Included
                </h3>
                <ul className="space-y-3.5 text-base text-[#4b5853] leading-relaxed">
                  {tour.notIncluded.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <XCircle
                        size={18}
                        className="text-[#c87d14] flex-shrink-0 mt-1"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Photo Gallery */}
          <section>
            <h4 className="text-[#c87d14] font-semibold uppercase tracking-widest text-sm mb-2">
              Highlights
            </h4>
            <h2 className="text-3xl font-serif font-bold mb-6 border-b border-[#e7e2d8] pb-4 text-[#16201c]">
              Places You&apos;ll Visit
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {tour.photos.map((photo, index) => (
                <div
                  key={photo}
                  className="rounded-2xl overflow-hidden aspect-video border border-[#e7e2d8] shadow-sm"
                >
                  <SafeImage
                    src={photo}
                    alt={`${tour.title} highlight ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar (Right) */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 bg-white border border-[#e7e2d8] p-8 rounded-3xl shadow-lg">
            <h3 className="text-2xl font-serif font-bold mb-4 text-center text-[#16201c]">
              Ready for this adventure?
            </h3>
            <p className="text-[#4b5853] text-center mb-8 text-base leading-relaxed">
              Message us directly on WhatsApp to customize this tour, get pricing, and book your dates.
            </p>

            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 text-base font-bold rounded-full bg-[#25D366] hover:bg-[#1ea853] text-white transition-colors shadow-md"
            >
              <MessageCircle size={22} /> Book on WhatsApp
            </a>

            <Link
              to={`/contact?tour=${encodeURIComponent(tour.title)}`}
              className="mt-4 flex items-center justify-center w-full py-3.5 text-base font-semibold rounded-full border-2 border-[#0b7a5c] text-[#0b7a5c] hover:bg-[#0b7a5c] hover:text-white transition-colors"
            >
              Customize This Tour
            </Link>

            <div className="mt-8 flex flex-col gap-5 text-[#4b5853] text-base border-t border-[#e7e2d8] pt-6">
              <div className="flex items-center gap-4">
                <div className="bg-[#0b7a5c]/10 p-2.5 rounded-full">
                  <Calendar size={18} className="text-[#0b7a5c]" />
                </div>
                <div>
                  <strong className="block text-[#16201c]">Flexible Dates</strong>{' '}
                  Book anytime
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-[#0b7a5c]/10 p-2.5 rounded-full">
                  <Car size={18} className="text-[#0b7a5c]" />
                </div>
                <div>
                  <strong className="block text-[#16201c]">
                    Private Transport
                  </strong>{' '}
                  Safe &amp; comfortable
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-[#0b7a5c]/10 p-2.5 rounded-full">
                  <MapPin size={18} className="text-[#0b7a5c]" />
                </div>
                <div>
                  <strong className="block text-[#16201c]">Fully Guided</strong>{' '}
                  Local experts
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <PlaceDetailDrawer
        destination={selectedPlace}
        onClose={() => setSelectedPlace(null)}
      />
    </div>
  );
};

export default TourDetails;
