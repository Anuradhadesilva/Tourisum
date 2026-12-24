import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import TourDetails from './pages/TourDetails';
import Destinations from './pages/Destinations';
import DestinationGuide from './pages/DestinationGuide';
import PlanTrip from './pages/PlanTrip';
import TravelGuide from './pages/TravelGuide';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import NotFound from './pages/NotFound';
import { FloatingWhatsApp, Header, Footer, ScrollToTop } from './components';

function App() {
  return (
    <div className="w-full min-h-screen bg-[#faf8f4] text-[#16201c]">
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tour/:id" element={<TourDetails />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/destination/:slug" element={<DestinationGuide />} />
        <Route path="/plan-trip" element={<PlanTrip />} />
        <Route path="/travel-guide" element={<TravelGuide />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}

export default App;
