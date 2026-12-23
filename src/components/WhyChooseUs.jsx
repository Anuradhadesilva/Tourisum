import React from 'react';
import { Shield, FileText, Settings, Users, Clock, Award } from 'lucide-react';

const WHY_CHOOSE_FEATURES = [
  {
    icon: Shield,
    title: '15+ YEARS OF EXPERIENCE',
    desc: 'Delivering memorable journeys with trusted expertise built over a decade in Sri Lankan tourism.',
  },
  {
    icon: FileText,
    title: 'LICENSED & RECOGNISED',
    desc: 'Officially licensed by SLTDA (Sri Lanka Tourism Development Authority) for your peace of mind.',
  },
  {
    icon: Settings,
    title: 'CUSTOMIZED TOURS',
    desc: 'Tailor-made itineraries crafted to suit your interests, travel style, and budget.',
  },
  {
    icon: Users,
    title: 'ENGLISH-SPEAKING GUIDES',
    desc: 'Friendly chauffeurs who make your journey smooth, safe, and easy to follow.',
  },
  {
    icon: Clock,
    title: '24/7 ASSISTANCE',
    desc: 'Round-the-clock support to keep your trip worry-free, wherever you are.',
  },
  {
    icon: Award,
    title: 'PROFESSIONAL YET PERSONAL',
    desc: 'A perfect blend of professionalism and personalized service to make you feel at home.',
  },
];

const VARIANT_STYLES = {
  home: {
    section: 'py-24 bg-white',
    eyebrow: 'text-gray-500 font-medium mb-4',
    heading: 'text-5xl font-serif font-bold text-[#111]',
    card: 'border border-gray-100 rounded-3xl p-10 flex flex-col items-center text-center hover:shadow-xl transition-all duration-300',
    iconWrap: 'mb-6 text-[#111]',
  },
  about: {
    section: 'bg-gray-50 py-24 border-y border-gray-100 mb-24',
    eyebrow: 'text-[#f7a01a] font-medium mb-4 uppercase tracking-widest text-sm',
    heading: 'text-4xl lg:text-5xl font-serif font-bold text-[#111]',
    card: 'bg-white rounded-3xl p-10 flex flex-col items-center text-center shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-50 transform hover:-translate-y-1',
    iconWrap: 'mb-6 text-[#0b8c6a] p-4 bg-[#0b8c6a]/10 rounded-full',
  },
};

const WhyChooseUs = ({
  eyebrow = 'Founded in 2013',
  title = 'Why Choose Us?',
  variant = 'home',
}) => {
  const styles = VARIANT_STYLES[variant];

  return (
    <section className={styles.section}>
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
        <div className="text-center mb-16">
          <h4 className={styles.eyebrow}>{eyebrow}</h4>
          <h2 className={styles.heading}>{title}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className={styles.card}>
                <div className={styles.iconWrap}>
                  <Icon size={40} strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-bold text-[#111] mb-3 uppercase tracking-wide">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-[15px] leading-relaxed">{feature.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
