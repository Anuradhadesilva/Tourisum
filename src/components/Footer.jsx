import React from 'react';
import { Link } from 'react-router-dom';
import { ThumbsUp, MessageSquare, Camera, MessageCircle as WhatsApp } from 'lucide-react';

const Footer = () => {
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
              {['Sri Lanka Tour Packages', 'Special Interest Tours', 'Tailor-Made Tours', 'Sri Lanka Day Tours'].map(link => (
                <li key={link}><Link to="/" className="hover:text-[#0b8c6a] transition-colors">{link}</Link></li>
              ))}
            </ul>
          </div>

          {/* Get In Touch */}
          <div>
            <h3 className="text-gray-900 text-xl font-bold mb-8 font-serif">Get In Touch</h3>
            <div className="space-y-2 text-[15px] leading-relaxed">
              <p>Call Us : +94 77 668 6965</p>
              <p>WhatsApp : +94 72 105 8986</p>
              <p className="pt-4">info@visitsrilanka.com</p>
              <p className="pt-4">No. 61/2, Reavtha Road, Balapitiya, Sri Lanka</p>
            </div>
          </div>

          {/* Logo & Socials */}
          <div className="flex flex-col items-start lg:items-center">
            <Link to="/" className="flex flex-col items-center mb-10">
              <div className="flex text-7xl font-bold leading-none mb-2">
                <span className="text-[#0b8c6a]">S</span>
                <span className="text-[#4285F4] -ml-2">L</span>
              </div>
              <span className="text-gray-900 text-sm tracking-widest font-medium uppercase">SL TOURS</span>
            </Link>
            <div className="flex gap-4">
              <a href="#" className="w-11 h-11 rounded-full bg-gray-400 hover:bg-[#0b8c6a] text-white flex items-center justify-center transition-all duration-300">
                <WhatsApp size={20} />
              </a>
              <a href="#" className="w-11 h-11 rounded-full bg-gray-400 hover:bg-[#0b8c6a] text-white flex items-center justify-center transition-all duration-300">
                <ThumbsUp size={20} />
              </a>
              <a href="#" className="w-11 h-11 rounded-full bg-gray-400 hover:bg-[#0b8c6a] text-white flex items-center justify-center transition-all duration-300">
                <MessageSquare size={20} />
              </a>
              <a href="#" className="w-11 h-11 rounded-full bg-gray-400 hover:bg-[#0b8c6a] text-white flex items-center justify-center transition-all duration-300">
                <Camera size={20} />
              </a>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row items-center justify-center text-sm">
          <p>© {new Date().getFullYear()} Designed & developed by Creative Street (Pvt) Ltd</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
