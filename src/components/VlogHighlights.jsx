import React from 'react';

const VlogHighlights = () => {
  const vlogs = [
    { id: 1, title: "Sri Lanka Cinematic Travel", videoId: "JfZ9PiCE5GE" },
    { id: 2, title: "Ella Train Journey", videoId: "9d8wWcJL_XE" },
    { id: 3, title: "Mirissa Ocean Life", videoId: "2bE1QeQ9z90" },
    { id: 4, title: "Yala National Park Safari", videoId: "R_d8O_E0jOE" }
  ];

  return (
    <section className="py-24 bg-[#faf8f4] border-t border-[#e7e2d8]">
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        <div className="text-center mb-16">
          <h4 className="text-[#c87d14] font-semibold mb-3 uppercase tracking-widest text-sm">Traveler Experiences</h4>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#16201c]">Watch the Magic of Sri Lanka</h2>
          <p className="mt-4 text-[#4b5853] max-w-2xl mx-auto text-[15px] leading-relaxed">
            Immerse yourself in breathtaking landscapes, thrilling wildlife encounters, and the vibrant culture of our paradise island before you even pack your bags.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {vlogs.map(vlog => (
            <div key={vlog.id} className="group relative rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500 bg-white border border-[#e7e2d8]">
              <div className="relative pt-[56.25%] w-full bg-stone-200">
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${vlog.videoId}?controls=1&rel=0&modestbranding=1`}
                  title={vlog.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  loading="lazy"
                ></iframe>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold font-serif text-[#16201c]">{vlog.title}</h3>
                <p className="text-[#64706b] text-base mt-2">Discover the beautiful moments captured by our travelers.</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <a href="https://www.youtube.com/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-10 py-3.5 bg-[#0b7a5c] hover:bg-[#086149] text-white rounded-full transition-colors font-semibold shadow-lg hover:shadow-xl">
            Watch More on YouTube
          </a>
        </div>
      </div>
    </section>
  );
};

export default VlogHighlights;
