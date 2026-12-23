import { describe, it, expect, vi, afterEach } from 'vitest';
import { validateInquiry, formatInquiryMessage, submitInquiry } from './inquiryService';

const baseInquiry = {
  fullName: 'Nimal Perera',
  email: 'nimal@example.com',
  phone: '+94 77 000 1111',
  travelDate: '2027-06-15',
  tourInterest: 'Hill Country Heritage',
  travelers: '2',
  message: 'We would love to include the Kandy to Ella scenic train ride.',
};

describe('inquiryService', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it('validates a complete inquiry as valid', () => {
    const result = validateInquiry(baseInquiry);
    expect(result.isValid).toBe(true);
    expect(result.errors).toEqual({});
  });

  it('flags missing required fields, bad email, and past travel dates', () => {
    const result = validateInquiry({
      ...baseInquiry,
      fullName: '   ',
      email: 'not-an-email',
      travelDate: '2020-01-01',
      message: 'short',
    });

    expect(result.isValid).toBe(false);
    expect(result.errors.fullName).toBeDefined();
    expect(result.errors.email).toBeDefined();
    expect(result.errors.travelDate).toBeDefined();
    expect(result.errors.message).toBeDefined();
  });

  it('formats a readable inquiry message with trip details', () => {
    const summary = formatInquiryMessage(baseInquiry);
    expect(summary).toContain('Nimal Perera');
    expect(summary).toContain('Hill Country Heritage');
    expect(summary).toContain('2027-06-15');
    expect(summary).toContain('Kandy to Ella');
  });

  it('returns WhatsApp and mailto links when no endpoint env is configured', async () => {
    vi.stubEnv('VITE_INQUIRY_ENDPOINT', '');
    const result = await submitInquiry(baseInquiry);

    expect(result.channel).toBe('whatsapp');
    expect(result.whatsappUrl).toMatch(/^https:\/\/wa\.me\/94721058986\?text=/);
    expect(result.mailtoUrl).toMatch(/^mailto:bookings@visitsrilanka\.com\?/);
  });

  it('POSTs JSON when VITE_INQUIRY_ENDPOINT is configured and throws on HTTP error', async () => {
    vi.stubEnv('VITE_INQUIRY_ENDPOINT', 'https://api.example.com/inquiries');
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue({ ok: true, status: 200 });

    const success = await submitInquiry(baseInquiry);
    expect(success.channel).toBe('endpoint');
    expect(fetchSpy).toHaveBeenCalledTimes(1);

    fetchSpy.mockResolvedValueOnce({ ok: false, status: 500 });
    await expect(submitInquiry(baseInquiry)).rejects.toThrow('HTTP 500');
  });
});
