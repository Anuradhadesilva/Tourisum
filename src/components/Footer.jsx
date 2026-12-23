import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, MessageCircle as WhatsApp } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../utils/config';

const Footer = () => {
  const tourLinks = [
    { name: 'All Tour Packages', path: '/?category=all#tours' },
    { name: '1 Day Tours', path: '/?category=1-day#tours' },
    { name: '3 Day Escapes', path: '/?category=3-day#tours' },
    { name: '5 & 7 Day Explorers', path: '/?category=7-day#tours' },
  ];

  return (
    <footer className="bg-white text-gray-600 pt-24 pb-8 border-t border-gray-100 relative z-10 font-sans">
      <div className="container mx-auto px-8 lg:px-12 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-24 mb-20">

          {/* Quick Links */}
          <div>
            <h3 className="text-gray-900 text-xl font-bold mb-8 font-serif">Quick Links</h3>
            <ul className="space-y-4 text-[15px]">
              {[
                { name: 'Home', path: '/' }, 
                { name: 'About Us', path: '/about' }, 
                { name: 'Destinations', path: '/destinations' }, 
                { name: 'Tours', path: '/?category=all#tours' }, 
                { name: 'Contact Us', path: '/contact' }
              ].map(link => (
                <li key={link.name}><Link to={link.path} className="hover:text-[#0b8c6a] transition-colors">{link.name}</Link></li>
              ))}
            </ul>
          </div>

          {/* Tours */}
          <div>
            <h3 className="text-gray-900 text-xl font-bold mb-8 font-serif">Tours</h3>
            <ul className="space-y-4 text-[15px]">
              {tourLinks.map(link => (
                <li key={link.name}><Link to={link.path} className="hover:text-[#0b8c6a] transition-colors">{link.name}</Link></li>
              ))}
            </ul>
          </div>

          {/* Get In Touch */}
          <div>
            <h3 className="text-gray-900 text-xl font-bold mb-8 font-serif">Get In Touch</h3>
            <div className="space-y-2 text-[15px] leading-relaxed">
              <p>
                Call Us :{' '}
                <a href={SITE_CONFIG.phoneHref} className="hover:text-[#0b8c6a] transition-colors">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </p>
              <p>
                WhatsApp :{' '}
                <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-[#0b8c6a] transition-colors">
                  {SITE_CONFIG.whatsappDisplay}
                </a>
              </p>
              <p className="pt-4">
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-[#0b8c6a] transition-colors">
                  {SITE_CONFIG.email}
                </a>
              </p>
              <p className="pt-4">{SITE_CONFIG.address}</p>
            </div>
          </div>

          {/* Logo & Direct Channels */}
          <div className="flex flex-col items-start lg:items-center">
            <Link to="/" className="flex flex-col items-center mb-10">
              <div className="flex text-7xl font-bold leading-none mb-2">
                <span className="text-[#0b8c6a]">S</span>
                <span className="text-[#4285F4] -ml-2">L</span>
              </div>
              <span className="text-gray-900 text-sm tracking-widest font-medium uppercase">SL TOURS</span>
            </Link>
            <div className="flex gap-4">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="w-11 h-11 rounded-full bg-gray-400 hover:bg-[#0b8c6a] text-white flex items-center justify-center transition-all duration-300"
              >
                <WhatsApp size={20} />
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                aria-label="Call SL Tours"
                className="w-11 h-11 rounded-full bg-gray-400 hover:bg-[#0b8c6a] text-white flex items-center justify-center transition-all duration-300"
              >
                <Phone size={20} />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                aria-label="Email SL Tours"
                className="w-11 h-11 rounded-full bg-gray-400 hover:bg-[#0b8c6a] text-white flex items-center justify-center transition-all duration-300"
              >
                <Mail size={20} />
              </a>
              <Link
                to="/destinations"
                aria-label="Explore Sri Lanka Destinations"
                className="w-11 h-11 rounded-full bg-gray-400 hover:bg-[#0b8c6a] text-white flex items-center justify-center transition-all duration-300"
              >
                <MapPin size={20} />
              </Link>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row items-center justify-center text-sm">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
