import React from 'react';
import { Link } from 'react-router-dom';
import SafeImage from './SafeImage';

const TourPackageCard = ({ tour }) => {
  return (
    <Link to={`/tour/${tour.id}`} className="group flex flex-col h-full bg-white border border-[#e7e2d8] rounded-2xl overflow-hidden shadow-sm transition-all duration-300 hover:shadow-xl hover:border-[#0b7a5c]/30 hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative h-72 overflow-hidden">
        <SafeImage 
          src={tour.image} 
          alt={tour.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
        />
        {/* Duration Badge */}
        <div className="absolute top-4 right-4 bg-[#0d1412]/75 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full">
          {tour.duration}
        </div>
        {/* Optional Badge */}
        {tour.badge && (
          <div className="absolute top-4 left-4 bg-[#c87d14] text-white text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
            <span className="w-1.5 h-1.5 bg-white rounded-full"></span> {tour.badge}
          </div>
        )}
      </div>
      
      {/* Content */}
      <div className="p-8 flex flex-col flex-1 items-center text-center">
        <h3 className="text-2xl font-serif font-bold text-[#16201c] mb-3">{tour.title}</h3>
        
        <p className="text-[#4b5853] text-[15px] mb-8 leading-relaxed line-clamp-3">
          {tour.overview}
        </p>
        
        {/* View Details Button */}
        <span className="mt-auto px-8 py-2.5 rounded-full border border-[#0b7a5c] text-[#0b7a5c] font-semibold text-sm group-hover:bg-[#0b7a5c] group-hover:text-white transition-colors duration-300">
          View Details
        </span>
      </div>
    </Link>
  );
};

export default TourPackageCard;
