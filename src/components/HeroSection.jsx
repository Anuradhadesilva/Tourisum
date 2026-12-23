import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Compass } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/config';

const quickDayOptions = [
  { label: '5 Days', to: '/plan-trip?days=5' },
  { label: '7 Days', to: '/plan-trip?days=7' },
  { label: '10 Days', to: '/plan-trip?days=10' },
  { label: 'Help Me Plan', to: '/plan-trip' },
];

const HeroSection = () => {
  return (
    <section className="relative min-h-[95vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://res.cloudinary.com/dyurxo3oj/image/upload/v1789965855/banner.jpg"
          alt="Sri Lanka Scenery"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d1412]/70 via-[#0d1412]/45 to-[#0d1412]/80" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 lg:px-12 relative z-10 pt-24 pb-16">
        <div className="max-w-4xl text-center mx-auto">
          <h4 className="text-[#f7a01a] font-semibold mb-4 uppercase tracking-[0.2em] text-sm drop-shadow-md">
            Plan Smarter &bull; See More &bull; Book Locally
          </h4>
          <h1 className="text-5xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-xl">
            Discover the <br />{' '}
            <span className="text-[#f7a01a]">Magic of Sri Lanka</span>
          </h1>
          <p className="text-lg lg:text-xl mb-10 text-stone-100 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            Your all-in-one local Sri Lanka travel guide, smart route planner, and private tour specialist.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-12">
            <a
              href="#tours"
              className="inline-flex items-center justify-center px-10 py-4 bg-[#0b7a5c] text-white hover:bg-[#086149] rounded-full transition-colors font-semibold tracking-wide text-base shadow-xl"
            >
              Explore Packages <ArrowRight size={20} className="ml-2" />
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-10 py-4 bg-[#25D366] text-white hover:bg-[#1ea853] rounded-full transition-all font-semibold tracking-wide text-base shadow-xl hover:-translate-y-0.5"
            >
              <MessageCircle size={22} className="mr-2" /> Book on WhatsApp
            </a>
          </div>

          {/* Quick Trip Selector */}
          <div className="inline-block bg-[#0d1412]/70 backdrop-blur-md border border-white/15 rounded-3xl px-6 py-5 shadow-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-stone-200 mb-3 flex items-center justify-center gap-2">
              <Compass size={16} className="text-[#f7a01a]" />
              How many days do you have in Sri Lanka?
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5">
              {quickDayOptions.map((option) => (
                <Link
                  key={option.label}
                  to={option.to}
                  className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-[#f7a01a] text-white hover:text-[#0d1412] border border-white/20 hover:border-[#f7a01a] text-base font-semibold transition-all"
                >
                  {option.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
