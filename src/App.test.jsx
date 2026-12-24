import React from 'react';
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

const renderAtRoute = (initialEntry = '/') =>
  render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <App />
    </MemoryRouter>
  );

describe('App routing and core user flows', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders Home with all 5 tour packages, filters by category, and switches weather months', async () => {
    const user = userEvent.setup();
    renderAtRoute('/');

    const toursSection = document.getElementById('tours');
    expect(within(toursSection).getByText('Colombo City & Culture')).toBeInTheDocument();
    expect(within(toursSection).getByText('Southern Beach Escape')).toBeInTheDocument();
    expect(within(toursSection).getByText('Hill Country Heritage')).toBeInTheDocument();
    expect(within(toursSection).getByText('The Ultimate Explorer')).toBeInTheDocument();
    expect(within(toursSection).getByText('Grand Sri Lanka Explorer')).toBeInTheDocument();

    await user.click(within(toursSection).getByRole('button', { name: '10 Days' }));
    expect(within(toursSection).getByText('Grand Sri Lanka Explorer')).toBeInTheDocument();
    expect(within(toursSection).queryByText('Colombo City & Culture')).not.toBeInTheDocument();

    const weatherSection = document.getElementById('best-time');
    await user.click(within(weatherSection).getByRole('button', { name: 'Jul' }));
    expect(within(weatherSection).getByText(/Best Coast: East Coast/i)).toBeInTheDocument();
    expect(within(weatherSection).getByRole('heading', { name: 'Sri Lanka in July' })).toBeInTheDocument();
  });

  it('renders TourDetails for a valid tour ID and sets document title + JSON-LD', () => {
    renderAtRoute('/tour/4');

    expect(screen.getByRole('heading', { name: 'The Ultimate Explorer' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Customize This Tour' })).toHaveAttribute(
      'href',
      '/contact?tour=The%20Ultimate%20Explorer'
    );
    expect(document.title).toContain('The Ultimate Explorer');
    expect(document.getElementById('page-json-ld')).not.toBeNull();
  });

  it('shows not-found view for an invalid tour ID and unmatched routes', () => {
    renderAtRoute('/tour/999');
    expect(screen.getByText('Tour not found!')).toBeInTheDocument();

    cleanup();
    renderAtRoute('/does-not-exist');
    expect(screen.getByRole('heading', { name: 'Page Not Found' })).toBeInTheDocument();
  });

  it('validates and prepares an inquiry on ContactUs with ?tour= preselection', async () => {
    const user = userEvent.setup();
    renderAtRoute('/contact?tour=Hill%20Country%20Heritage');

    expect(screen.getByLabelText('Tour Package')).toHaveValue('Hill Country Heritage');

    await user.click(screen.getByRole('button', { name: /Prepare & Send Inquiry/i }));
    expect(screen.getByText('Please enter your full name.')).toBeInTheDocument();

    await user.type(screen.getByLabelText('Full Name *'), 'Sarah Jenkins');
    await user.type(screen.getByLabelText('Email Address *'), 'sarah@example.com');
    await user.type(
      screen.getByLabelText('Your Message *'),
      'Looking forward to visiting Kandy and Ella for 5 days.'
    );
    await user.click(screen.getByRole('button', { name: /Prepare & Send Inquiry/i }));

    expect(screen.getByRole('heading', { name: 'Your Inquiry Is Ready' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Send via WhatsApp/i })).toHaveAttribute(
      'href',
      expect.stringContaining('https://wa.me/94721058986?text=')
    );
  });

  it('filters destinations by category on /destinations and links to /destination/:slug', async () => {
    const user = userEvent.setup();
    renderAtRoute('/destinations');

    expect(screen.getByRole('heading', { name: 'Discover Sri Lanka' })).toBeInTheDocument();
    expect(screen.getByText('Showing 20 curated destination guides')).toBeInTheDocument();

    await user.type(screen.getByLabelText('Search destinations'), 'Blue Beach');
    expect(screen.getByText('Showing 1 curated destination guides')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Hiriketiya & Blue Beach' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Clear search' }));
    await user.click(screen.getByRole('button', { name: 'Wildlife' }));
    expect(screen.getByText('Showing 5 curated destination guides')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Yala National Park' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Udawalawe National Park' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Wilpattu National Park' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Sigiriya Rock Fortress' })).not.toBeInTheDocument();
  });

  it('renders interactive DestinationGuide sections and lightbox for a valid slug, plus fallback for unknown slug', async () => {
    const user = userEvent.setup();
    renderAtRoute('/destination/sigiriya');

    expect(screen.getByRole('heading', { name: 'Sigiriya Rock Fortress' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /History & Local Legend/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Before You Go Cheat Sheet/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Tours That Visit Sigiriya Rock Fortress/i })).toBeInTheDocument();
    expect(document.title).toContain('Sigiriya Rock Fortress');

    await user.click(screen.getByRole('button', { name: /The Sigiriya Frescoes/i }));
    expect(screen.getByRole('heading', { name: 'The Sigiriya Frescoes' })).toBeInTheDocument();
    expect(screen.getByText(/500 frescoes once wrapped the rock face/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Lion Rock rising 200 meters/i }));
    expect(screen.getByRole('dialog', { name: 'Photo lightbox' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Close photo lightbox' }));
    expect(screen.queryByRole('dialog', { name: 'Photo lightbox' })).not.toBeInTheDocument();

    cleanup();
    renderAtRoute('/destination/unknown-place');
    expect(screen.getByRole('heading', { name: 'Destination Not Found' })).toBeInTheDocument();
  });

  it('opens and closes PlaceDetailDrawer from clickable itinerary stops on TourDetails', async () => {
    const user = userEvent.setup();
    renderAtRoute('/tour/4');

    expect(screen.getByRole('heading', { name: /What's Included/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Explore Sigiriya Rock Fortress/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Open Full Place Guide/i })).toHaveAttribute(
      'href',
      '/destination/sigiriya'
    );

    await user.click(screen.getByRole('button', { name: 'Close drawer' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('builds a custom route on /plan-trip with split-month toggle, route options, East Coast auto-swap, and WhatsApp handoff', async () => {
    const user = userEvent.setup();
    renderAtRoute('/plan-trip?days=5&month=4');

    expect(screen.getByRole('heading', { name: 'Smart Sri Lanka Route Planner' })).toBeInTheDocument();
    expect(screen.getByText(/April: South & West Coast/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Arriving mid\/late April\? Also include May/i }));
    expect(screen.getByText(/Continuing into May/i)).toBeInTheDocument();
    expect(screen.getByText(/monsoon shifts between April and May/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Route B: Wildlife, Moonstones & Golden Coast/i }));
    expect(screen.getByText(/Auto-adapted for Late April – Early May/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Trincomalee/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Culture & Local Life/i }));
    expect(screen.getByText(/Tailored Culture & Local Life Tip/i)).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', {
        name: /Madu River Mangrove & Cinnamon Island Boat/i,
      })
    );

    const whatsAppLink = screen.getByRole('link', {
      name: /Send This Custom Route on WhatsApp/i,
    });
    expect(whatsAppLink).toHaveAttribute('href', expect.stringContaining('5%20Days'));
    expect(whatsAppLink).toHaveAttribute('href', expect.stringContaining('May'));
    expect(whatsAppLink).toHaveAttribute('href', expect.stringContaining('Culture'));
    expect(whatsAppLink).toHaveAttribute('href', expect.stringContaining('Madu%20River'));
  });

  it('renders /travel-guide photo topic cards, filters drive hubs, and opens centered modals for Culture, Coastal Seasons & Food', async () => {
    const user = userEvent.setup();
    renderAtRoute('/travel-guide');

    expect(screen.getByRole('heading', { name: 'Sri Lanka Travel & Food Guide' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Real Sri Lanka Drive-Time Matrix' })).toBeInTheDocument();
    expect(document.title).toContain('Sri Lanka Travel & Food Guide');

    await user.click(screen.getByRole('button', { name: 'Airport' }));
    expect(screen.getByText('BIA Airport / Negombo')).toBeInTheDocument();
    expect(screen.queryByText('Ella (Direct)')).not.toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /Kandy–Ella Train/i }));
    expect(screen.getByRole('heading', { name: /The Kandy – Ella Scenic Train Hack/i })).toBeInTheDocument();
    expect(screen.getByText(/Nanu Oya \(Nuwara Eliya\) → Ella/i)).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /Safari Picker/i }));
    expect(screen.getByRole('link', { name: /Open Yala National Park Guide/i })).toHaveAttribute(
      'href',
      '/destination/yala'
    );

    await user.click(screen.getByRole('tab', { name: /Culture, Coast & Poya/i }));
    await user.click(screen.getByRole('button', { name: /Temple Dress Code & Buddha Photo Etiquette/i }));
    expect(screen.getByRole('dialog', { name: /Temple Dress Code & Buddha Photo Etiquette/i })).toBeInTheDocument();
    expect(screen.getByText('No Shorts, Mini Skirts or Bare Shoulders')).toBeInTheDocument();
    expect(screen.getByText('No Photos in Restricted Sanctums')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Close guide details' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /Food Decoder/i }));
    const foodSection = document.getElementById('food');
    expect(within(foodSection).getByRole('heading', { name: 'Lamprais' })).toBeInTheDocument();

    await user.click(within(foodSection).getByRole('button', { name: /Sri Lankan Rice & Curry/i }));
    expect(screen.getByRole('dialog', { name: 'Sri Lankan Rice & Curry' })).toBeInTheDocument();
    expect(screen.getByText(/Always order Rice & Curry for lunch/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Close dish details' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(within(foodSection).getByRole('button', { name: 'Vegetarian Friendly' }));
    expect(within(foodSection).getByRole('heading', { name: 'Sri Lankan Rice & Curry' })).toBeInTheDocument();
    expect(within(foodSection).queryByRole('heading', { name: 'Lamprais' })).not.toBeInTheDocument();
  });

  it('renders /about with trust stats, vehicle section, and interactive tour memory lightbox', async () => {
    const user = userEvent.setup();
    renderAtRoute('/about');

    expect(screen.getByRole('heading', { name: 'About SL Tours' })).toBeInTheDocument();
    expect(screen.getByText('15+ Years')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Comfort, Safety & Freedom on Every Mile/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Real Moments on the Road' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Sigiriya Rock Fortress/i }));
    expect(screen.getByRole('dialog', { name: 'Tour memory lightbox' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Close memory lightbox' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
