import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import usePageMeta from '../hooks/usePageMeta';

const NotFound = () => {
  usePageMeta({
    title: 'Page Not Found',
    description: 'The requested page could not be found on SL Tours Sri Lanka.',
  });

  return (
    <section className="min-h-[80vh] flex items-center justify-center bg-[#0d1412] text-white px-6 pt-28 pb-20">
      <div className="max-w-xl text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#0b7a5c]/20 text-[#0b7a5c] mb-6">
          <Compass size={32} />
        </div>
        <p className="text-[#f7a01a] font-semibold tracking-widest uppercase text-sm mb-3">
          Error 404
        </p>
        <h1 className="text-4xl lg:text-6xl font-serif font-bold mb-6">
          Page Not Found
        </h1>
        <p className="text-stone-300 text-lg leading-relaxed mb-10">
          The page you are looking for does not exist or may have been moved. Explore our Sri Lanka tour packages or return home.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#0b7a5c] hover:bg-[#086149] text-white rounded-full font-semibold transition-colors"
          >
            <ArrowLeft size={18} /> Back to Home
          </Link>
          <Link
            to="/destinations"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white rounded-full font-semibold transition-colors border border-white/15"
          >
            Explore Destinations
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
