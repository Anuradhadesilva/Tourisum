import React from 'react';
import { Phone, Mail, Clock, Send, MessageCircle } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../utils/config';

const ContactUs = () => {
  return (
    <div className="bg-white min-h-screen pb-12 font-sans">
      
      {/* Header Section */}
      <div className="relative h-[50vh] min-h-[450px] pt-24 flex items-center justify-center overflow-hidden mb-24">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Sigiriya_%28141688197%29.jpeg/1920px-Sigiriya_%28141688197%29.jpeg" 
            alt="Contact Us Background" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        <div className="relative z-10 text-center px-6">
          <h4 className="text-[#f7a01a] font-medium mb-4 uppercase tracking-widest text-sm drop-shadow-md">
            Get In Touch
          </h4>
          <h1 className="text-5xl lg:text-7xl font-serif font-bold text-white mb-6 drop-shadow-xl">
            Contact Us
          </h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto drop-shadow-md">
            Have questions about a tour? Ready to start planning? We are here to help 24/7.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 max-w-7xl mb-24">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Contact Information & Cards */}
          <div className="w-full lg:w-1/3 space-y-8">
            <div>
              <h2 className="text-3xl font-serif font-bold text-[#111] mb-6">Let's Talk</h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Whether you want to customize an existing itinerary or build a completely new journey from scratch, our team is ready to assist you.
              </p>
            </div>

            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 flex items-start gap-4 hover:shadow-lg transition-shadow">
              <div className="p-3 bg-[#0b8c6a]/10 text-[#0b8c6a] rounded-full shrink-0">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-1">Phone / WhatsApp</h4>
                <p className="text-gray-600 mb-1">
                  <a href={SITE_CONFIG.phoneHref} className="hover:text-[#0b8c6a] transition-colors">
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </p>
                <p className="text-gray-600 mb-2">{SITE_CONFIG.whatsappDisplay}</p>
                <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="text-[#0b8c6a] font-semibold text-sm hover:underline flex items-center gap-1">
                  Chat Now <MessageCircle size={14} />
                </a>
              </div>
            </div>

            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 flex items-start gap-4 hover:shadow-lg transition-shadow">
              <div className="p-3 bg-[#f7a01a]/10 text-[#f7a01a] rounded-full shrink-0">
                <Mail size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-1">Email Address</h4>
                <p className="text-gray-600 mb-2">
                  <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-[#0b8c6a] transition-colors">
                    {SITE_CONFIG.email}
                  </a>
                </p>
                <p className="text-gray-600">
                  <a href={`mailto:${SITE_CONFIG.bookingsEmail}`} className="hover:text-[#0b8c6a] transition-colors">
                    {SITE_CONFIG.bookingsEmail}
                  </a>
                </p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 flex items-start gap-4 hover:shadow-lg transition-shadow">
              <div className="p-3 bg-[#8b7355]/10 text-[#8b7355] rounded-full shrink-0">
                <Clock size={24} />
              </div>
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-1">Operating Hours</h4>
                <p className="text-gray-600 mb-1">Monday - Sunday</p>
                <p className="text-gray-600 font-medium">24/7 Support Available</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="w-full lg:w-2/3">
            <div className="bg-white rounded-[40px] shadow-2xl p-10 lg:p-16 border border-gray-50">
              <h2 className="text-3xl font-serif font-bold text-[#111] mb-2">Send Us A Message</h2>
              <p className="text-gray-500 mb-10">Fill out the form below and we'll get back to you within 24 hours.</p>

              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700 ml-1">Full Name *</label>
                    <input type="text" placeholder="John Doe" className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0b8c6a] transition-all" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700 ml-1">Email Address *</label>
                    <input type="email" placeholder="john@example.com" className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0b8c6a] transition-all" required />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700 ml-1">Phone Number</label>
                    <input type="tel" placeholder="+1 234 567 8900" className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0b8c6a] transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-gray-700 ml-1">Expected Travel Date</label>
                    <input type="date" className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0b8c6a] transition-all text-gray-600" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700 ml-1">Your Message *</label>
                  <textarea rows="5" placeholder="Tell us about your dream trip to Sri Lanka..." className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#0b8c6a] transition-all resize-none" required></textarea>
                </div>

                <button type="submit" className="w-full flex items-center justify-center gap-2 py-4 bg-[#111] hover:bg-[#222] text-white rounded-xl transition-colors font-bold text-lg mt-4">
                  Send Message <Send size={18} />
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

export default ContactUs;
