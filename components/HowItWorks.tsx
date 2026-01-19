
import React from 'react';
import { motion } from 'framer-motion';
import { STEPS } from '../constants';

const HowItWorks: React.FC = () => {
  return (
    <section className="py-24 bg-medical-beige/30">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-rounded font-bold text-medical-dark mb-16">Simple. Seamless. Safe.</h2>
        
        <div className="grid md:grid-cols-4 gap-8 relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-[2px] bg-medical-sage/20 -translate-y-12 z-0" />

          {STEPS.map((step, idx) => (
            <motion.div 
              key={idx}
              className="relative z-10 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
            >
              <div className="mb-6 flex justify-center">
                <div className="w-20 h-20 bg-white rounded-[2rem] shadow-xl shadow-medical-sage/5 flex items-center justify-center group-hover:bg-medical-sage group-hover:text-white transition-all duration-500">
                  {step.icon}
                </div>
              </div>
              <div className="px-4">
                <h3 className="text-xl font-rounded font-bold text-medical-dark mb-2">{step.title}</h3>
                <p className="text-sm text-medical-dark/50 leading-relaxed">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
