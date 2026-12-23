import React from 'react';
import { Link } from 'react-router-dom';
import SafeImage from './SafeImage';

const TourPackageCard = ({ tour }) => {
  return (
    <Link to={`/tour/${tour.id}`} className="group flex flex-col h-full bg-[#f2f8fa] rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative h-72 overflow-hidden">
        <SafeImage 
          src={tour.image} 
          alt={tour.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
        />
        {/* Duration Badge */}
        <div className="absolute top-4 right-4 bg-black/65 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full">
          {tour.duration}
        </div>
        {/* Optional Badge */}
        {tour.badge && (
          <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded flex items-center gap-1">
            <span className="w-2 h-2 bg-white rounded-full"></span> {tour.badge}
          </div>
        )}
      </div>
      
      {/* Content */}
      <div className="p-8 flex flex-col flex-1 items-center text-center">
        <h3 className="text-2xl font-serif font-bold text-gray-900 mb-3">{tour.title}</h3>
        
        <p className="text-gray-600 text-[15px] mb-8 leading-relaxed line-clamp-3">
          {tour.overview}
        </p>
        
        {/* Book Now Button */}
        <span className="mt-auto px-8 py-2.5 rounded-full border border-gray-400 text-gray-800 font-medium text-sm group-hover:bg-gray-800 group-hover:text-white transition-colors duration-300">
          View Details
        </span>
      </div>
    </Link>
  );
};

export default TourPackageCard;
