import React, { useEffect, useMemo } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import {
  HeroSection,
  TourPackageCard,
  VlogHighlights,
  SafeImage,
  WhyChooseUs,
  RouteBlueprintTabs,
  SeasonWeatherGuide,
  ExperienceGrid,
  TravelGuidePreview,
} from '../components';
import { tourData, guideProfile, tourMemories } from '../utils/data';
import { DESTINATION_IMAGES } from '../utils/data/destinationImages';
import { SITE_CONFIG, buildWhatsAppUrl } from '../utils/config';
import usePageMeta from '../hooks/usePageMeta';
import { ArrowRight, MapPin, Star } from 'lucide-react';

const Home = () => {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  const filter = categoryParam || 'all';

  const agencyJsonLd = useMemo(
    () => ({
      '@context': 'https://schema.org',
      '@type': 'TravelAgency',
      name: SITE_CONFIG.brandName,
      telephone: SITE_CONFIG.phoneDisplay,
      email: SITE_CONFIG.email,
      address: SITE_CONFIG.address,
    }),
    []
  );

  usePageMeta({
    title: 'Tailor-Made Sri Lanka Tours & Travel',
    jsonLd: agencyJsonLd,
  });

  useEffect(() => {
    if (categoryParam || location.hash === '#tours') {
      const toursSection = document.getElementById('tours');
      if (toursSection) {
        toursSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [categoryParam, location.hash]);

  const selectCategory = (categoryId) => {
    if (categoryId === 'all') {
      setSearchParams({});
      return;
    }
    setSearchParams({ category: categoryId });
  };

  const filteredTours = filter === 'all'
    ? tourData
    : tourData.filter(tour => tour.category === filter);

  const reviews = [
    {
      name: "Sarah Jenkins",
      country: "United Kingdom",
      text: "Lal was an absolutely incredible guide! He knew all the hidden spots in Ella and made sure we felt safe and comfortable the entire trip. Highly recommend!",
      rating: 5,
      image: "https://ui-avatars.com/api/?name=Sarah+Jenkins&background=0b7a5c&color=fff&size=100"
    },
    {
      name: "Markus Müller",
      country: "Germany",
      text: "We booked the 7-day tour and it exceeded all expectations. From the safaris in Yala to the historic temples in Polonnaruwa, everything was perfectly organized.",
      rating: 5,
      image: "https://ui-avatars.com/api/?name=Markus+Muller&background=c87d14&color=fff&size=100"
    },
    {
      name: "Emma & David",
      country: "Australia",
      text: "Our honeymoon in Sri Lanka was magical thanks to SL Tours. Lal's van was super comfortable, and his local knowledge is truly unmatched. 10/10 experience.",
      rating: 5,
      image: "https://ui-avatars.com/api/?name=Emma+David&background=0d1412&color=fff&size=100"
    }
  ];

  return (
    <>
      <HeroSection />

      <RouteBlueprintTabs />

      <SeasonWeatherGuide />

      <ExperienceGrid />

      <TravelGuidePreview />

      {/* About SL Tours Section */}
      <section id="about" className="py-24 bg-white text-[#16201c]">
        <div className="container mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
            <div className="relative">
              <SafeImage src={guideProfile.photo} alt={`${guideProfile.name} — ${guideProfile.role}`} className="rounded-2xl shadow-2xl z-10 relative object-cover h-[500px] w-full" />
              <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-[#0b7a5c] rounded-2xl z-0"></div>
            </div>
          </div>
          <div className="md:w-1/2">
            <h4 className="text-[#c87d14] font-semibold tracking-widest uppercase mb-2 text-sm">About Me</h4>
            <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6 text-[#16201c] leading-tight">Welcome to SL Tours Sri Lanka</h2>
            <p className="text-lg text-[#4b5853] leading-relaxed mb-6 font-normal">
              Ayubowan! I am Lal, your personal guide to the paradise island of Sri Lanka. With over a decade of experience, I specialize in crafting tailor-made journeys that go beyond the standard tourist trails.
            </p>
            <p className="text-lg text-[#4b5853] leading-relaxed mb-8 font-normal">
              Whether you are looking for thrilling wildlife safaris, serene hill country train rides, or relaxing pristine beaches, my goal is to show you the true heart and soul of my country with safety, comfort, and a warm smile.
            </p>
            <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-8 py-4 bg-[#0b7a5c] text-white hover:bg-[#086149] rounded-full transition-colors font-semibold shadow-lg hover:shadow-xl text-lg mt-4">
              Chat with Lal on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Most Beautiful Places */}
      <section id="destinations" className="py-24 bg-[#faf8f4]">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h4 className="text-[#c87d14] font-semibold tracking-widest uppercase mb-2 text-sm">Destinations</h4>
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#16201c]">Most Beautiful Places in Sri Lanka</h2>
            <p className="mt-4 text-[#4b5853] max-w-2xl mx-auto text-lg">Discover the stunning locations that make our island truly magical.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-auto md:h-[500px]">
            <Link to="/destination/sigiriya" className="md:col-span-2 relative rounded-2xl overflow-hidden group cursor-pointer h-64 md:h-full block">
              <SafeImage src={DESTINATION_IMAGES.sigiriya} alt="Sigiriya" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <h3 className="text-white text-2xl font-bold font-serif">Sigiriya Rock Fortress</h3>
                <p className="text-gray-200">The 8th Wonder of the World</p>
              </div>
            </Link>
            <div className="flex flex-col gap-6 h-full">
              <Link to="/destination/ella" className="relative rounded-2xl overflow-hidden group cursor-pointer h-64 md:h-1/2 block">
                <SafeImage src={DESTINATION_IMAGES.ella} alt="Ella" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-white text-xl font-bold font-serif">Ella & Nine Arches</h3>
                  <p className="text-gray-200 text-sm">Misty Mountains</p>
                </div>
              </Link>
              <Link to="/destination/mirissa" className="relative rounded-2xl overflow-hidden group cursor-pointer h-64 md:h-1/2 block">
                <SafeImage src={DESTINATION_IMAGES.mirissa} alt="Mirissa" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-white text-xl font-bold font-serif">Mirissa Beach</h3>
                  <p className="text-gray-200 text-sm">Whales & Surf</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <WhyChooseUs eyebrow="Founded in 2013" title="Why Choose Us?" variant="home" />

      {/* Tours Section */}
      <section id="tours" className="py-24 bg-[#faf8f4]">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="mb-14 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h4 className="text-[#c87d14] font-semibold uppercase tracking-widest text-sm mb-2">Top Packages</h4>
              <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#16201c]">Featured Tour Packages</h2>
            </div>

            <div className="flex flex-wrap justify-center md:justify-end gap-2">
              {[
                { id: 'all', label: 'All Tours' },
                { id: '1-day', label: '1 Day' },
                { id: '3-day', label: '3 Days' },
                { id: '5-day', label: '5 Days' },
                { id: '7-day', label: '7 Days' },
                { id: '10-day', label: '10 Days' },
              ].map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => selectCategory(tab.id)}
                  className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer ${filter === tab.id ? 'bg-[#0b7a5c] text-white shadow-md' : 'bg-white border border-[#e7e2d8] text-[#4b5853] hover:border-[#0b7a5c] hover:text-[#0b7a5c]'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredTours.map(tour => (
              <TourPackageCard key={tour.id} tour={tour} />
            ))}
          </div>

          <div className="text-center mt-14 flex justify-center">
            <button
              type="button"
              onClick={() => selectCategory('all')}
              className="px-10 py-3.5 bg-[#0b7a5c] hover:bg-[#086149] text-white rounded-full transition-colors font-semibold cursor-pointer shadow-md"
            >
              View All
            </button>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="py-24 bg-white border-y border-[#e7e2d8]">
        <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
          <div className="text-center mb-16">
            <h4 className="text-[#c87d14] font-semibold tracking-widest uppercase mb-2 text-sm">Testimonials</h4>
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#16201c]">What Our Travelers Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, idx) => (
              <div key={idx} className="bg-[#faf8f4] rounded-3xl p-8 shadow-sm border border-[#e7e2d8] flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <div>
                  <div className="flex text-[#c87d14] mb-6">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={20} fill="currentColor" stroke="none" />
                    ))}
                  </div>
                  <p className="text-[#4b5853] text-lg leading-relaxed italic mb-8">
                    "{review.text}"
                  </p>
                </div>
                
                <div className="flex items-center gap-4">
                  <img src={review.image} alt={review.name} className="w-14 h-14 rounded-full object-cover shadow-sm border-2 border-white" />
                  <div>
                    <h4 className="font-bold text-[#16201c]">{review.name}</h4>
                    <p className="text-sm text-[#64706b]">{review.country}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Real Tour Memories Preview Strip */}
          <div className="mt-16 pt-14 border-t border-[#e7e2d8]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-[#c87d14] mb-1">
                  Real Guests, Real Journeys
                </p>
                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#16201c]">
                  Moments on the Road With Lal
                </h3>
              </div>
              <Link
                to="/about#memories"
                className="inline-flex items-center gap-2 text-base font-semibold text-[#0b7a5c] hover:text-[#086149] transition-colors"
              >
                View All Tour Memories
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {tourMemories.slice(0, 4).map((memory) => (
                <Link
                  key={memory.id}
                  to="/about#memories"
                  className="group relative rounded-2xl overflow-hidden aspect-[4/3] shadow-sm hover:shadow-lg transition-all block"
                >
                  <SafeImage
                    src={memory.image}
                    alt={`${memory.location} — ${memory.caption}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1412]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 text-white">
                    <p className="inline-flex items-center gap-1 text-xs font-semibold text-[#f7a01a]">
                      <MapPin size={12} />
                      {memory.location}
                    </p>
                    <p className="text-xs sm:text-sm text-stone-100 line-clamp-1 mt-0.5">
                      Guests from {memory.guestFrom}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <VlogHighlights />
    </>
  );
};

export default Home;
