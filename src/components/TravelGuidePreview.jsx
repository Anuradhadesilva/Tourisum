import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, TrainFront, Utensils } from 'lucide-react';

const guideHighlights = [
  {
    title: 'Real Drive Times & Train Hack',
    description:
      'Honest hub-to-hub road durations plus the Nanu Oya → Ella 2.5-hour scenic train hack while your driver carries your luggage ahead.',
    icon: TrainFront,
    to: '/travel-guide#train-hack',
    cta: 'Read Train & Road Tips',
  },
  {
    title: 'Safari Picker, Temples & Poya Days',
    description:
      'Compare Yala, Udawalawe, Minneriya & Wilpattu, check temple & Buddha photo etiquette, and know what closes on monthly Poya Days.',
    icon: Compass,
    to: '/travel-guide#safari-picker',
    cta: 'Explore Essentials',
  },
  {
    title: 'Sri Lankan Food & Dish Decoder',
    description:
      'Decode Egg Hoppers, Kottu, Lamprais, Ambul Thiyal, and roadside clay-pot Buffalo Curd—with spice levels and the best region to try each.',
    icon: Utensils,
    to: '/travel-guide#food',
    cta: 'Open Food Decoder',
  },
];

const TravelGuidePreview = () => {
  return (
    <section className="py-24 bg-[#faf8f4] text-[#16201c] border-b border-[#e7e2d8]">
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <h4 className="text-[#c87d14] font-semibold uppercase tracking-widest text-sm mb-2">
              Local Knowledge Hub
            </h4>
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#16201c] mb-4">
              Sri Lanka Travel & Food Guide
            </h2>
            <p className="text-lg text-[#4b5853] leading-relaxed">
              Practical island knowledge built for both international visitors and Sri Lankan road-trippers—no fluff, just real local tips.
            </p>
          </div>

          <Link
            to="/travel-guide"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0d1412] hover:bg-[#0b7a5c] text-white font-semibold text-sm transition-colors self-start md:self-auto shrink-0"
          >
            Open Full Travel Guide
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {guideHighlights.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.title}
                to={item.to}
                className="group bg-white rounded-3xl p-8 border border-[#e7e2d8] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#0b7a5c]/10 text-[#0b7a5c] flex items-center justify-center mb-6 group-hover:bg-[#0b7a5c] group-hover:text-white transition-colors">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-[#16201c] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-base text-[#4b5853] leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#0b7a5c] group-hover:text-[#086149]">
                  {item.cta}
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TravelGuidePreview;
