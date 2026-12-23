import { SITE_CONFIG, buildWhatsAppUrl } from '../utils/config';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateInquiry = (formData) => {
  const errors = {};

  if (!formData.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  }

  if (!formData.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(formData.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (formData.travelDate) {
    const today = new Date().toISOString().split('T')[0];
    if (formData.travelDate < today) {
      errors.travelDate = 'Expected travel date cannot be in the past.';
    }
  }

  if (!formData.message.trim() || formData.message.trim().length < 10) {
    errors.message = 'Please share a few details about your trip (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const formatInquiryMessage = (formData) => {
  const lines = [
    `Hello ${SITE_CONFIG.brandName},`,
    '',
    'New Trip Inquiry:',
    `Name: ${formData.fullName.trim()}`,
    `Email: ${formData.email.trim()}`,
  ];

  if (formData.phone.trim()) {
    lines.push(`Phone: ${formData.phone.trim()}`);
  }
  if (formData.tourInterest) {
    lines.push(`Tour Interest: ${formData.tourInterest}`);
  }
  if (formData.travelDate) {
    lines.push(`Expected Travel Date: ${formData.travelDate}`);
  }
  if (formData.travelers) {
    lines.push(`Travelers: ${formData.travelers}`);
  }

  lines.push('', 'Message:', formData.message.trim());
  return lines.join('\n');
};

const buildMailtoUrl = (formData, summary) => {
  const subject = encodeURIComponent(
    `Trip Inquiry: ${formData.tourInterest} — ${formData.fullName.trim()}`
  );
  const body = encodeURIComponent(summary);
  return `mailto:${SITE_CONFIG.bookingsEmail}?subject=${subject}&body=${body}`;
};

export const submitInquiry = async (formData) => {
  const summary = formatInquiryMessage(formData);
  const whatsappUrl = buildWhatsAppUrl(summary);
  const mailtoUrl = buildMailtoUrl(formData, summary);
  const endpoint = import.meta.env.VITE_INQUIRY_ENDPOINT;

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        travelDate: formData.travelDate,
        tourInterest: formData.tourInterest,
        travelers: formData.travelers,
        message: formData.message.trim(),
      }),
    });

    if (!response.ok) {
      throw new Error(`Unable to send inquiry right now (HTTP ${response.status}).`);
    }

    return {
      channel: 'endpoint',
      whatsappUrl,
      mailtoUrl,
      summary,
    };
  }

  return {
    channel: 'whatsapp',
    whatsappUrl,
    mailtoUrl,
    summary,
  };
};
