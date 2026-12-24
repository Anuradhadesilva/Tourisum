import React from 'react';
import { Shield, FileText, Settings, Users, Clock, Award } from 'lucide-react';

const WHY_CHOOSE_FEATURES = [
  {
    icon: Shield,
    title: '20+ YEARS OF EXPERIENCE',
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
    section: 'py-24 bg-white border-y border-[#e7e2d8]',
    card: 'bg-[#faf8f4] border border-[#e7e2d8] rounded-3xl p-10 flex flex-col items-center text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300',
  },
  about: {
    section: 'bg-[#faf8f4] py-24 border-y border-[#e7e2d8] mb-24',
    card: 'bg-white border border-[#e7e2d8] rounded-3xl p-10 flex flex-col items-center text-center shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300',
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
          <h4 className="text-[#c87d14] font-semibold mb-3 uppercase tracking-widest text-sm">{eyebrow}</h4>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#16201c]">{title}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className={styles.card}>
                <div className="mb-6 text-[#0b7a5c] p-4 bg-[#0b7a5c]/10 rounded-full">
                  <Icon size={36} strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-bold text-[#16201c] mb-3 uppercase tracking-wide">
                  {feature.title}
                </h3>
                <p className="text-[#4b5853] text-[15px] leading-relaxed">{feature.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
