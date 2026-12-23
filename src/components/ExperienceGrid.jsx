import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SafeImage from './SafeImage';
import { DESTINATION_IMAGES } from '../utils/data/destinationImages';

const experiences = [
  {
    title: 'Ancient History',
    subtitle: '2,500-year-old rock fortresses, cave murals & royal cities',
    image: DESTINATION_IMAGES.sigiriya,
    to: '/destinations?category=history-culture',
  },
  {
    title: 'Misty Mountains',
    subtitle: 'Blue hill-country trains, waterfalls & emerald tea estates',
    image: DESTINATION_IMAGES.ella,
    to: '/destinations?category=hill-country',
  },
  {
    title: 'Golden Beaches',
    subtitle: 'South Coast whale watching & summer East Coast lagoons',
    image: DESTINATION_IMAGES.mirissa,
    to: '/destinations?category=beaches',
  },
  {
    title: 'Wildlife Safaris',
    subtitle: 'Yala leopards & Minneriya’s Great Elephant Gathering',
    image: DESTINATION_IMAGES.yala,
    to: '/destinations?category=wildlife',
  },
  {
    title: 'Smart Route Planner',
    subtitle: 'Build a custom 5, 7, or 10-day loop matched to your month',
    image: DESTINATION_IMAGES.galleFort,
    to: '/plan-trip',
  },
  {
    title: '10-Day Grand Loop',
    subtitle: 'Unhurried all-in-one private journey across the whole island',
    image: DESTINATION_IMAGES.polonnaruwa,
    to: '/tour/5',
  },
];

const ExperienceGrid = () => {
  return (
    <section className="py-24 bg-white text-[#16201c] border-y border-[#e7e2d8]">
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h4 className="text-[#c87d14] font-semibold uppercase tracking-widest text-sm mb-2">
            Explore By Interest
          </h4>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#16201c] mb-4">
            Explore Sri Lanka by Experience
          </h2>
          <p className="text-lg text-[#4b5853] leading-relaxed">
            Whether you dream of ancient kingdoms, leopard safaris, misty train rides, or tropical coral bays—start with what excites you most.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {experiences.map((exp) => (
            <Link
              key={exp.title}
              to={exp.to}
              className="group relative rounded-3xl overflow-hidden aspect-[4/3] shadow-md hover:shadow-xl transition-all block"
            >
              <SafeImage
                src={exp.image}
                alt={exp.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d1412]/90 via-[#0d1412]/35 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-2xl font-serif font-bold text-white mb-1.5 flex items-center justify-between">
                  <span>{exp.title}</span>
                  <ArrowRight
                    size={20}
                    className="text-[#f7a01a] group-hover:translate-x-1 transition-transform"
                  />
                </h3>
                <p className="text-base text-stone-200 leading-snug">
                  {exp.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceGrid;
