import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';

const Header = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toursMenuOpen, setToursMenuOpen] = useState(false);

  const navLinkClass = (path) =>
    location.pathname === path
      ? 'text-[#f7a01a] font-semibold transition-colors'
      : 'text-white/90 hover:text-[#f7a01a] font-medium transition-colors';

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${scrolled ? 'bg-[#0d1412]/95 backdrop-blur-xl border-white/10 py-4 shadow-2xl' : 'bg-gradient-to-b from-[#0d1412]/75 via-[#0d1412]/35 to-transparent border-transparent py-6'}`}>
      <div className="container mx-auto px-8 max-w-7xl flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex flex-col">
          <span className="text-white text-2xl lg:text-[32px] font-extrabold tracking-tight font-serif leading-none">
            SL <span className="text-[#f7a01a] font-sans font-light italic">Tours</span>
          </span>
          <span className="text-stone-300 text-[11px] tracking-[0.22em] uppercase mt-1">Sri Lanka</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8 xl:gap-10 text-base xl:text-[17px]">
          <Link to="/" className={navLinkClass('/')}>Home</Link>
          <Link to="/destinations" className={navLinkClass('/destinations')}>Destinations</Link>
          <Link to="/travel-guide" className={navLinkClass('/travel-guide')}>Travel Guide</Link>
          <div
            className="relative py-2"
            onMouseEnter={() => setToursMenuOpen(true)}
            onMouseLeave={() => setToursMenuOpen(false)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                setToursMenuOpen(false);
              }
            }}
          >
            <button
              type="button"
              aria-expanded={toursMenuOpen}
              aria-haspopup="menu"
              onClick={() => setToursMenuOpen((open) => !open)}
              className="cursor-pointer flex items-center gap-1.5 text-white/90 hover:text-[#f7a01a] font-medium transition-colors"
            >
              Our Tours <ChevronDown size={16} className={`transition-transform duration-300 ${toursMenuOpen ? 'rotate-180' : ''}`} />
            </button>

            {/* Invisible bridge to prevent hover loss */}
            <div
              role="menu"
              className={`absolute top-full left-0 pt-4 w-52 transition-all duration-300 transform z-50 ${toursMenuOpen
                ? 'opacity-100 pointer-events-auto translate-y-0'
                : 'opacity-0 pointer-events-none translate-y-2'
                }`}
            >
              <div className="bg-white text-[#16201c] border border-[#e7e2d8] rounded-xl shadow-xl overflow-hidden text-base font-medium">
                <Link role="menuitem" to="/?category=1-day#tours" onClick={() => setToursMenuOpen(false)} className="block px-4 py-3 hover:bg-[#faf8f4] hover:text-[#0b7a5c] transition-colors">1 Day Tours</Link>
                <Link role="menuitem" to="/?category=3-day#tours" onClick={() => setToursMenuOpen(false)} className="block px-4 py-3 hover:bg-[#faf8f4] hover:text-[#0b7a5c] transition-colors">3 Day Escapes</Link>
                <Link role="menuitem" to="/?category=5-day#tours" onClick={() => setToursMenuOpen(false)} className="block px-4 py-3 hover:bg-[#faf8f4] hover:text-[#0b7a5c] transition-colors">5 Day Explorers</Link>
                <Link role="menuitem" to="/?category=7-day#tours" onClick={() => setToursMenuOpen(false)} className="block px-4 py-3 hover:bg-[#faf8f4] hover:text-[#0b7a5c] transition-colors">7 Day Explorers</Link>
                <Link role="menuitem" to="/?category=10-day#tours" onClick={() => setToursMenuOpen(false)} className="block px-4 py-3 hover:bg-[#faf8f4] hover:text-[#0b7a5c] transition-colors">10 Day Grand Tours</Link>
              </div>
            </div>
          </div>
          <Link to="/about" className={navLinkClass('/about')}>About Us</Link>
          <Link to="/contact" className={navLinkClass('/contact')}>Contact</Link>
        </nav>

        {/* CTA Button */}
        <Link to="/plan-trip" className="hidden lg:inline-flex items-center justify-center px-8 py-3 bg-[#0b7a5c] text-white hover:bg-[#086149] rounded-full transition-colors font-semibold tracking-wide text-base shadow-md">
          Plan Your Trip
        </Link>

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
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#0d1412] border-b border-white/10 flex flex-col py-6 px-6 gap-6 shadow-2xl">
          <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-lg text-white">Home</Link>
          <Link to="/destinations" onClick={() => setMobileMenuOpen(false)} className="text-lg text-stone-300 hover:text-white">Destinations</Link>
          <Link to="/travel-guide" onClick={() => setMobileMenuOpen(false)} className="text-lg text-stone-300 hover:text-white">Travel Guide</Link>
          <Link to="/?category=all#tours" onClick={() => setMobileMenuOpen(false)} className="text-lg text-stone-300 hover:text-white">Our Tours</Link>
          <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="text-lg text-stone-300 hover:text-white">About Us</Link>
          <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="text-lg text-stone-300 hover:text-white">Contact</Link>
          <Link to="/plan-trip" onClick={() => setMobileMenuOpen(false)} className="inline-block text-center py-3 bg-[#0b7a5c] hover:bg-[#086149] text-white rounded-full font-semibold transition-colors">Plan Your Trip</Link>
        </div>
      )}
    </header>
  );
};

export default Header;
