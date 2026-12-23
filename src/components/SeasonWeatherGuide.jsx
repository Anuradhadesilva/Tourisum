import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sun, Umbrella, Waves, Mountain, ArrowRight } from 'lucide-react';
import { seasonGuide, getDestinationBySlug } from '../utils/data';

const getCoastBadgeClass = (coastKey) => {
  if (coastKey === 'south-west') {
    return 'bg-[#0b7a5c] text-white';
  }
  if (coastKey === 'east') {
    return 'bg-[#c87d14] text-white';
  }
  return 'bg-[#16201c] text-white';
};

const SeasonWeatherGuide = () => {
  const [selectedMonth, setSelectedMonth] = useState(1);
  const season =
    seasonGuide.find((item) => item.monthIndex === selectedMonth) ||
    seasonGuide[0];

  const featuredPlaces = season.recommendedSlugs
    .map((slug) => getDestinationBySlug(slug))
    .filter(Boolean);

  return (
    <section id="best-time" className="py-24 bg-[#faf8f4] text-[#16201c]">
      <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h4 className="text-[#c87d14] font-semibold uppercase tracking-widest text-sm mb-2">
            Two Monsoons, Year-Round Sunshine
          </h4>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#16201c] mb-4">
            Best Time to Visit Sri Lanka
          </h2>
          <p className="text-lg text-[#4b5853] leading-relaxed">
            Pick your travel month below — we&apos;ll instantly show you which coast is sunny so you never book a rainy beach.
          </p>
        </div>

        {/* 12-Month Selector */}
        <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-2.5 mb-10">
          {seasonGuide.map((item) => {
            const isSelected = item.monthIndex === selectedMonth;
            return (
              <button
                key={item.month}
                type="button"
                onClick={() => setSelectedMonth(item.monthIndex)}
                aria-pressed={isSelected}
                className={`py-3 rounded-xl text-base font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#0b7a5c] text-white shadow-md'
                    : 'bg-white text-[#4b5853] border border-[#e7e2d8] hover:border-[#0b7a5c] hover:text-[#0b7a5c]'
                }`}
              >
                {item.shortMonth}
              </button>
            );
          })}
        </div>

        {/* Active Month Result Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#e7e2d8] shadow-sm">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 mb-8 border-b border-[#e7e2d8]">
            <div>
              <span
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold tracking-wide mb-3 ${getCoastBadgeClass(season.coastKey)}`}
              >
                <Sun size={16} /> Best Coast: {season.bestCoast}
              </span>
              <h3 className="text-3xl font-serif font-bold text-[#16201c]">
                Sri Lanka in {season.month}
              </h3>
            </div>
            <Link
              to={`/plan-trip?month=${season.monthIndex}`}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#0b7a5c] hover:bg-[#086149] text-white font-semibold text-base transition-colors shadow-md flex-shrink-0"
            >
              Plan a {season.month} Trip <ArrowRight size={18} />
            </Link>
          </div>

          <p className="text-lg text-[#4b5853] leading-relaxed mb-8">
            {season.monsoonSummary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-[#faf8f4] rounded-2xl p-6 border border-[#e7e2d8]">
              <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0b7a5c] mb-3">
                <Waves size={18} /> Sunny Beaches
              </div>
              <ul className="space-y-2 text-base text-[#16201c] font-medium">
                {season.topBeaches.map((beach) => (
                  <li key={beach}>&bull; {beach}</li>
                ))}
              </ul>
            </div>

            <div className="bg-[#faf8f4] rounded-2xl p-6 border border-[#e7e2d8]">
              <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0b7a5c] mb-3">
                <Mountain size={18} /> Top Regions
              </div>
              <ul className="space-y-2 text-base text-[#16201c] font-medium">
                {season.topRegions.map((region) => (
                  <li key={region}>&bull; {region}</li>
                ))}
              </ul>
            </div>

            <div className="bg-[#faf8f4] rounded-2xl p-6 border border-[#e7e2d8]">
              <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#c87d14] mb-3">
                <Umbrella size={18} /> Weather Note
              </div>
              <p className="text-base text-[#4b5853] leading-relaxed">
                {season.avoidNote}
              </p>
            </div>
          </div>

          {/* Clickable Recommended Place Guides */}
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-[#4b5853] mb-3">
              Recommended Place Guides for {season.month}
            </p>
            <div className="flex flex-wrap gap-3">
              {featuredPlaces.map((place) => (
                <Link
                  key={place.slug}
                  to={`/destination/${place.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#faf8f4] border border-[#e7e2d8] hover:border-[#0b7a5c] text-[#16201c] hover:text-[#0b7a5c] text-base font-semibold transition-colors"
                >
                  {place.name} <ArrowRight size={15} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SeasonWeatherGuide;
