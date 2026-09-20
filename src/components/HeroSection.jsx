import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1546708973-c35d8da97e00?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Sri Lanka Scenery" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
      </div>
      
      <div className="container relative z-10 animate-fade-in-up">
        <div className="max-w-3xl">
          <h1 className="mb-4">
            Discover the <span className="text-gradient">Magic of Sri Lanka</span>
          </h1>
          <p className="text-xl mb-8 delay-1 animate-fade-in-up">
            Experience breathtaking landscapes, pristine beaches, and ancient wildlife with our premium, tailor-made tour packages.
          </p>
          
          <div className="flex flex-wrap gap-4 delay-2 animate-fade-in-up">
            <a href="#tours" className="btn btn-primary">
              Explore Packages <ArrowRight size={20} />
            </a>
            <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" style={{ backgroundColor: '#25D366', color: 'white', animation: 'pulse 2s infinite' }}>
              <MessageCircle size={20} /> Book on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
