import React, { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Award, MapPin, Clock, Search, X } from 'lucide-react';
import { SafeImage } from '../components';
import { destinations, destinationCategories } from '../utils/data';
import { DESTINATION_IMAGES } from '../utils/data/destinationImages';
import { buildWhatsAppUrl } from '../utils/config';
import usePageMeta from '../hooks/usePageMeta';

const Destinations = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const activeCategory = searchParams.get('category') || 'all';

  usePageMeta({
    title: 'Discover Sri Lanka Destinations & Local Guides',
    description:
      'Explore Sri Lanka by interest — ancient UNESCO fortresses, misty hill country, golden beaches, and leopard safaris with local guide stories and tips.',
  });

  const selectCategory = (categoryId) => {
    if (categoryId === 'all') {
      setSearchParams({});
      return;
    }
    setSearchParams({ category: categoryId });
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredDestinations = destinations.filter((dest) => {
    const matchesCategory =
      activeCategory === 'all' || dest.category === activeCategory;
    if (!matchesCategory) {
      return false;
    }
    if (!normalizedQuery) {
      return true;
    }
    const searchableText =
      `${dest.name} ${dest.subtitle} ${dest.region} ${dest.description}`.toLowerCase();
    return searchableText.includes(normalizedQuery);
  });

  return (
    <div className="bg-white min-h-screen font-sans">
      {/* Header Section */}
      <div className="relative h-[50vh] min-h-[450px] pt-24 flex items-center justify-center overflow-hidden mb-14">
        <div className="absolute inset-0 z-0">
          <SafeImage
            src={DESTINATION_IMAGES.ella}
            alt="Sri Lanka Destinations"
            loading="eager"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0d1412]/55" />
        </div>
        <div className="relative z-10 text-center px-6">
          <h4 className="text-[#f7a01a] font-semibold mb-4 uppercase tracking-widest text-sm drop-shadow-md">
            Explore The Island
          </h4>
          <h1 className="text-5xl lg:text-7xl font-serif font-bold text-white mb-6 drop-shadow-xl">
            Discover Sri Lanka
          </h1>
          <p className="text-xl text-stone-200 max-w-2xl mx-auto drop-shadow-md">
            Real stories, local tips, and photo guides to Sri Lanka’s most unforgettable heritage sites, misty highlands, beaches, and wildlife parks.
          </p>
        </div>
      </div>

      {/* Category Filter & Search Bar */}
      <div className="container mx-auto px-6 lg:px-12 max-w-5xl mb-16">
        <div className="max-w-xl mx-auto mb-6 relative">
          <Search
            size={19}
            className="absolute left-5 top-1/2 -translate-y-1/2 text-[#4b5853]"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search places (e.g. Pigeon Island, Hiriketiya, Blue Beach, Madu River)..."
            aria-label="Search destinations"
            className="w-full pl-12 pr-12 py-3.5 rounded-full bg-[#faf8f4] border border-[#e7e2d8] text-base text-[#16201c] placeholder:text-[#64706b] focus:outline-none focus:border-[#0b7a5c] focus:ring-2 focus:ring-[#0b7a5c]/20 transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#4b5853] hover:text-[#16201c] p-1 cursor-pointer"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {destinationCategories.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => selectCategory(category.id)}
                className={`px-6 py-2.5 rounded-full text-base font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0b7a5c] text-white shadow-md'
                    : 'bg-[#faf8f4] text-[#4b5853] border border-[#e7e2d8] hover:border-[#0b7a5c] hover:text-[#0b7a5c]'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>
        <p className="text-center text-base text-[#4b5853] mt-4">
          Showing {filteredDestinations.length} curated destination guides
        </p>
      </div>

      {/* Destinations List */}
      <div className="container mx-auto px-6 lg:px-12 max-w-5xl space-y-24">
        {filteredDestinations.map((dest, index) => (
          <div
            key={dest.slug}
            className={`flex flex-col ${
              index % 2 !== 0 ? 'md:flex-row-reverse' : 'md:flex-row'
            } items-center gap-12 group`}
          >
            {/* Image Box */}
            <Link
              to={`/destination/${dest.slug}`}
              className="w-full md:w-1/2 relative block"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[4/3]">
                <SafeImage
                  src={dest.image}
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div
                className={`absolute top-6 ${
                  index % 2 !== 0 ? '-right-5' : '-left-5'
                } w-14 h-14 bg-[#0b7a5c] text-white rounded-full flex items-center justify-center text-xl font-bold shadow-lg border-4 border-white z-10`}
              >
                {dest.id}
              </div>
            </Link>

            {/* Content Box */}
            <div className="w-full md:w-1/2">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#faf8f4] border border-[#e7e2d8] text-[#4b5853]">
                  <MapPin size={12} className="text-[#0b7a5c]" /> {dest.region}
                </span>
                {dest.quickFacts.unesco && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#f7a01a]/15 text-[#c87d14]">
                    <Award size={12} /> UNESCO
                  </span>
                )}
              </div>

              <h4 className="text-[#c87d14] font-semibold uppercase tracking-widest text-sm mb-2">
                {dest.subtitle}
              </h4>
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#16201c] mb-4">
                <Link
                  to={`/destination/${dest.slug}`}
                  className="hover:text-[#0b7a5c] transition-colors"
                >
                  {dest.name}
                </Link>
              </h2>
              <p className="text-[#4b5853] text-lg leading-relaxed mb-5">
                {dest.description}
              </p>

              <div className="flex items-center gap-2 text-base text-[#4b5853] mb-6">
                <Clock size={17} className="text-[#0b7a5c]" />
                <span>Recommended visit: {dest.quickFacts.durationNeeded}</span>
              </div>

              <Link
                to={`/destination/${dest.slug}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0b7a5c] hover:bg-[#086149] text-white font-semibold text-base transition-colors shadow-sm"
              >
                Read Full Guide <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Call to Action */}
      <div className="mt-32 text-center bg-[#faf8f4] py-24 border-t border-[#e7e2d8]">
        <div className="container mx-auto px-6 max-w-3xl">
          <h2 className="text-4xl font-serif font-bold text-[#16201c] mb-6">
            Ready to see these places in person?
          </h2>
          <p className="text-[#4b5853] text-lg mb-10">
            Let us craft a tailor-made tour that perfectly fits your schedule and allows you to experience the true magic of Sri Lanka.
          </p>
          <a
            href={buildWhatsAppUrl(
              "Hi! I'd like to plan a custom Sri Lanka tour visiting your top destinations."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 bg-[#0b7a5c] text-white hover:bg-[#086149] rounded-full transition-colors font-semibold tracking-wide text-lg shadow-xl"
          >
            Plan Your Journey With Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default Destinations;
