import React from 'react';
import { SafeImage } from '../components';
import { top10Destinations } from '../utils/data';
import { buildWhatsAppUrl } from '../utils/config';
import usePageMeta from '../hooks/usePageMeta';

const Destinations = () => {
  usePageMeta({
    title: 'Top 10 Destinations in Sri Lanka',
    description: 'Discover the top 10 must-visit destinations in Sri Lanka, from Sigiriya Rock Fortress and Ella to Yala National Park and Mirissa Beach.',
  });

  return (
    <div className="bg-white min-h-screen font-sans">
      
      {/* Header Section */}
      <div className="relative h-[50vh] min-h-[450px] pt-24 flex items-center justify-center overflow-hidden mb-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Nine_Arches_Bridge%2C_Demodara.jpg/1280px-Nine_Arches_Bridge%2C_Demodara.jpg" 
            alt="Sri Lanka Destinations" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0d1412]/55"></div>
        </div>
        <div className="relative z-10 text-center px-6">
          <h4 className="text-[#f7a01a] font-semibold mb-4 uppercase tracking-widest text-sm drop-shadow-md">
            Explore The Island
          </h4>
          <h1 className="text-5xl lg:text-7xl font-serif font-bold text-white mb-6 drop-shadow-xl">
            Top 10 Destinations
          </h1>
          <p className="text-xl text-stone-200 max-w-2xl mx-auto drop-shadow-md">
            Discover the most breathtaking and culturally rich locations in Sri Lanka, handpicked for your perfect journey.
          </p>
        </div>
      </div>

      {/* Destinations List */}
      <div className="container mx-auto px-6 lg:px-12 max-w-5xl space-y-24">
        {top10Destinations.map((dest, index) => (
          <div key={dest.id} className={`flex flex-col ${index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-12 group`}>
            
            {/* Image Box */}
            <div className="w-full md:w-1/2 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[4/3]">
                <SafeImage 
                  src={dest.image} 
                  alt={dest.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              {/* Number Badge */}
              <div className={`absolute top-6 ${index % 2 !== 0 ? '-right-6' : '-left-6'} w-16 h-16 bg-[#0b7a5c] text-white rounded-full flex items-center justify-center text-2xl font-bold shadow-lg border-4 border-white z-10`}>
                {dest.id}
              </div>
            </div>

            {/* Content Box */}
            <div className="w-full md:w-1/2">
              <h4 className="text-[#c87d14] font-semibold uppercase tracking-widest text-sm mb-2">
                {dest.subtitle}
              </h4>
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#16201c] mb-6">
                {dest.name}
              </h2>
              <p className="text-[#4b5853] text-lg leading-relaxed">
                {dest.description}
              </p>
            </div>
            
          </div>
        ))}
      </div>

      {/* Call to Action */}
      <div className="mt-32 text-center bg-[#faf8f4] py-24 border-t border-[#e7e2d8]">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-4xl font-serif font-bold text-[#16201c] mb-6">Ready to see these places in person?</h2>
          <p className="text-[#4b5853] text-lg mb-10">
            Let us craft a tailor-made tour that perfectly fits your schedule and allows you to experience the true magic of Sri Lanka.
          </p>
          <a href={buildWhatsAppUrl("Hi! I'd like to plan a custom Sri Lanka tour visiting your top destinations.")} target="_blank" rel="noopener noreferrer" className="inline-block px-10 py-4 bg-[#0b7a5c] text-white hover:bg-[#086149] rounded-full transition-colors font-semibold tracking-wide text-lg shadow-xl">
            Plan Your Journey With Us
          </a>
        </div>
      </div>

    </div>
  );
};

export default Destinations;
