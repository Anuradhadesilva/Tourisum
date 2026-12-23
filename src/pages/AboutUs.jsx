import React from 'react';
import { Shield, FileText, Settings, Users, Clock, Award } from 'lucide-react';
import { SafeImage } from '../components';
import usePageMeta from '../hooks/usePageMeta';

const AboutUs = () => {
  usePageMeta({
    title: 'About Us',
    description: 'Meet Lal De Silva and the SLTDA-licensed SL Tours Sri Lanka team crafting personalized private journeys for over 15 years.',
  });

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

  return (
    <div className="bg-white min-h-screen pb-12 font-sans">
      
      {/* Header Section */}
      <div className="relative h-[50vh] min-h-[450px] pt-24 flex items-center justify-center overflow-hidden mb-24">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Tea_plantation_in_Nuwara_Eliya.jpg/1920px-Tea_plantation_in_Nuwara_Eliya.jpg" 
            alt="Sri Lanka Scenery" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="relative z-10 text-center px-6">
          <h4 className="text-[#f7a01a] font-medium mb-4 uppercase tracking-widest text-sm drop-shadow-md">
            Our Story
          </h4>
          <h1 className="text-5xl lg:text-7xl font-serif font-bold text-white mb-6 drop-shadow-xl">
            About SL Tours
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto drop-shadow-md">
            Discover the passion and expertise behind your perfect Sri Lankan getaway.
          </p>
        </div>
      </div>

      {/* Main Biography Section */}
      <section className="container mx-auto px-6 lg:px-12 max-w-6xl mb-24">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="w-full lg:w-1/2">
            <div className="relative">
              <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Tourist_in_Sri_Lanka.jpg/800px-Tourist_in_Sri_Lanka.jpg" alt="Lal - Founder" className="rounded-2xl shadow-2xl z-10 relative object-cover w-full h-[600px]" />
              <div className="absolute -bottom-6 -left-6 w-full h-full border-2 border-[#0b8c6a] rounded-2xl z-0"></div>
            </div>
          </div>
          <div className="w-full lg:w-1/2">
            <h4 className="text-[#f7a01a] font-semibold tracking-wider uppercase mb-2 text-sm">Meet The Founder</h4>
            <h2 className="text-4xl lg:text-5xl font-serif font-bold mb-8 text-[#111] leading-tight">Welcome to SL Tours Sri Lanka</h2>
            <div className="space-y-6 text-lg text-[#555] leading-relaxed">
              <p>
                <strong>Ayubowan!</strong> I am Lal, your personal guide and the founder of SL Tours. For over 15 years, I have had the absolute privilege of showing travelers from all over the world the breathtaking beauty, rich history, and warm hospitality of my home country.
              </p>
              <p>
                What started as a small passion for driving and sharing local stories has grown into a fully licensed and trusted tour agency. But despite our growth, my core philosophy remains the same: <em>every traveler deserves a journey that feels personal, authentic, and completely stress-free.</em>
              </p>
              <p>
                I personally oversee every itinerary we create. Whether you are seeking the adrenaline of a wildlife safari, the serenity of our misty tea country, or the relaxation of our golden beaches, my team of professional English-speaking driver-guides and I are dedicated to making it the trip of a lifetime.
              </p>
              <p>
                Come as a guest, leave as a friend. I look forward to welcoming you to Sri Lanka!
              </p>
            </div>
            
            <div className="mt-10 pt-6 border-t border-gray-200">
              <p className="font-serif italic text-3xl text-[#0b8c6a] mb-2">Lal De Silva</p>
              <p className="text-gray-500 text-sm uppercase tracking-wider">Founder & Lead Guide</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="bg-gray-50 py-24 border-y border-gray-100 mb-24">
        <div className="container mx-auto px-6 lg:px-12 max-w-7xl">
          <div className="text-center mb-16">
            <h4 className="text-[#f7a01a] font-medium mb-4 uppercase tracking-widest text-sm">The SL Tours Difference</h4>
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#111]">Why Travel With Us?</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="bg-white rounded-3xl p-10 flex flex-col items-center text-center shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-50 transform hover:-translate-y-1">
                <div className="mb-6 text-[#0b8c6a] p-4 bg-[#0b8c6a]/10 rounded-full">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-[#111] mb-3 uppercase tracking-wide">{feature.title}</h3>
                <p className="text-gray-600 text-[15px] leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Happy Travelers Gallery */}
      <section className="container mx-auto px-6 lg:px-12 max-w-7xl mb-24">
        <div className="text-center mb-16">
          <h4 className="text-[#f7a01a] font-medium mb-4 uppercase tracking-widest text-sm">Our Memories</h4>
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-[#111]">Happy Travelers</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <SafeImage src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Train_from_Kandy_to_Ella.jpg/800px-Train_from_Kandy_to_Ella.jpg" alt="Happy tourist on train" className="w-full h-64 object-cover rounded-2xl shadow-md hover:scale-105 transition-transform duration-300" />
          <SafeImage src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Tourists_at_Sigiriya.jpg/800px-Tourists_at_Sigiriya.jpg" alt="Happy tourist at Sigiriya" className="w-full h-64 object-cover rounded-2xl shadow-md hover:scale-105 transition-transform duration-300" />
          <SafeImage src="https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Tea_plucking_in_Sri_Lanka.jpg/800px-Tea_plucking_in_Sri_Lanka.jpg" alt="Tea plucking experience" className="w-full h-64 object-cover rounded-2xl shadow-md hover:scale-105 transition-transform duration-300" />
          <SafeImage src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Tourists_in_Galle_Fort.jpg/800px-Tourists_in_Galle_Fort.jpg" alt="Tourists in Galle" className="w-full h-64 object-cover rounded-2xl shadow-md hover:scale-105 transition-transform duration-300" />
        </div>
      </section>

    </div>
  );
};

export default AboutUs;
