import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  Clock,
  Sun,
  Award,
  MapPin,
  ArrowRight,
  MessageCircle,
  Compass,
} from 'lucide-react';
import SafeImage from './SafeImage';
import { buildWhatsAppUrl } from '../utils/config';

const PlaceDetailDrawer = ({ destination, onClose }) => {
  useEffect(() => {
    if (!destination) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [destination, onClose]);

  if (!destination) {
    return null;
  }

  const inquiryUrl = buildWhatsAppUrl(
    `Hi! I'd like to include ${destination.name} in my Sri Lanka tour itinerary.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="place-drawer-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close place story drawer"
        onClick={onClose}
        className="fixed inset-0 bg-[#0d1412]/65 backdrop-blur-sm transition-opacity cursor-pointer"
      />

      {/* Slide-over Panel */}
      <div className="relative z-10 w-full max-w-xl bg-[#faf8f4] text-[#16201c] h-full overflow-y-auto shadow-2xl border-l border-[#e7e2d8] flex flex-col">
        {/* Hero Image */}
        <div className="relative h-64 flex-shrink-0">
          <SafeImage
            src={destination.image}
            alt={destination.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1412]/90 via-[#0d1412]/35 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="absolute top-5 right-5 w-10 h-10 rounded-full bg-[#0d1412]/70 hover:bg-[#0d1412] text-white flex items-center justify-center border border-white/20 transition-colors cursor-pointer"
          >
            <X size={20} />
          </button>

          <div className="absolute bottom-5 left-6 right-6">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-white/15 text-white backdrop-blur-md">
                <MapPin size={12} className="text-[#f7a01a]" />
                {destination.region}
              </span>
              {destination.quickFacts.unesco && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#f7a01a] text-[#0d1412]">
                  <Award size={12} /> UNESCO Site
                </span>
              )}
            </div>
            <h2
              id="place-drawer-title"
              className="text-3xl font-serif font-bold text-white drop-shadow-md"
            >
              {destination.name}
            </h2>
            <p className="text-stone-200 text-base mt-0.5">{destination.subtitle}</p>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6 flex-1">
          {/* Quick Facts */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-white p-4 rounded-2xl border border-[#e7e2d8]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c87d14] mb-1">
                <Sun size={14} /> Best Time
              </div>
              <p className="text-base font-medium text-[#16201c]">
                {destination.quickFacts.bestTimeOfDay}
              </p>
            </div>
            <div className="bg-white p-4 rounded-2xl border border-[#e7e2d8]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#c87d14] mb-1">
                <Clock size={14} /> Time Needed
              </div>
              <p className="text-base font-medium text-[#16201c]">
                {destination.quickFacts.durationNeeded}
              </p>
            </div>
          </div>

          {/* History & Legend */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-[#c87d14] mb-2">
              History &amp; Local Legend
            </h3>
            <p className="text-[#4b5853] leading-relaxed text-base">
              {destination.history}
            </p>
          </div>

          {/* Local Tip */}
          <div className="bg-white border-l-4 border-[#0b7a5c] rounded-r-2xl p-4 shadow-sm">
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0b7a5c] mb-1">
              <Compass size={15} /> Local Guide Tip
            </div>
            <p className="text-base text-[#4b5853] leading-relaxed">
              {destination.localTip}
            </p>
          </div>

          {/* Gallery Preview */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest text-[#c87d14] mb-3">
              Photo Highlights
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {destination.gallery.map((photo) => (
                <figure
                  key={photo.url}
                  className="bg-white rounded-xl overflow-hidden border border-[#e7e2d8]"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <SafeImage
                      src={photo.url}
                      alt={photo.caption}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="p-3 text-sm text-[#4b5853] leading-snug">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 bg-white border-t border-[#e7e2d8] flex flex-col sm:flex-row gap-3">
          <Link
            to={`/destination/${destination.slug}`}
            onClick={onClose}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#0b7a5c] hover:bg-[#086149] text-white font-semibold text-sm transition-colors"
          >
            Open Full Place Guide <ArrowRight size={16} />
          </Link>
          <a
            href={inquiryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-[#e7e2d8] hover:border-[#25D366] text-[#16201c] hover:text-[#0b7a5c] font-semibold text-sm transition-colors"
          >
            <MessageCircle size={16} className="text-[#25D366]" /> Ask on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};

export default PlaceDetailDrawer;
