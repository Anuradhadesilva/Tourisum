export const SITE_CONFIG = {
  brandName: 'SL Tours Sri Lanka',
  phoneDisplay: '+94 77 668 6965',
  phoneHref: 'tel:+94776686965',
  whatsappNumber: '94721058986',
  whatsappDisplay: '+94 72 105 8986',
  email: 'info@visitsrilanka.com',
  bookingsEmail: 'bookings@visitsrilanka.com',
  address: 'No. 61/2, Reavtha Road, Balapitiya, Sri Lanka',
};

export const buildWhatsAppUrl = (message = '') => {
  const baseUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}`;
  if (!message) {
    return baseUrl;
  }
  return `${baseUrl}?text=${encodeURIComponent(message)}`;
};
