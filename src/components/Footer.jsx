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
    <footer className="bg-[#0d1412] text-stone-300 pt-24 pb-10 border-t border-white/10 relative z-10 font-sans">
      <div className="container mx-auto px-8 lg:px-12 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-20">

          {/* Quick Links */}
          <div>
            <h3 className="text-white text-xl font-bold mb-8 font-serif">Quick Links</h3>
            <ul className="space-y-4 text-[15px]">
              {[
                { name: 'Home', path: '/' },
                { name: 'Destinations', path: '/destinations' },
                { name: 'Travel Guide', path: '/travel-guide' },
                { name: 'Plan Your Trip', path: '/plan-trip' },
                { name: 'About Us', path: '/about' },
                { name: 'Contact Us', path: '/contact' },
              ].map(link => (
                <li key={link.name}><Link to={link.path} className="text-stone-300 hover:text-[#f7a01a] transition-colors">{link.name}</Link></li>
              ))}
            </ul>
          </div>

          {/* Tours */}
          <div>
            <h3 className="text-white text-xl font-bold mb-8 font-serif">Tours</h3>
            <ul className="space-y-4 text-[15px]">
              {tourLinks.map(link => (
                <li key={link.name}><Link to={link.path} className="text-stone-300 hover:text-[#f7a01a] transition-colors">{link.name}</Link></li>
              ))}
            </ul>
          </div>

          {/* Get In Touch */}
          <div>
            <h3 className="text-white text-xl font-bold mb-8 font-serif">Get In Touch</h3>
            <div className="space-y-2 text-[15px] leading-relaxed">
              <p>
                Call Us :{' '}
                <a href={SITE_CONFIG.phoneHref} className="hover:text-[#f7a01a] transition-colors">
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </p>
              <p>
                WhatsApp :{' '}
                <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="hover:text-[#f7a01a] transition-colors">
                  {SITE_CONFIG.whatsappDisplay}
                </a>
              </p>
              <p className="pt-4">
                <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-[#f7a01a] transition-colors">
                  {SITE_CONFIG.email}
                </a>
              </p>
              <p className="pt-4 text-stone-400">{SITE_CONFIG.address}</p>
            </div>
          </div>

          {/* Logo & Direct Channels */}
          <div className="flex flex-col items-start lg:items-center">
            <Link to="/" className="flex flex-col items-start lg:items-center mb-8">
              <span className="text-white text-3xl lg:text-4xl font-extrabold tracking-tight font-serif">
                SL <span className="text-[#f7a01a] font-sans font-light italic">Tours</span>
              </span>
              <span className="text-stone-400 text-[11px] tracking-[0.25em] uppercase mt-1">Sri Lanka</span>
            </Link>
            <p className="text-stone-400 text-base lg:text-center mb-8 max-w-xs leading-relaxed">
              Tailor-made private journeys across Sri Lanka with trusted local guides.
            </p>
            <div className="flex gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#0b7a5c] text-white flex items-center justify-center transition-all duration-300"
              >
                <WhatsApp size={20} />
              </a>
              <a
                href={SITE_CONFIG.phoneHref}
                aria-label="Call SL Tours"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#0b7a5c] text-white flex items-center justify-center transition-all duration-300"
              >
                <Phone size={20} />
              </a>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                aria-label="Email SL Tours"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#0b7a5c] text-white flex items-center justify-center transition-all duration-300"
              >
                <Mail size={20} />
              </a>
              <Link
                to="/destinations"
                aria-label="Explore Sri Lanka Destinations"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-[#0b7a5c] text-white flex items-center justify-center transition-all duration-300"
              >
                <MapPin size={20} />
              </Link>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-center text-sm text-stone-400">
          <p>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
