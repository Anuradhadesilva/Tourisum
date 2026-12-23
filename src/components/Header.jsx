import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/config';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${scrolled ? 'bg-[#0a0a0c]/95 backdrop-blur-xl border-white/10 py-4 shadow-2xl' : 'bg-gradient-to-b from-black/70 via-black/30 to-transparent border-transparent py-6'}`}>
      <div className="container mx-auto px-8 max-w-7xl flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex flex-col">
          <span className="text-white text-2xl lg:text-3xl font-extrabold tracking-tight font-serif">
            SL <span className="text-[#f7a01a] font-sans font-light italic">Tours</span>
          </span>
          <span className="text-gray-400 text-[10px] tracking-[0.2em] uppercase mt-0.5">Sri Lanka</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-12 text-[15px]">
          <Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link>
          <Link to="/about" className="text-gray-300 hover:text-white transition-colors">About Us</Link>
          <Link to="/destinations" className="text-gray-300 hover:text-white transition-colors">Destinations</Link>
          <div className="relative group cursor-pointer flex items-center gap-1 text-gray-300 hover:text-white transition-colors py-2">
            Our Tours <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
            
            {/* Invisible bridge to prevent hover loss */}
            <div className="absolute top-full left-0 pt-4 w-48 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50">
              <div className="bg-white text-gray-800 rounded-xl shadow-xl overflow-hidden">
                <Link to="/?category=1-day#tours" className="block px-4 py-3 hover:bg-gray-50 transition-colors">1 Day Tours</Link>
                <Link to="/?category=3-day#tours" className="block px-4 py-3 hover:bg-gray-50 transition-colors">3 Day Escapes</Link>
                <Link to="/?category=5-day#tours" className="block px-4 py-3 hover:bg-gray-50 transition-colors">5 Day Explorers</Link>
                <Link to="/?category=7-day#tours" className="block px-4 py-3 hover:bg-gray-50 transition-colors">7 Day Explorers</Link>
              </div>
            </div>
          </div>
          <Link to="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link>
        </nav>

        {/* CTA Button */}
        <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="hidden lg:inline-flex items-center justify-center px-10 py-3.5 bg-[#8b7355] text-white hover:bg-[#7a654b] rounded-full transition-colors font-medium tracking-wide text-[15px]">
          Plan Your Trip
        </a>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          className="lg:hidden text-white"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#0a0a0c] border-b border-white/10 flex flex-col py-6 px-6 gap-6 shadow-2xl">
           <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-lg text-white">Home</Link>
           <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="text-lg text-gray-300">About Us</Link>
           <Link to="/destinations" onClick={() => setMobileMenuOpen(false)} className="text-lg text-gray-300">Destinations</Link>
           <Link to="/?category=all#tours" onClick={() => setMobileMenuOpen(false)} className="text-lg text-gray-300">Our Tours</Link>
           <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="text-lg text-gray-300">Contact</Link>
           <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="inline-block text-center py-3 bg-[#f7a01a] text-black rounded-lg font-bold">Plan Your Trip</a>
        </div>
      )}
    </header>
  );
};

export default Header;
