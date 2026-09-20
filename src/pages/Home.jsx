import React, { useState } from 'react';
import { HeroSection, TourPackageCard, VlogHighlights } from '../components';
import { tourData } from '../utils/data';

const Home = () => {
  const [filter, setFilter] = useState('all');

  const filteredTours = filter === 'all' 
    ? tourData 
    : tourData.filter(tour => tour.category === filter);

  return (
    <>
      <HeroSection />
      
      <section id="tours" className="section-padding container">
        <div className="text-center mb-10">
          <h2>Our Tour Packages</h2>
          <p className="max-w-2xl mx-auto text-gray-400">Select your ideal duration to find the perfect journey across Sri Lanka.</p>
        </div>
        
        <div className="filter-tabs">
          {[
            { id: 'all', label: 'All Tours' },
            { id: 'day', label: 'Day Tours' },
            { id: '3-day', label: '3-Day Round Trips' },
            { id: '7-day', label: '7-Day Explorers' },
            { id: '10-day', label: '10-Day Adventures' },
          ].map(tab => (
            <button 
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`filter-tab ${filter === tab.id ? 'active' : ''}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        
        <div className="tour-grid">
          {filteredTours.map(tour => (
            <TourPackageCard key={tour.id} tour={tour} />
          ))}
        </div>
      </section>

      <VlogHighlights />
    </>
  );
};

export default Home;
