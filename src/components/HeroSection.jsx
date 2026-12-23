import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/config';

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
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d1412]/65 via-[#0d1412]/40 to-[#0d1412]/70"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 lg:px-12 relative z-10 pt-20">
        <div className="max-w-4xl text-center mx-auto">
          <h4 className="text-[#f7a01a] font-semibold mb-4 uppercase tracking-[0.2em] text-sm drop-shadow-md">
            Welcome to Paradise
          </h4>
          <h1 className="text-5xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight drop-shadow-xl">
            Discover the <br /> <span className="text-[#f7a01a]">Magic of Sri Lanka</span>
          </h1>
          <p className="text-lg lg:text-xl mb-10 text-stone-100 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            Experience breathtaking landscapes, pristine beaches, and ancient wildlife with our premium, tailor-made tour packages.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <a href="#tours" className="inline-flex items-center justify-center px-10 py-4 bg-[#0b7a5c] text-white hover:bg-[#086149] rounded-full transition-colors font-semibold tracking-wide text-[16px] shadow-xl">
              Explore Packages <ArrowRight size={20} className="ml-2" />
            </a>
            <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-10 py-4 bg-[#25D366] text-white hover:bg-[#1ea853] rounded-full transition-all font-semibold tracking-wide text-[16px] shadow-xl hover:-translate-y-0.5">
              <MessageCircle size={22} className="mr-2" /> Book on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
