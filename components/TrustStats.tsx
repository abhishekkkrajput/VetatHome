
import React from 'react';
import { motion } from 'framer-motion';
import { STATS } from '../constants';
import { Award, ShieldCheck, Heart, Microscope } from 'lucide-react';

const TrustStats: React.FC = () => {
  return (
    <section className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {STATS.map((stat, idx) => (
            <motion.div 
              key={idx}
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <h3 className="text-4xl md:text-5xl font-rounded font-bold text-medical-dark mb-2">
                {stat.value}{stat.suffix}
              </h3>
              <p className="text-sm font-semibold text-medical-sage uppercase tracking-widest">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-24 glass p-8 md:p-12 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-10 border border-medical-beige"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center space-x-6">
            <div className="p-4 bg-medical-beige rounded-2xl text-medical-sage">
              <Award size={40} />
            </div>
            <div>
              <h4 className="text-xl font-rounded font-bold text-medical-dark">IAAVR Members</h4>
              <p className="text-medical-dark/50 text-sm">Recognized by the Indian Association for the Advancement of Veterinary Research.</p>
            </div>
          </div>
          
          <div className="h-12 w-[1px] bg-medical-beige hidden md:block" />

          <div className="flex items-center space-x-6">
            <div className="p-4 bg-medical-beige rounded-2xl text-medical-sage">
              <Microscope size={40} />
            </div>
            <div>
              <h4 className="text-xl font-rounded font-bold text-medical-dark">Portable High-Tech</h4>
              <p className="text-medical-dark/50 text-sm">Equipped with mobile ultrasound and point-of-care blood analyzers.</p>
            </div>
          </div>

          <div className="h-12 w-[1px] bg-medical-beige hidden md:block" />

          <div className="flex items-center space-x-6">
            <div className="p-4 bg-medical-beige rounded-2xl text-medical-sage">
              <ShieldCheck size={40} />
            </div>
            <div>
              <h4 className="text-xl font-rounded font-bold text-medical-dark">Medical Registry</h4>
              <p className="text-medical-dark/50 text-sm">100% of our practitioners are VCI registered with verified specialist backgrounds.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TrustStats;
