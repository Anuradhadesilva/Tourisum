import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import TourDetails from './pages/TourDetails';
import { FloatingWhatsApp } from './components';

function App() {
  return (
    <div className="w-full min-h-screen bg-[#0a0a0c]">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tour/:id" element={<TourDetails />} />
      </Routes>
      <FloatingWhatsApp />
      <footer className="bg-black py-8 border-t border-white/10 text-center relative z-10">
        <p className="text-gray-500">© 2026 Premium Sri Lanka Tours. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
