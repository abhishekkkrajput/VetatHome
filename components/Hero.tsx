
import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, MessageCircle, ArrowRight, PawPrint, HeartPulse } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-medical-white pt-20">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-medical-teal/30 rounded-full blur-3xl animate-breath" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-medical-sage/20 rounded-full blur-3xl animate-float" />

      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 bg-medical-sage/10 text-medical-sage rounded-full text-sm font-semibold mb-6">
            <ShieldCheck size={16} />
            <span>The Gold Standard in Home Veterinary Medicine</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-rounded font-bold text-medical-dark leading-[1.1] mb-6 tracking-tight">
            The Hospital Comes <br />
            <span className="text-medical-sage italic">To Your Living Room.</span>
          </h1>
          
          <p className="text-xl text-medical-dark/60 leading-relaxed mb-10 max-w-lg font-light">
            Bringing elite medical expertise to your pet's sanctuary in Agra. 
            No traffic, no clinic stress, just world-class compassionate care.
          </p>

          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a 
              href="#book"
              className="w-full sm:w-auto px-10 py-5 bg-medical-sage text-white rounded-full font-bold shadow-xl shadow-medical-sage/30 hover:shadow-medical-sage/40 transition-all hover:-translate-y-1 active:scale-95 flex items-center justify-center space-x-2 animate-pulse-soft"
            >
              <span>Schedule Visit</span>
              <ArrowRight size={18} />
            </a>
            <a 
              href="https://wa.me/919557042034"
              className="w-full sm:w-auto px-10 py-5 glass text-medical-sage rounded-full font-bold hover:bg-white transition-all flex items-center justify-center space-x-2"
            >
              <MessageCircle size={18} />
              <span>Priority Support</span>
            </a>
          </div>

          <div className="mt-12 flex items-center space-x-6 text-sm text-medical-dark/50 font-medium">
             <div className="flex -space-x-3">
               {[1,2,3,4].map(i => (
                 <img key={i} src={`https://picsum.photos/seed/petparent${i}/100/100`} className="w-10 h-10 rounded-full border-2 border-white shadow-sm" alt="Pet Parent" />
               ))}
             </div>
             <p>Serving 25,000+ elite pet families in Agra & beyond</p>
          </div>
        </motion.div>

        <motion.div 
          className="relative hidden md:block"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {/* Main Hero Image / Illustration */}
          <div className="relative z-10 w-full aspect-square rounded-[3rem] overflow-hidden shadow-2xl shadow-medical-sage/20 border-8 border-white">
            <img 
              src="https://images.unsplash.com/photo-1576201836106-db1758fd1c97?q=80&w=2070&auto=format&fit=crop" 
              alt="Veterinary doctor at home" 
              className="w-full h-full object-cover"
            />
            {/* Overlay Glass Badge */}
            <div className="absolute bottom-6 left-6 glass p-4 rounded-2xl flex items-center space-x-3 max-w-[200px]">
              <div className="bg-medical-sage p-2 rounded-lg text-white">
                 <HeartPulse size={24} />
              </div>
              <p className="text-[10px] font-bold text-medical-dark uppercase tracking-wider">Agra's Premier 24/7 Mobile Medical Unit</p>
            </div>
          </div>

          {/* Floating Silhouettes / Elements */}
          <motion.div 
            className="absolute -top-10 -right-10 w-32 h-32 bg-medical-teal/50 rounded-full flex items-center justify-center glass shadow-lg"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
          >
             <PawPrint size={40} className="text-medical-sage" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
