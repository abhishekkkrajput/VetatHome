
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Shield, Heart, Zap } from 'lucide-react';

const WhySection: React.FC = () => {
  return (
    <section id="why" className="py-24 overflow-hidden bg-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-rounded font-bold text-medical-dark mb-8 leading-tight">
              Hospital Grade Care, <br /><span className="text-medical-sage">In Home Serenity.</span>
            </h2>
            <p className="text-lg text-medical-dark/60 mb-10 leading-relaxed font-light">
              Conventional clinics are designed for humans, not pets. The cold metal tables and chemical odors trigger immediate physiological stress. At home, we bypass the "White Coat Syndrome," allowing for clinical readings that are 40% more accurate.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
              {[
                { title: 'Zero Commute', desc: 'No more stressful car rides for sick pets.', icon: <Zap className="w-5 h-5" /> },
                { title: 'Safe Sanctuary', desc: 'Treat them in their favorite corner of the home.', icon: <Heart className="w-5 h-5" /> },
                { title: 'Full Attention', desc: '1-on-1 time with specialists. No waiting rooms.', icon: <Shield className="w-5 h-5" /> },
                { title: 'Infection Shield', desc: 'Eliminate exposure to multi-pet pathogens.', icon: <CheckCircle2 className="w-5 h-5" /> }
              ].map((item, idx) => (
                <div key={idx} className="bg-medical-beige/30 p-5 rounded-2xl border border-medical-beige/50">
                  <div className="text-medical-sage mb-3">
                    {item.icon}
                  </div>
                  <h4 className="font-bold text-medical-dark text-sm mb-1">{item.title}</h4>
                  <p className="text-xs text-medical-dark/50 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <button className="px-8 py-4 border-2 border-medical-sage text-medical-sage rounded-full font-bold hover:bg-medical-sage hover:text-white transition-all">
              See the Science
            </button>
          </motion.div>

          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl">
              <img src="https://images.unsplash.com/photo-1544568100-847a948585b9?q=80&w=1974&auto=format&fit=crop" alt="Happy pet at home" className="w-full grayscale hover:grayscale-0 transition-all duration-1000" />
            </div>
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-medical-teal/30 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-medical-sage/20 rounded-full blur-3xl -z-10" />
            
            <div className="absolute -bottom-6 -right-6 glass p-8 rounded-3xl shadow-xl z-20 hidden lg:block border border-white/50">
              <p className="text-4xl font-bold text-medical-sage mb-1 font-rounded">15+</p>
              <p className="text-[10px] font-bold text-medical-dark/60 uppercase tracking-widest leading-normal">Years of Clinical Excellence <br />In Specialized Home Care</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhySection;
