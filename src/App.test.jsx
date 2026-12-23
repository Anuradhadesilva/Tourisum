import React from 'react';
import { describe, it, expect, afterEach } from 'vitest';
import { render, screen, cleanup } from '@testing-library/react';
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

  it('renders Home with all 4 tour packages and filters by category', async () => {
    const user = userEvent.setup();
    renderAtRoute('/');

    expect(screen.getByText('Colombo City & Culture')).toBeInTheDocument();
    expect(screen.getByText('Southern Beach Escape')).toBeInTheDocument();
    expect(screen.getByText('Hill Country Heritage')).toBeInTheDocument();
    expect(screen.getByText('The Ultimate Explorer')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '5 Days' }));
    expect(screen.getByText('Hill Country Heritage')).toBeInTheDocument();
    expect(screen.queryByText('Colombo City & Culture')).not.toBeInTheDocument();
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
    expect(screen.getByText('Showing 12 curated destination guides')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Wildlife' }));
    expect(screen.getByText('Showing 2 curated destination guides')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Yala National Park' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Minneriya National Park' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Sigiriya Rock Fortress' })).not.toBeInTheDocument();
  });

  it('renders DestinationGuide for a valid slug and shows fallback for an unknown slug', () => {
    renderAtRoute('/destination/sigiriya');

    expect(screen.getByRole('heading', { name: 'Sigiriya Rock Fortress' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /History & Local Legend/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Tours That Visit Sigiriya Rock Fortress/i })).toBeInTheDocument();
    expect(document.title).toContain('Sigiriya Rock Fortress');

    cleanup();
    renderAtRoute('/destination/unknown-place');
    expect(screen.getByRole('heading', { name: 'Destination Not Found' })).toBeInTheDocument();
  });

  it('opens and closes PlaceDetailDrawer from clickable itinerary stops on TourDetails', async () => {
    const user = userEvent.setup();
    renderAtRoute('/tour/4');

    expect(screen.getByRole('heading', { name: /What's Included/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Sigiriya Rock Fortress Story/i }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Open Full Place Guide/i })).toHaveAttribute(
      'href',
      '/destination/sigiriya'
    );

    await user.click(screen.getByRole('button', { name: 'Close drawer' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
