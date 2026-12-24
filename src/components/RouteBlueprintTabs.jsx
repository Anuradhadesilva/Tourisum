import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Car,
  AlertTriangle,
  ArrowRight,
  Compass,
  MapPin,
  CheckCircle2,
} from 'lucide-react';
import { routeBlueprints } from '../utils/data';

const RouteBlueprintTabs = () => {
  const [selectedDays, setSelectedDays] = useState(7);
  const activeRoute =
    routeBlueprints.find((item) => item.days === selectedDays) ||
    routeBlueprints[1];

  return (
    <section id="route-blueprints" className="py-24 bg-white text-[#16201c]">
      <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h4 className="text-[#c87d14] font-semibold uppercase tracking-widest text-sm mb-2">
            The Right Way vs. The Wrong Way
          </h4>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#16201c] mb-4">
            Smart Sri Lanka Route Blueprints
          </h2>
          <p className="text-lg text-[#4b5853] leading-relaxed">
            Sri Lanka looks small on a map, but mountain roads take time. Follow these local clockwise loops to save 6–8 hours of backtracking.
          </p>
        </div>

        {/* 5 / 7 / 10 Day Selector */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          {routeBlueprints.map((blueprint) => {
            const isSelected = blueprint.days === selectedDays;
            return (
              <button
                key={blueprint.id}
                type="button"
                onClick={() => setSelectedDays(blueprint.days)}
                className={`px-7 py-3 rounded-full text-base font-semibold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#0b7a5c] text-white shadow-md'
                    : 'bg-[#faf8f4] text-[#4b5853] border border-[#e7e2d8] hover:border-[#0b7a5c] hover:text-[#0b7a5c]'
                }`}
              >
                {blueprint.days} Days
              </button>
            );
          })}
        </div>

        {/* Active Blueprint Card */}
        <div className="bg-[#faf8f4] rounded-3xl p-8 sm:p-10 border border-[#e7e2d8] shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 pb-6 border-b border-[#e7e2d8]">
            <div>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold uppercase tracking-wider text-[#0b7a5c] mb-2">
                <CheckCircle2 size={16} /> Optimal {activeRoute.days}-Day Loop
              </span>
              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#16201c]">
                {activeRoute.title}
              </h3>
              <p className="text-base text-[#4b5853] mt-2 max-w-2xl leading-relaxed">
                {activeRoute.summary}
              </p>
            </div>
            <Link
              to={`/plan-trip?days=${activeRoute.days}`}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#0b7a5c] hover:bg-[#086149] text-white font-semibold text-base transition-colors shadow-md flex-shrink-0"
            >
              Customize {activeRoute.days}-Day Route <ArrowRight size={18} />
            </Link>
          </div>

          {/* Stops with Real Drive Times */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
            {activeRoute.stops.map((stop, index) => (
              <div
                key={`${activeRoute.id}-${index}-${stop.place}`}
                className="bg-white rounded-2xl p-5 border border-[#e7e2d8] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="w-8 h-8 rounded-full bg-[#0b7a5c] text-white text-sm font-bold flex items-center justify-center flex-shrink-0">
                      {index + 1}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#c87d14] bg-[#f7a01a]/12 px-3 py-1 rounded-full">
                      <Car size={14} /> {stop.driveTimeFromPrev}
                    </span>
                  </div>
                  <h4 className="text-lg font-serif font-bold text-[#16201c] mb-1.5 flex items-center gap-1.5">
                    <MapPin size={16} className="text-[#0b7a5c] flex-shrink-0" />
                    <span>{stop.place}</span>
                  </h4>
                  <p className="text-base text-[#4b5853] leading-relaxed">
                    {stop.highlight}
                  </p>
                </div>

                {stop.placeSlug && (
                  <Link
                    to={`/destination/${stop.placeSlug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b7a5c] hover:text-[#086149] transition-colors"
                  >
                    Read Place Guide <ArrowRight size={14} />
                  </Link>
                )}
              </div>
            ))}
          </div>

          {/* Mistake Warning + Season Note */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="bg-white rounded-2xl p-6 border-l-4 border-[#c87d14] shadow-sm">
              <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#c87d14] mb-2">
                <AlertTriangle size={18} /> Avoid This Common Mistake
              </div>
              <p className="text-base font-semibold text-[#16201c] mb-1">
                Wrong way: {activeRoute.mistakeWarning.wrongRoute}
              </p>
              <p className="text-base text-[#4b5853] leading-relaxed">
                {activeRoute.mistakeWarning.explanation}
              </p>
            </div>

            <div className="bg-white rounded-2xl p-6 border-l-4 border-[#0b7a5c] shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0b7a5c] mb-2">
                  <Compass size={18} /> Monsoon-Smart Tip
                </div>
                <p className="text-base text-[#4b5853] leading-relaxed">
                  {activeRoute.eastCoastSwapNote}
                </p>
              </div>
              <div className="mt-4">
                <Link
                  to={`/tour/${activeRoute.recommendedTourId}`}
                  className="inline-flex items-center gap-1.5 text-base font-semibold text-[#0b7a5c] hover:underline"
                >
                  View Matching {activeRoute.days}-Day Tour Package{' '}
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RouteBlueprintTabs;
