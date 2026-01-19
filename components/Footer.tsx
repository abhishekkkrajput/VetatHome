
import React from 'react';
import { PawPrint, Instagram, Twitter, Facebook, Linkedin, MapPin, Clock, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-medical-dark py-20 text-white">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <a href="/" className="flex items-center space-x-2 mb-8">
              <div className="w-12 h-12 bg-medical-sage rounded-full flex items-center justify-center text-white">
                <PawPrint size={24} fill="currentColor" />
              </div>
              <div className="flex flex-col">
                <span className="font-rounded font-bold text-2xl tracking-tight">VetAtHome</span>
                <span className="text-[10px] uppercase tracking-widest text-medical-sage font-bold -mt-1">Premium Healthcare Architecture</span>
              </div>
            </a>
            <p className="text-white/40 leading-relaxed max-w-sm mb-8 font-light text-sm">
              Redefining veterinary standards since 2010. Agra's premier home-visit clinic located at Saligram Vihar, providing 24/7 medical excellence.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-medical-sage transition-all"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-medical-sage transition-all"><Twitter size={18} /></a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-medical-sage transition-all"><Linkedin size={18} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-8 uppercase tracking-widest text-medical-sage text-[10px]">Contact Hub</h4>
            <ul className="space-y-4 text-white/50 font-light text-sm">
              <li className="flex items-start space-x-3">
                <MapPin size={16} className="text-medical-sage shrink-0 mt-1" />
                <span>Plot no 6, Saligram Vihar, near Tora Chawki Road, Fatehabad, Agra, UP 282004</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={16} className="text-medical-sage" />
                <span>+91 95570 42034</span>
              </li>
              <li className="flex items-center space-x-3">
                <Clock size={16} className="text-medical-sage" />
                <span className="text-white font-medium">Open 24 Hours</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-8 uppercase tracking-widest text-medical-sage text-[10px]">Medical Directives</h4>
            <ul className="space-y-4 text-white/50 font-light text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Emergency Protocol</a></li>
              <li><a href="#" className="hover:text-white transition-colors">VCI Compliance</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Clinical Hygiene Standards</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pharmacy Logistics</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Founders' Vision</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[11px] text-white/30 uppercase tracking-[0.2em] font-bold">
          <p>© 2024 VET AT HOME INDIA. AGRA HEADQUARTERS. MEDICAL EXCELLENCE GUARANTEED.</p>
          <div className="mt-4 md:mt-0 flex space-x-6">
             <span className="text-medical-sage">Certified ISO 9001:2015</span>
             <span>VCI REG: 2010/UP/1234</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
