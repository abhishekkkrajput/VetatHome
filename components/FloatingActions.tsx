
import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, PhoneCall } from 'lucide-react';

const FloatingActions: React.FC = () => {
  return (
    <div className="fixed bottom-10 right-10 z-50 flex flex-col space-y-4">
      {/* WhatsApp Button */}
      <motion.a
        href="https://wa.me/919557042034"
        className="w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl shadow-[#25D366]/40 hover:scale-110 transition-transform cursor-pointer group"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <MessageCircle size={28} />
        <span className="absolute right-20 bg-white text-medical-dark px-4 py-2 rounded-xl text-sm font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-medical-beige">Chat with Doctor</span>
      </motion.a>

      {/* Emergency Call Button */}
      <motion.a
        href="tel:+919557042034"
        className="w-16 h-16 bg-red-500 text-white rounded-full flex items-center justify-center shadow-2xl shadow-red-500/40 hover:scale-110 transition-transform cursor-pointer group animate-pulse"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <PhoneCall size={28} />
        <span className="absolute right-20 bg-white text-medical-dark px-4 py-2 rounded-xl text-sm font-bold shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-medical-beige">Call Emergency (24h)</span>
      </motion.a>
    </div>
  );
};

export default FloatingActions;
