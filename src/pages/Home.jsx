import React, { useEffect, useMemo } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { HeroSection, TourPackageCard, VlogHighlights, SafeImage } from '../components';
import { tourData } from '../utils/data';
import { SITE_CONFIG, buildWhatsAppUrl } from '../utils/config';
import usePageMeta from '../hooks/usePageMeta';
import { Shield, FileText, Settings, Users, Clock, Award, Star } from 'lucide-react';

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

  const features = [
    {
      icon: <Shield size={40} strokeWidth={1.5} />,
      title: "15+ YEARS OF EXPERIENCE",
      desc: "Delivering memorable journeys with trusted expertise built over a decade in Sri Lankan tourism."
    },
    {
      icon: <FileText size={40} strokeWidth={1.5} />,
      title: "LICENSED & RECOGNISED",
      desc: "Officially licensed by SLTDA (Sri Lanka Tourism Development Authority) for your peace of mind."
    },
    {
      icon: <Settings size={40} strokeWidth={1.5} />,
      title: "CUSTOMIZED TOURS",
      desc: "Tailor-made itineraries crafted to suit your interests, travel style, and budget."
    },
    {
      icon: <Users size={40} strokeWidth={1.5} />,
      title: "ENGLISH-SPEAKING GUIDES",
      desc: "Friendly chauffeurs who make your journey smooth, safe, and easy to follow."
    },
    {
      icon: <Clock size={40} strokeWidth={1.5} />,
      title: "24/7 ASSISTANCE",
      desc: "Round-the-clock support to keep your trip worry-free, wherever you are."
    },
    {
      icon: <Award size={40} strokeWidth={1.5} />,
      title: "PROFESSIONAL YET PERSONAL",
      desc: "A perfect blend of professionalism and personalized service to make you feel at home."
    }
  ];

  const reviews = [
    {
      name: "Sarah Jenkins",
      country: "United Kingdom",
      text: "Lal was an absolutely incredible guide! He knew all the hidden spots in Ella and made sure we felt safe and comfortable the entire trip. Highly recommend!",
      rating: 5,
      image: "https://ui-avatars.com/api/?name=Sarah+Jenkins&background=0b8c6a&color=fff&size=100"
    },
    {
      name: "Markus Müller",
      country: "Germany",
      text: "We booked the 7-day tour and it exceeded all expectations. From the safaris in Yala to the historic temples in Polonnaruwa, everything was perfectly organized.",
      rating: 5,
      image: "https://ui-avatars.com/api/?name=Markus+Muller&background=f7a01a&color=fff&size=100"
    },
    {
      name: "Emma & David",
      country: "Australia",
      text: "Our honeymoon in Sri Lanka was magical thanks to SL Tours. Lal's van was super comfortable, and his local knowledge is truly unmatched. 10/10 experience.",
      rating: 5,
      image: "https://ui-avatars.com/api/?name=Emma+David&background=8b7355&color=fff&size=100"
    }
  ];

  return (
    <>
      <HeroSection />

      {/* About SL Tours Section */}
      <section id="about" className="py-24 bg-white text-gray-900">
        <div className="container mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center gap-16">
          <div className="md:w-1/2">
            <div className="relative">
              <SafeImage src="https://res.cloudinary.com/dyurxo3oj/image/upload/v1789964608/images.jpg" alt="SL Tours Guide" className="rounded-2xl shadow-2xl z-10 relative object-cover h-[500px] w-full" />
              <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-[#0b8c6a] rounded-2xl z-0"></div>
            </div>
          </div>
          <div className="md:w-1/2">
            <h4 className="text-[#f7a01a] font-semibold tracking-wider uppercase mb-2 text-sm">About Me</h4>
            <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-6 text-[#111] leading-tight">Welcome to SL Tours Sri Lanka</h2>
            <p className="text-lg text-[#555] leading-relaxed mb-6 font-medium">
              Ayubowan! I am Lal, your personal guide to the paradise island of Sri Lanka. With over a decade of experience, I specialize in crafting tailor-made journeys that go beyond the standard tourist trails.
            </p>
            <p className="text-lg text-[#555] leading-relaxed mb-8 font-medium">
              Whether you are looking for thrilling wildlife safaris, serene hill country train rides, or relaxing pristine beaches, my goal is to show you the true heart and soul of my country with safety, comfort, and a warm smile.
            </p>
            <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-8 py-4 bg-[#0b8c6a] text-white hover:bg-[#097356] rounded-full transition-colors font-semibold shadow-lg hover:shadow-xl text-lg mt-4">
              Chat with Lal on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Most Beautiful Places */}
      <section id="destinations" className="py-24 bg-gray-50">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <h4 className="text-[#f7a01a] font-semibold tracking-wider uppercase mb-2 text-sm">Destinations</h4>
            <h2 className="text-4xl font-serif font-bold text-gray-900">Most Beautiful Places in Sri Lanka</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg">Discover the stunning locations that make our island truly magical.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-auto md:h-[500px]">
            <Link to="/destinations" className="md:col-span-2 relative rounded-2xl overflow-hidden group cursor-pointer h-64 md:h-full block">
              <SafeImage src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Sigiriya_%28141688197%29.jpeg/1280px-Sigiriya_%28141688197%29.jpeg" alt="Sigiriya" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6">
                <h3 className="text-white text-2xl font-bold font-serif">Sigiriya Rock Fortress</h3>
                <p className="text-gray-200">The 8th Wonder of the World</p>
              </div>
            </Link>
            <div className="flex flex-col gap-6 h-full">
              <Link to="/destinations" className="relative rounded-2xl overflow-hidden group cursor-pointer h-64 md:h-1/2 block">
                <SafeImage src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Nine_Arches_Bridge%2C_Demodara.jpg/800px-Nine_Arches_Bridge%2C_Demodara.jpg" alt="Ella" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-white text-xl font-bold font-serif">Ella & Nine Arches</h3>
                  <p className="text-gray-200 text-sm">Misty Mountains</p>
                </div>
              </Link>
              <Link to="/destinations" className="relative rounded-2xl overflow-hidden group cursor-pointer h-64 md:h-1/2 block">
                <SafeImage src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Mirissa_Beach.jpg/800px-Mirissa_Beach.jpg" alt="Mirissa" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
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

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
          <div className="text-center mb-16">
            <h4 className="text-gray-500 font-medium mb-4">Founded in 2013</h4>
            <h2 className="text-5xl font-serif font-bold text-[#111]">Why Choose Us?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="border border-gray-100 rounded-3xl p-10 flex flex-col items-center text-center hover:shadow-xl transition-all duration-300">
                <div className="mb-6 text-[#111]">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-[#111] mb-3 uppercase tracking-wide">{feature.title}</h3>
                <p className="text-gray-600 text-[15px] leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tours Section */}
      <section id="tours" className="py-24 bg-white">
        <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="mb-14 text-center md:text-left flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h4 className="text-gray-600 font-medium mb-2">Top Destination</h4>
              <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#111]">Featured Tour Packages</h2>
            </div>

            <div className="flex flex-wrap justify-center md:justify-end gap-2">
              {[
                { id: 'all', label: 'All Tours' },
                { id: '1-day', label: '1 Day' },
                { id: '3-day', label: '3 Days' },
                { id: '5-day', label: '5 Days' },
                { id: '7-day', label: '7 Days' },
              ].map(tab => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => selectCategory(tab.id)}
                  className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${filter === tab.id ? 'bg-[#8b7355] text-white shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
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
              className="px-10 py-3.5 bg-[#8b7355] hover:bg-[#7a654b] text-white rounded-full transition-colors font-medium cursor-pointer"
            >
              View All
            </button>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section className="py-24 bg-gray-50 border-y border-gray-100">
        <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
          <div className="text-center mb-16">
            <h4 className="text-[#f7a01a] font-semibold tracking-wider uppercase mb-2 text-sm">Testimonials</h4>
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#111]">What Our Travelers Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reviews.map((review, idx) => (
              <div key={idx} className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 flex flex-col justify-between hover:-translate-y-2 transition-transform duration-300">
                <div>
                  <div className="flex text-[#f7a01a] mb-6">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={20} fill="currentColor" stroke="none" />
                    ))}
                  </div>
                  <p className="text-gray-600 text-lg leading-relaxed italic mb-8">
                    "{review.text}"
                  </p>
                </div>
                
                <div className="flex items-center gap-4">
                  <img src={review.image} alt={review.name} className="w-14 h-14 rounded-full object-cover shadow-sm border-2 border-white" />
                  <div>
                    <h4 className="font-bold text-[#111]">{review.name}</h4>
                    <p className="text-sm text-gray-500">{review.country}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <VlogHighlights />
    </>
  );
};

export default Home;
