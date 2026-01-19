
import React, { useState, useEffect } from 'react';
// Fix: Moved AnimatePresence to top-level imports from misplaced position at bottom
import { motion, AnimatePresence } from 'framer-motion';
import { PawPrint, Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'py-4' : 'py-8'}`}>
      <div className="container mx-auto px-6">
        <motion.div 
          className={`glass rounded-full px-8 py-3 flex items-center justify-between shadow-sm border border-white/40 ${isScrolled ? 'bg-white/70' : 'bg-white/30'}`}
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ type: 'spring', stiffness: 100 }}
        >
          {/* Logo */}
          <a href="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-medical-sage rounded-full flex items-center justify-center text-white transition-transform group-hover:rotate-12">
              <PawPrint size={20} fill="currentColor" />
            </div>
            <div className="flex flex-col">
              <span className="font-rounded font-bold text-xl tracking-tight text-medical-dark">VetAtHome</span>
              <span className="text-[10px] uppercase tracking-widest text-medical-sage font-bold -mt-1">Certified Care</span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-10 text-sm font-medium text-medical-dark/70">
            <a href="#services" className="hover:text-medical-sage transition-colors">Services</a>
            <a href="#why" className="hover:text-medical-sage transition-colors">Why Home Visit?</a>
            <a href="#location" className="hover:text-medical-sage transition-colors">Location</a>
            <a href="#reviews" className="hover:text-medical-sage transition-colors">Testimonials</a>
            <a href="#book" className="bg-medical-sage text-white px-6 py-2.5 rounded-full hover:shadow-lg hover:shadow-medical-sage/20 transition-all active:scale-95">Book Now</a>
          </div>

          {/* Mobile Menu Trigger */}
          <button 
            className="md:hidden text-medical-dark"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </motion.div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            className="fixed inset-0 bg-white/95 z-40 flex flex-col items-center justify-center space-y-8 text-2xl font-rounded font-semibold text-medical-dark"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
          >
            <button onClick={() => setIsMobileMenuOpen(false)} className="absolute top-10 right-10">
              <X size={32} />
            </button>
            <a href="#services" onClick={() => setIsMobileMenuOpen(false)}>Services</a>
            <a href="#why" onClick={() => setIsMobileMenuOpen(false)}>Why Home Visit?</a>
            <a href="#location" onClick={() => setIsMobileMenuOpen(false)}>Location</a>
            <a href="#reviews" onClick={() => setIsMobileMenuOpen(false)}>Testimonials</a>
            <a href="#book" onClick={() => setIsMobileMenuOpen(false)} className="bg-medical-sage text-white px-10 py-4 rounded-full">Book Now</a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
