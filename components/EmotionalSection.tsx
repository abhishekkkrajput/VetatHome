
import React from 'react';
import { motion } from 'framer-motion';

const EmotionalSection: React.FC = () => {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src="https://picsum.photos/seed/emotion/1920/1080" className="w-full h-full object-cover grayscale brightness-50" alt="Emotional pet connection" />
        <div className="absolute inset-0 bg-gradient-to-t from-medical-dark/80 via-transparent to-medical-dark/40" />
      </div>

      <motion.div 
        className="container mx-auto px-6 relative z-10 text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <span className="inline-block px-4 py-1 bg-white/20 backdrop-blur-md rounded-full text-white text-xs uppercase tracking-[0.3em] font-bold mb-8">Deep Connection</span>
        <h2 className="text-5xl md:text-7xl font-rounded font-bold text-white mb-10 leading-tight">
          “They’re not just pets. <br />
          <span className="italic text-medical-teal font-light">They’re family.</span>”
        </h2>
        <p className="text-xl text-white/70 max-w-2xl mx-auto font-light leading-relaxed">
          At Vet At Home, we treat every patient with the same love, respect, and meticulous care we would give our own companions.
        </p>
      </motion.div>
    </section>
  );
};

export default EmotionalSection;
