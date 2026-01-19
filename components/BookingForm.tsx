
import React from 'react';
import { motion } from 'framer-motion';
import { Send, Phone, MapPin, Clock } from 'lucide-react';

const BookingForm: React.FC = () => {
  return (
    <section className="py-24 bg-medical-white">
      <div className="container mx-auto px-6">
        <div className="glass max-w-5xl mx-auto rounded-[3rem] overflow-hidden flex flex-col md:grid md:grid-cols-5 shadow-2xl shadow-medical-dark/5 border border-white">
          
          <div className="md:col-span-2 bg-medical-sage p-12 text-white flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-rounded font-bold mb-6">Start Their Recovery Journey</h2>
              <p className="text-white/80 mb-10">Agra's trusted choice. Our coordination team will reach out within 15 minutes.</p>
              
              <div className="space-y-8">
                <div className="flex items-start space-x-4">
                  <Phone className="w-6 h-6 text-medical-teal" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/60 font-bold mb-1">Call for emergency</p>
                    <p className="text-xl font-bold">+91 95570 42034</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Clock className="w-6 h-6 text-medical-teal" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/60 font-bold mb-1">Operating Hours</p>
                    <p className="text-xl font-bold">Open 24 Hours</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <MapPin className="w-6 h-6 text-medical-teal" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/60 font-bold mb-1">Location</p>
                    <p className="text-sm font-medium">Plot no 6, Saligram Vihar, near Tora Chawki Road, Fatehabad, Agra, UP 282004</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 p-4 bg-white/10 rounded-2xl">
               <p className="text-sm font-light">“Best veterinary support in Agra. Plot no 6 facility is top notch for recovery.” — Local Pet Parent</p>
            </div>
          </div>

          <div className="md:col-span-3 p-12 bg-white/80">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-medical-dark/40">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full px-6 py-4 rounded-2xl bg-medical-beige/30 border border-medical-beige focus:border-medical-sage outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-medical-dark/40">Phone Number</label>
                  <input type="tel" placeholder="+91" className="w-full px-6 py-4 rounded-2xl bg-medical-beige/30 border border-medical-beige focus:border-medical-sage outline-none transition-all" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-medical-dark/40">Pet Type & Breed</label>
                <input type="text" placeholder="e.g. Labrador, Persian Cat" className="w-full px-6 py-4 rounded-2xl bg-medical-beige/30 border border-medical-beige focus:border-medical-sage outline-none transition-all" />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest font-bold text-medical-dark/40">Reason for Visit</label>
                <textarea rows={4} placeholder="Briefly describe the concern..." className="w-full px-6 py-4 rounded-2xl bg-medical-beige/30 border border-medical-beige focus:border-medical-sage outline-none transition-all resize-none"></textarea>
              </div>

              <button className="w-full py-5 bg-medical-sage text-white rounded-full font-bold shadow-xl shadow-medical-sage/20 hover:shadow-medical-sage/30 hover:-translate-y-1 transition-all active:scale-95 flex items-center justify-center space-x-2">
                <span>Request Appointment</span>
                <Send size={18} />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BookingForm;
