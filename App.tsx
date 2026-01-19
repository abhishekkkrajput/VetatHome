
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustStats from './components/TrustStats';
import ServicesGrid from './components/ServicesGrid';
import WhySection from './components/WhySection';
import ReviewsCarousel from './components/ReviewsCarousel';
import HowItWorks from './components/HowItWorks';
import EmotionalSection from './components/EmotionalSection';
import BookingForm from './components/BookingForm';
import MapSection from './components/MapSection';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

const App: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-medical-sage selection:text-white">
      {/* Custom Cursor Glow */}
      <motion.div 
        className="custom-cursor hidden md:block"
        animate={{ x: mousePos.x - 10, y: mousePos.y - 10 }}
        transition={{ type: 'spring', damping: 30, stiffness: 200, mass: 0.5 }}
      />

      <Navbar />
      
      <main>
        <Hero />
        <TrustStats />
        <div id="services">
           <ServicesGrid />
        </div>
        <WhySection />
        <HowItWorks />
        <ReviewsCarousel />
        <EmotionalSection />
        <MapSection />
        <div id="book">
           <div className="pt-12">
            <BookingForm />
           </div>
        </div>
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
};

export default App;
