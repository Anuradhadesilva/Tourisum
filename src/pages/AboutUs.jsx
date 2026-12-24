import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  Car,
  ChevronLeft,
  ChevronRight,
  MapPin,
  MessageCircle,
  ShieldCheck,
  X,
} from 'lucide-react';
import { SafeImage, WhyChooseUs } from '../components';
import { guideProfile, tourMemories } from '../utils/data';
import { buildWhatsAppUrl } from '../utils/config';
import usePageMeta from '../hooks/usePageMeta';

const AboutUs = () => {
  const location = useLocation();
  const [activeMemoryIndex, setActiveMemoryIndex] = useState(null);

  usePageMeta({
    title: 'About Us',
    description:
      'Meet Lal De Silva and the SLTDA-licensed SL Tours Sri Lanka team crafting personalized private journeys for over 15 years.',
  });

  useEffect(() => {
    if (location.hash === '#memories') {
      const section = document.getElementById('memories');
      if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location.hash]);

  useEffect(() => {
    if (activeMemoryIndex === null) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveMemoryIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveMemoryIndex((idx) => (idx + 1) % tourMemories.length);
      } else if (event.key === 'ArrowLeft') {
        setActiveMemoryIndex((idx) => (idx - 1 + tourMemories.length) % tourMemories.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeMemoryIndex]);

  const activeMemory = activeMemoryIndex === null ? null : tourMemories[activeMemoryIndex];

  const showPrevMemory = () => {
    setActiveMemoryIndex((idx) => (idx - 1 + tourMemories.length) % tourMemories.length);
  };

  const showNextMemory = () => {
    setActiveMemoryIndex((idx) => (idx + 1) % tourMemories.length);
  };

  return (
    <main className="bg-[#faf8f4] min-h-screen font-sans text-[#16201c]">
      {/* Header Section */}
      <section className="relative h-[50vh] min-h-[430px] pt-24 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <SafeImage
            src={guideProfile.heroImage}
            alt="Sri Lanka Hill Country scenery"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0d1412]/65" />
        </div>
        <div className="relative z-10 text-center px-6">
          <h4 className="text-[#f7a01a] font-semibold mb-4 uppercase tracking-widest text-sm drop-shadow-md">
            Our Story
          </h4>
          <h1 className="text-5xl lg:text-7xl font-serif font-bold text-white mb-6 drop-shadow-xl">
            About SL Tours
          </h1>
          <p className="text-xl text-stone-200 max-w-2xl mx-auto drop-shadow-md">
            Discover the local passion, safety, and personal care behind every Sri Lankan journey.
          </p>
        </div>
      </section>

      {/* Main Biography + Trust Stats Section */}
      <section className="py-24 bg-white border-b border-[#e7e2d8]">
        <div className="container mx-auto px-6 lg:px-12 max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2">
              <div className="relative">
                <SafeImage
                  src={guideProfile.photo}
                  alt={`${guideProfile.name} — ${guideProfile.role}`}
                  className="rounded-3xl shadow-2xl z-10 relative object-cover w-full h-[540px]"
                />
                <div className="absolute -bottom-5 -left-5 w-full h-full border-2 border-[#0b7a5c] rounded-3xl z-0" />
              </div>

              {/* Trust Strip */}
              <div className="grid grid-cols-3 gap-3 mt-10">
                {guideProfile.trustStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-[#faf8f4] border border-[#e7e2d8] rounded-2xl p-4 text-center"
                  >
                    <p className="text-xl sm:text-2xl font-serif font-bold text-[#0b7a5c]">
                      {stat.value}
                    </p>
                    <p className="text-xs sm:text-sm text-[#4b5853] mt-1 leading-snug">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="w-full lg:w-1/2">
              <h4 className="text-[#c87d14] font-semibold tracking-widest uppercase mb-2 text-sm">
                Meet The Founder
              </h4>
              <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-8 text-[#16201c] leading-tight">
                Welcome to SL Tours Sri Lanka
              </h2>
              <div className="space-y-5 text-lg text-[#4b5853] leading-relaxed">
                <p>
                  <strong>Ayubowan!</strong> I am Lal, your personal guide and the founder of SL Tours. For over 15 years, I have had the privilege of showing travelers from all over the world the breathtaking beauty, rich history, and warm hospitality of Sri Lanka.
                </p>
                <p>
                  What started as a passion for driving and sharing local stories has grown into a fully licensed and trusted tour service. My core philosophy remains unchanged: <em>every traveler deserves a journey that feels personal, authentic, and completely stress-free.</em>
                </p>
                <p>
                  I personally oversee every itinerary we create—whether you are seeking wildlife safaris, misty hill-country train rides, ancient kingdoms, or relaxing golden beaches.
                </p>
                <p className="font-medium text-[#16201c]">
                  Come as a guest, leave as a friend. I look forward to welcoming you to Sri Lanka!
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#e7e2d8] flex flex-wrap items-center justify-between gap-6">
                <div>
                  <p className="font-serif italic text-3xl text-[#0b7a5c] mb-1">
                    {guideProfile.name}
                  </p>
                  <p className="text-[#64706b] text-sm uppercase tracking-wider">
                    {guideProfile.role}
                  </p>
                </div>

                <a
                  href={buildWhatsAppUrl('Ayubowan Lal! I just read your story on SL Tours and would love to plan a Sri Lanka trip.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1fb857] text-[#0d1412] font-semibold text-base transition-colors shadow-md"
                >
                  <MessageCircle size={18} />
                  Chat Directly With Lal
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Private AC Vehicle & On-Road Comfort Section */}
      <section className="py-24 bg-[#faf8f4] border-b border-[#e7e2d8]">
        <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[4/3]">
                <SafeImage
                  src={guideProfile.vehicleImage}
                  alt="Private AC touring across Sri Lanka’s scenic roads"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1412]/75 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center gap-2.5 text-white">
                  <span className="w-10 h-10 rounded-xl bg-[#0b7a5c] flex items-center justify-center shrink-0">
                    <Car size={20} />
                  </span>
                  <div>
                    <p className="font-serif font-bold text-lg leading-tight">
                      Private AC Vehicles
                    </p>
                    <p className="text-sm text-stone-200">
                      Tailored to couples, families & small groups
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 text-[#c87d14] font-semibold uppercase tracking-widest text-sm mb-2">
                <ShieldCheck size={16} />
                Your Ride Across Sri Lanka
              </span>
              <h2 className="text-3xl lg:text-4xl font-serif font-bold text-[#16201c] mb-4">
                Comfort, Safety & Freedom on Every Mile
              </h2>
              <p className="text-lg text-[#4b5853] leading-relaxed mb-8">
                A great Sri Lanka trip is built on a clean, spacious air-conditioned vehicle and an experienced local driver who knows every mountain bend and scenic stop.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {guideProfile.vehicleHighlights.map((item) => (
                  <div
                    key={item.title}
                    className="bg-white rounded-2xl p-6 border border-[#e7e2d8] shadow-sm"
                  >
                    <h3 className="text-lg font-serif font-bold text-[#16201c] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-base text-[#4b5853] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseUs eyebrow="The SL Tours Difference" title="Why Travel With Us?" variant="about" />

      {/* Real Moments on the Road Memory Wall */}
      <section id="memories" className="py-24 bg-[#faf8f4] scroll-mt-24">
        <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <h4 className="text-[#c87d14] font-semibold mb-2 uppercase tracking-widest text-sm">
                Our Memories
              </h4>
              <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#16201c] mb-3">
                Real Moments on the Road
              </h2>
              <p className="text-lg text-[#4b5853] leading-relaxed">
                Click any photo to view it full-screen—snapshots from private journeys across ancient cities, misty hills, wildlife parks, and golden beaches.
              </p>
            </div>
            <Link
              to="/plan-trip"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0b7a5c] hover:bg-[#086149] text-white font-semibold text-base transition-colors self-start md:self-auto shrink-0"
            >
              Plan Your Own Journey
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {tourMemories.map((memory, index) => (
              <button
                key={memory.id}
                type="button"
                onClick={() => setActiveMemoryIndex(index)}
                className="group text-left bg-white rounded-3xl overflow-hidden border border-[#e7e2d8] shadow-sm hover:shadow-xl hover:border-[#0b7a5c] transition-all cursor-pointer flex flex-col"
              >
                <div className="relative h-72 w-full overflow-hidden">
                  <SafeImage
                    src={memory.image}
                    alt={`${memory.location} — ${memory.caption}`}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1412]/70 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 text-xs font-bold text-[#0b7a5c] shadow-sm">
                    {memory.tourTag}
                  </span>
                  <span className="absolute bottom-4 left-4 right-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white">
                    <MapPin size={15} className="text-[#f7a01a] shrink-0" />
                    {memory.location}
                  </span>
                </div>
                <div className="p-6">
                  <p className="text-base text-[#16201c] leading-relaxed mb-2">
                    {memory.caption}
                  </p>
                  <p className="text-sm font-semibold text-[#c87d14]">
                    {memory.groupLabel}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Memory Photo Lightbox */}
      {activeMemory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Tour memory lightbox"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#0d1412]/90 backdrop-blur-xs"
          onClick={() => setActiveMemoryIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#0d1412] rounded-3xl overflow-hidden shadow-2xl border border-white/15"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close memory lightbox"
              onClick={() => setActiveMemoryIndex(null)}
              className="absolute top-4 right-4 z-10 w-11 h-11 rounded-full bg-white/95 hover:bg-white text-[#16201c] flex items-center justify-center shadow-md cursor-pointer"
            >
              <X size={22} />
            </button>

            <div className="relative h-[60vh] min-h-[340px] w-full bg-black flex items-center justify-center">
              <SafeImage
                src={activeMemory.image}
                alt={activeMemory.caption}
                className="w-full h-full object-contain"
              />
              <button
                type="button"
                aria-label="Previous memory"
                onClick={showPrevMemory}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#16201c] flex items-center justify-center shadow-md cursor-pointer"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                aria-label="Next memory"
                onClick={showNextMemory}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 hover:bg-white text-[#16201c] flex items-center justify-center shadow-md cursor-pointer"
              >
                <ChevronRight size={22} />
              </button>
            </div>

            <div className="p-6 sm:p-8 text-white flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-[#f7a01a] mb-1">
                  {activeMemory.location} · {activeMemory.groupLabel}
                </p>
                <p className="text-lg sm:text-xl text-stone-100 leading-relaxed">
                  {activeMemory.caption}
                </p>
              </div>
              <span className="px-4 py-1.5 rounded-full bg-white/10 text-sm font-semibold text-stone-200">
                {activeMemoryIndex + 1} / {tourMemories.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default AboutUs;
