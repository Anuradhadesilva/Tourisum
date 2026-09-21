import React from 'react';
import { Link } from 'react-router-dom';

const TourPackageCard = ({ tour }) => {
  return (
    <Link to={`/tour/${tour.id}`} className="group block bg-[#f2f8fa] rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative h-56 overflow-hidden">
        <img 
          src={tour.image} 
          alt={tour.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
        />
        {/* Optional Badge */}
        {tour.badge && (
          <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-1">
            <span className="w-2 h-2 bg-white rounded-full"></span> {tour.badge}
          </div>
        )}
      </div>
      
      {/* Content */}
      <div className="p-8 flex flex-col items-center text-center">
        <h3 className="text-xl font-serif font-bold text-gray-900 mb-3">{tour.title}</h3>
        
        <p className="text-gray-600 text-sm mb-8 leading-relaxed line-clamp-3">
          {tour.overview}
        </p>
        
        {/* Book Now Button */}
        <button className="px-8 py-2 rounded-full border border-gray-400 text-gray-800 font-medium text-sm hover:bg-gray-800 hover:text-white transition-colors duration-300">
          Book Now
        </button>
      </div>
    </Link>
  );
};

export default TourPackageCard;
