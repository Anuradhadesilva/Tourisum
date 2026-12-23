import React, { useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, MessageCircle, Calendar, Car } from 'lucide-react';
import { SafeImage } from '../components';
import { tourData } from '../utils/data';
import { SITE_CONFIG, buildWhatsAppUrl } from '../utils/config';
import usePageMeta from '../hooks/usePageMeta';

const TourDetails = () => {
  const { id } = useParams();
  const tour = tourData.find(t => t.id === parseInt(id, 10));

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
    description: tour ? tour.overview : 'The requested Sri Lanka tour package could not be found.',
    jsonLd: tripJsonLd,
  });

  if (!tour) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-white px-6">
        <h2 className="text-3xl font-serif font-bold mb-4">Tour not found!</h2>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#0b8c6a] hover:bg-[#097356] text-white rounded-full font-semibold transition-colors mt-4"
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
    <div className="pb-20">
      {/* Hero Banner */}
      <div className="relative h-[60vh] w-full">
        <img src={tour.image} alt={tour.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-black/40 to-black/20"></div>
        <div className="absolute top-28 left-6 z-20">
          <Link to="/" className="flex items-center gap-2 text-white bg-black/40 px-4 py-2 rounded-full backdrop-blur-md hover:bg-black/60 transition-all border border-white/10">
            <ArrowLeft size={20} /> Back to Tours
          </Link>
        </div>
        <div className="absolute bottom-10 left-0 w-full px-6 z-10">
          <div className="container max-w-5xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-[#0b8c6a]/20 backdrop-blur-md border border-[#0b8c6a]/50 text-white px-4 py-1.5 rounded-full mb-4 font-semibold shadow-lg">
              <Clock size={16} /> {tour.duration}
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-2">{tour.title}</h1>
            <p className="text-xl text-gray-300 flex items-center gap-2">
              <MapPin size={20} className="text-[#f7a01a]" /> {tour.route}
            </p>
          </div>
        </div>
      </div>

      <div className="container max-w-5xl mx-auto px-6 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        
        {/* Main Content (Left) */}
        <div className="lg:col-span-2">
          {/* Overview */}
          <section className="mb-12">
            <h2 className="text-3xl font-serif font-bold mb-4 border-b border-white/10 pb-4 text-[#f7a01a]">Overview</h2>
            <p className="text-lg text-gray-300 leading-relaxed">{tour.overview}</p>
          </section>

          {/* Itinerary / Plan */}
          <section className="mb-12">
            <h2 className="text-3xl font-serif font-bold mb-6 border-b border-white/10 pb-4 text-[#f7a01a]">The Plan</h2>
            <div className="space-y-6">
              {tour.itinerary.map((dayPlan, index) => (
                <div key={dayPlan.day} className="flex gap-6 bg-white/5 p-6 rounded-2xl border border-white/10 hover:border-white/30 transition-colors">
                  <div className="flex-shrink-0 flex flex-col items-center">
                    <div className="w-12 h-12 rounded-full bg-[#0b8c6a] shadow-[0_0_15px_rgba(11,140,106,0.5)] flex items-center justify-center font-bold text-xl mb-2 text-white">
                      {dayPlan.day}
                    </div>
                    {index !== tour.itinerary.length - 1 && (
                      <div className="w-0.5 h-full bg-white/10 mt-2"></div>
                    )}
                  </div>
                  <div className="pb-4">
                    <h3 className="text-xl font-bold mb-2 text-white">Day {dayPlan.day}: {dayPlan.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{dayPlan.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Photo Gallery */}
          <section>
            <h2 className="text-3xl font-serif font-bold mb-6 border-b border-white/10 pb-4 text-[#f7a01a]">Places You'll Visit</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {tour.photos.map((photo, index) => (
                <div key={photo} className="rounded-xl overflow-hidden aspect-video border border-white/10 shadow-lg">
                  <SafeImage src={photo} alt={`${tour.title} highlight ${index + 1}`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Sidebar (Right) */}
        <div className="lg:col-span-1">
          <div className="sticky top-28 bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-xl shadow-2xl">
            <h3 className="text-2xl font-serif font-bold mb-6 text-center text-white">Ready for this adventure?</h3>
            <p className="text-gray-400 text-center mb-8">Message us directly on WhatsApp to customize this tour, get pricing, and book your dates.</p>
            
            <a 
              href={bookingUrl}
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center justify-center gap-3 w-full py-4 text-lg font-bold rounded-2xl bg-[#25D366] hover:bg-[#128C7E] text-white transition-colors shadow-[0_4px_20px_rgba(37,211,102,0.4)]"
            >
              <MessageCircle size={24} /> Book on WhatsApp
            </a>

            <Link
              to={`/contact?tour=${encodeURIComponent(tour.title)}`}
              className="mt-4 flex items-center justify-center w-full py-3.5 text-base font-semibold rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors"
            >
              Customize This Tour
            </Link>
            
            <div className="mt-8 flex flex-col gap-5 text-gray-300 text-sm border-t border-white/10 pt-6">
              <div className="flex items-center gap-4">
                <div className="bg-white/10 p-2 rounded-full"><Calendar size={18} className="text-[#0b8c6a]" /></div>
                <div><strong className="block text-white">Flexible Dates</strong> Book anytime</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-white/10 p-2 rounded-full"><Car size={18} className="text-[#0b8c6a]" /></div>
                <div><strong className="block text-white">Private Transport</strong> Safe & comfortable</div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-white/10 p-2 rounded-full"><MapPin size={18} className="text-[#0b8c6a]" /></div>
                <div><strong className="block text-white">Fully Guided</strong> Local experts</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default TourDetails;
