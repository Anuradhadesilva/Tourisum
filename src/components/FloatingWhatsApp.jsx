import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/config';

const FloatingWhatsApp = () => (
  <a 
    href={buildWhatsAppUrl()} 
    target="_blank" 
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 flex items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 hover:bg-[#1ea853]"
    style={{ width: '60px', height: '60px', animation: 'pulse 2s infinite' }}
    aria-label="Chat on WhatsApp"
  >
    <MessageCircle size={32} />
  </a>
);

export default FloatingWhatsApp;
