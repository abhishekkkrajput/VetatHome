
import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, ExternalLink, Clock, Phone } from 'lucide-react';

const MapSection: React.FC = () => {
  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3550.40424564753!2d78.06853357597287!3d27.148266350059345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39747127e7a4026d%3A0xa69b19e951894ba3!2sVets%20at%20Home(Veterinary%20Clinic)%20%26Dog%20Hostel%2FDog%20Boarding(The%20Dog%20Resort)!5e0!3m2!1sen!2sin!4v1740000000000!5m2!1sen!2sin";
  const externalLink = "https://www.google.com/maps/place/Vets+at+Home(Veterinary+Clinic)+%26Dog+Hostel%2FDog+Boarding(The+Dog+Resort)/@27.1482616,78.0711085,17z/";

  return (
    <section id="location" className="py-16 bg-medical-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="glass rounded-[3rem] border border-white shadow-2xl shadow-medical-dark/5 overflow-hidden grid md:grid-cols-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {/* Info Side */}
            <div className="md:col-span-5 p-8 md:p-12 flex flex-col justify-center">
              <div className="inline-flex items-center space-x-2 px-3 py-1 bg-medical-sage/10 text-medical-sage rounded-full text-[10px] font-bold uppercase tracking-[0.2em] mb-6">
                <MapPin size={12} />
                <span>Premium Facility</span>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-rounded font-bold text-medical-dark mb-4">Visit Us in Agra</h2>
              <p className="text-medical-dark/60 font-light text-base mb-8 leading-relaxed">
                Experience world-class hospitality and clinical excellence at our flagship resort and clinic.
              </p>

              <div className="space-y-6 mb-10">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-medical-beige rounded-xl flex items-center justify-center text-medical-sage shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-medical-dark/40 uppercase tracking-widest mb-1">Address</h4>
                    <p className="text-sm font-medium text-medical-dark leading-snug">
                      Plot no 6, Saligram Vihar, near Tora Chawki Road, Fatehabad, Agra, UP 282004
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-medical-beige rounded-xl flex items-center justify-center text-medical-sage shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-medical-dark/40 uppercase tracking-widest mb-1">Clinic Hours</h4>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      <p className="text-sm font-bold text-medical-dark">Open 24 Hours</p>
                    </div>
                  </div>
                </div>
              </div>

              <motion.a 
                href={externalLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-3 px-8 py-4 bg-medical-sage text-white rounded-full font-bold shadow-lg shadow-medical-sage/20 hover:shadow-medical-sage/40 transition-all hover:-translate-y-0.5 active:scale-95"
                whileHover={{ scale: 1.02 }}
              >
                <Navigation size={18} />
                <span>Navigate via Maps</span>
                <ExternalLink size={14} className="opacity-70" />
              </motion.a>
            </div>

            {/* Map Side */}
            <div className="md:col-span-7 h-[350px] md:h-auto min-h-[400px] relative">
              <iframe 
                src={mapUrl}
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale-[30%] contrast-[1.1] hover:grayscale-0 transition-all duration-1000"
              />
              {/* Subtle Overlay Glow */}
              <div className="absolute inset-0 pointer-events-none border-l border-white/20 shadow-[inset_20px_0_40px_-20px_rgba(0,0,0,0.05)]" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
