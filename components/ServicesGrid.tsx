
import React from 'react';
import { motion } from 'framer-motion';
import { SERVICES } from '../constants';
import { ArrowRight } from 'lucide-react';

const ServicesGrid: React.FC = () => {
  return (
    <section className="py-24 bg-medical-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-rounded font-bold text-medical-dark mb-6">Expert Services for Every Need</h2>
          <p className="text-lg text-medical-dark/60 font-light">Comprehensive pet healthcare delivered with professional precision at your doorstep.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              className="glass p-8 rounded-[2rem] border border-white hover:border-medical-sage/30 transition-all group cursor-pointer shadow-[0_8px_30px_rgb(0,0,0,0.02)]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="w-16 h-16 bg-medical-beige rounded-2xl flex items-center justify-center mb-8 transition-transform group-hover:scale-110 group-hover:rotate-3">
                {service.icon}
              </div>
              <h3 className="text-2xl font-rounded font-bold text-medical-dark mb-4 group-hover:text-medical-sage transition-colors">{service.title}</h3>
              <p className="text-medical-dark/60 leading-relaxed mb-8">
                {service.description}
              </p>
              <div className="flex items-center text-medical-sage font-bold text-sm uppercase tracking-widest group-hover:translate-x-2 transition-transform">
                <span>Learn More</span>
                <ArrowRight size={16} className="ml-2" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesGrid;
