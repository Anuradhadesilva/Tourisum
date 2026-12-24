import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Phone, Mail, Clock, Send, MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../utils/config';
import { tourData, guideProfile } from '../utils/data';
import { DESTINATION_IMAGES } from '../utils/data/destinationImages';
import { SafeImage } from '../components';
import { validateInquiry, submitInquiry } from '../services/inquiryService';
import usePageMeta from '../hooks/usePageMeta';

const CUSTOM_TOUR_OPTION = 'Custom / Tailor-Made Itinerary';

const buildInitialForm = (tourParam) => {
  const matchedTour = tourData.find((tour) => tour.title === tourParam);
  return {
    fullName: '',
    email: '',
    phone: '',
    travelDate: '',
    tourInterest: matchedTour ? matchedTour.title : CUSTOM_TOUR_OPTION,
    travelers: '2',
    message: '',
  };
};

const ContactUs = () => {
  usePageMeta({
    title: 'Contact & Custom Trip Inquiry',
    description: 'Plan your custom Sri Lanka itinerary with SL Tours. Message us on WhatsApp or send a trip inquiry for a fast quote.',
  });

  const [searchParams] = useSearchParams();
  const tourParam = searchParams.get('tour');

  const [formData, setFormData] = useState(() => buildInitialForm(tourParam));
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submission, setSubmission] = useState(null);

  const today = new Date().toISOString().split('T')[0];

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitError) {
      setSubmitError('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validation = validateInquiry(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitError('');
    setIsSubmitting(true);

    try {
      const result = await submitInquiry(formData);
      setSubmission(result);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData(buildInitialForm(null));
    setErrors({});
    setSubmitError('');
    setSubmission(null);
  };

  return (
    <div className="bg-white min-h-screen pb-12 font-sans">
      
      {/* Header Section */}
      <div className="relative h-[50vh] min-h-[450px] pt-24 flex items-center justify-center overflow-hidden mb-24">
        <div className="absolute inset-0 z-0">
          <SafeImage
            src={DESTINATION_IMAGES.sigiriya}
            alt="Sigiriya Rock Fortress, Sri Lanka"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0d1412]/60"></div>
        </div>
        <div className="relative z-10 text-center px-6">
          <h4 className="text-[#f7a01a] font-semibold mb-4 uppercase tracking-widest text-sm drop-shadow-md">
            Get In Touch
          </h4>
          <h1 className="text-5xl lg:text-7xl font-serif font-bold text-white mb-6 drop-shadow-xl">
            Contact Us
          </h1>
          <p className="text-xl text-stone-200 max-w-2xl mx-auto drop-shadow-md">
            Have questions about a tour? Ready to start planning? We are here to help 24/7.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 max-w-7xl mb-24">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Contact Information & Cards */}
          <div className="w-full lg:w-1/3 space-y-8">
            <div className="flex items-center gap-4 bg-[#faf8f4] border border-[#e7e2d8] rounded-2xl p-4">
              <SafeImage
                src={guideProfile.photo}
                alt={guideProfile.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-[#0b7a5c] shrink-0"
              />
              <div>
                <p className="font-serif font-bold text-lg text-[#16201c] leading-tight">
                  Direct With {guideProfile.name}
                </p>
                <p className="text-sm text-[#4b5853] mt-0.5">
                  No middlemen or call centers—chat straight with your local guide.
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-serif font-bold text-[#16201c] mb-6">Let's Talk</h2>
              <p className="text-[#4b5853] mb-8 leading-relaxed">
                Whether you want to customize an existing itinerary or build a completely new journey from scratch, our team is ready to assist you.
              </p>
            </div>

            <div className="bg-[#faf8f4] rounded-3xl p-8 border border-[#e7e2d8] flex items-start gap-4 hover:shadow-lg transition-shadow">
              <div className="p-3 bg-[#0b7a5c]/10 text-[#0b7a5c] rounded-full shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-[#16201c] mb-1">Phone / WhatsApp</h4>
                <p className="text-[#4b5853] mb-1">
                  <a href={SITE_CONFIG.phoneHref} className="hover:text-[#0b7a5c] transition-colors">
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </p>
                <p className="text-[#4b5853] mb-2">{SITE_CONFIG.whatsappDisplay}</p>
                <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="text-[#0b7a5c] font-semibold text-sm hover:underline flex items-center gap-1">
                  Chat Now <MessageCircle size={14} />
                </a>
              </div>
            </div>

            <div className="bg-[#faf8f4] rounded-3xl p-8 border border-[#e7e2d8] flex items-start gap-4 hover:shadow-lg transition-shadow">
              <div className="p-3 bg-[#0b7a5c]/10 text-[#0b7a5c] rounded-full shrink-0">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-[#16201c] mb-1">Email Address</h4>
                <p className="text-[#4b5853] mb-2">
                  <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-[#0b7a5c] transition-colors">
                    {SITE_CONFIG.email}
                  </a>
                </p>
                <p className="text-[#4b5853]">
                  <a href={`mailto:${SITE_CONFIG.bookingsEmail}`} className="hover:text-[#0b7a5c] transition-colors">
                    {SITE_CONFIG.bookingsEmail}
                  </a>
                </p>
              </div>
            </div>

            <div className="bg-[#faf8f4] rounded-3xl p-8 border border-[#e7e2d8] flex items-start gap-4 hover:shadow-lg transition-shadow">
              <div className="p-3 bg-[#0b7a5c]/10 text-[#0b7a5c] rounded-full shrink-0">
                <Clock size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-[#16201c] mb-1">Operating Hours</h4>
                <p className="text-[#4b5853] mb-1">Monday - Sunday</p>
                <p className="text-[#4b5853] font-medium">24/7 Support Available</p>
              </div>
            </div>
          </div>

          {/* Contact & Custom Trip Inquiry Form */}
          <div className="w-full lg:w-2/3">
            <div className="bg-white rounded-[32px] shadow-xl p-10 lg:p-16 border border-[#e7e2d8]">
              {submission ? (
                <div className="text-center py-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#0b7a5c]/10 text-[#0b7a5c] mb-6">
                    <CheckCircle2 size={36} />
                  </div>
                  <h2 className="text-3xl font-serif font-bold text-[#16201c] mb-3">
                    {submission.channel === 'endpoint' ? 'Inquiry Sent!' : 'Your Inquiry Is Ready'}
                  </h2>
                  <p className="text-[#4b5853] max-w-xl mx-auto mb-8 leading-relaxed">
                    {submission.channel === 'endpoint'
                      ? 'Thank you for reaching out! Our team has received your trip details and will reply within 24 hours. You can also message us directly on WhatsApp for a faster response.'
                      : 'Send your prepared trip details directly to Lal via WhatsApp or Email for a fast, personalized quote.'}
                  </p>

                  <pre className="text-left bg-[#faf8f4] border border-[#e7e2d8] rounded-2xl p-6 text-sm text-[#16201c] whitespace-pre-wrap font-sans mb-8">
                    {submission.summary}
                  </pre>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <a
                      href={submission.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#25D366] hover:bg-[#1ea853] text-white rounded-full font-bold transition-colors shadow-lg"
                    >
                      <MessageCircle size={20} /> Send via WhatsApp
                    </a>
                    <a
                      href={submission.mailtoUrl}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#0b7a5c] hover:bg-[#086149] text-white rounded-full font-bold transition-colors"
                    >
                      <Mail size={20} /> Send via Email
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="mt-8 text-sm font-semibold text-[#64706b] hover:text-[#16201c] underline cursor-pointer"
                  >
                    Start another inquiry
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-3xl font-serif font-bold text-[#16201c] mb-2">Plan Your Custom Trip</h2>
                  <p className="text-[#64706b] mb-10">Fill out the form below and we'll get back to you within 24 hours.</p>

                  {submitError && (
                    <div role="alert" className="mb-6 flex items-start gap-3 rounded-2xl bg-red-50 border border-red-200 p-4 text-red-700 text-sm">
                      <AlertCircle size={20} className="shrink-0 mt-0.5" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="fullName" className="text-sm font-semibold text-gray-700 ml-1">Full Name *</label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          value={formData.fullName}
                          onChange={handleFieldChange}
                          placeholder="John Doe"
                          aria-invalid={Boolean(errors.fullName)}
                          className="w-full px-5 py-4 rounded-xl bg-[#faf8f4] border border-[#e7e2d8] focus:outline-none focus:ring-2 focus:ring-[#0b7a5c] transition-all"
                          required
                        />
                        {errors.fullName && <p className="text-sm text-red-600 ml-1">{errors.fullName}</p>}
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-semibold text-gray-700 ml-1">Email Address *</label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleFieldChange}
                          placeholder="john@example.com"
                          aria-invalid={Boolean(errors.email)}
                          className="w-full px-5 py-4 rounded-xl bg-[#faf8f4] border border-[#e7e2d8] focus:outline-none focus:ring-2 focus:ring-[#0b7a5c] transition-all"
                          required
                        />
                        {errors.email && <p className="text-sm text-red-600 ml-1">{errors.email}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="phone" className="text-sm font-semibold text-gray-700 ml-1">Phone / WhatsApp</label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleFieldChange}
                          placeholder="+1 234 567 8900"
                          className="w-full px-5 py-4 rounded-xl bg-[#faf8f4] border border-[#e7e2d8] focus:outline-none focus:ring-2 focus:ring-[#0b7a5c] transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="travelDate" className="text-sm font-semibold text-gray-700 ml-1">Expected Travel Date</label>
                        <input
                          id="travelDate"
                          name="travelDate"
                          type="date"
                          min={today}
                          value={formData.travelDate}
                          onChange={handleFieldChange}
                          aria-invalid={Boolean(errors.travelDate)}
                          className="w-full px-5 py-4 rounded-xl bg-[#faf8f4] border border-[#e7e2d8] focus:outline-none focus:ring-2 focus:ring-[#0b7a5c] transition-all text-[#4b5853]"
                        />
                        {errors.travelDate && <p className="text-sm text-red-600 ml-1">{errors.travelDate}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="tourInterest" className="text-sm font-semibold text-gray-700 ml-1">Tour Package</label>
                        <select
                          id="tourInterest"
                          name="tourInterest"
                          value={formData.tourInterest}
                          onChange={handleFieldChange}
                          className="w-full px-5 py-4 rounded-xl bg-[#faf8f4] border border-[#e7e2d8] focus:outline-none focus:ring-2 focus:ring-[#0b7a5c] transition-all text-[#16201c]"
                        >
                          <option value={CUSTOM_TOUR_OPTION}>{CUSTOM_TOUR_OPTION}</option>
                          {tourData.map((tour) => (
                            <option key={tour.id} value={tour.title}>
                              {tour.title} ({tour.duration})
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="travelers" className="text-sm font-semibold text-gray-700 ml-1">Number of Travelers</label>
                        <select
                          id="travelers"
                          name="travelers"
                          value={formData.travelers}
                          onChange={handleFieldChange}
                          className="w-full px-5 py-4 rounded-xl bg-[#faf8f4] border border-[#e7e2d8] focus:outline-none focus:ring-2 focus:ring-[#0b7a5c] transition-all text-[#16201c]"
                        >
                          <option value="1">1 Traveler (Solo)</option>
                          <option value="2">2 Travelers (Couple)</option>
                          <option value="3-4">3–4 Travelers (Small Group)</option>
                          <option value="5-8">5–8 Travelers (Family / Friends)</option>
                          <option value="9+">9+ Travelers (Large Group)</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-sm font-semibold text-gray-700 ml-1">Your Message *</label>
                      <textarea
                        id="message"
                        name="message"
                        rows="5"
                        value={formData.message}
                        onChange={handleFieldChange}
                        placeholder="Tell us about your dream trip to Sri Lanka (destinations, pace, hotel preferences)..."
                        aria-invalid={Boolean(errors.message)}
                        className="w-full px-5 py-4 rounded-xl bg-[#faf8f4] border border-[#e7e2d8] focus:outline-none focus:ring-2 focus:ring-[#0b7a5c] transition-all resize-none"
                        required
                      ></textarea>
                      {errors.message && <p className="text-sm text-red-600 ml-1">{errors.message}</p>}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 py-4 bg-[#0b7a5c] hover:bg-[#086149] disabled:opacity-60 text-white rounded-full transition-colors font-bold text-lg mt-4 cursor-pointer shadow-lg"
                    >
                      {isSubmitting ? 'Preparing Inquiry...' : 'Prepare & Send Inquiry'} <Send size={18} />
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default ContactUs;
