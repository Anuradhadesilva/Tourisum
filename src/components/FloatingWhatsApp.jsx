import React from 'react';
import { MessageCircle } from 'lucide-react';

const FloatingWhatsApp = () => (
  <a 
    href="https://wa.me/1234567890" 
    target="_blank" 
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 flex items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 hover:bg-[#128C7E]"
    style={{ width: '60px', height: '60px', animation: 'pulse 2s infinite' }}
    aria-label="Chat on WhatsApp"
  >
    <MessageCircle size={32} />
  </a>
);

export default FloatingWhatsApp;
