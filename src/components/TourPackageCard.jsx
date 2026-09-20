import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, Car } from 'lucide-react';

const TourPackageCard = ({ tour }) => {
  return (
    <Link to={`/tour/${tour.id}`} className="glass-card" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column' }}>
      <div className="card-img-container">
        <img src={tour.image} alt={tour.title} className="card-img" />
        <div className="duration-badge">
          <Clock size={14} /> {tour.duration}
        </div>
      </div>
      
      <div className="card-content">
        <h3 className="card-title">{tour.title}</h3>
        <p className="route-text"><MapPin size={16} className="inline mr-1" /> {tour.route}</p>
        
        <div className="card-features">
          {tour.features.map((feature, idx) => (
            <span key={idx} className="feature-tag">
              {feature.icon === 'car' ? <Car size={12} /> : <MapPin size={12} />} 
              {feature.text}
            </span>
          ))}
        </div>
        
        <div className="card-footer mt-auto pt-4">
          <span className="btn btn-primary w-full" style={{ width: '100%', padding: '0.75rem', display: 'block', textAlign: 'center' }}>
            View Tour Details
          </span>
        </div>
      </div>
    </Link>
  );
};

export default TourPackageCard;
