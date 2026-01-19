
import React from 'react';
import { motion } from 'framer-motion';
import { MOCK_REVIEWS } from '../constants';
import { Star, Quote } from 'lucide-react';

const ReviewsCarousel: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-rounded font-bold text-medical-dark mb-4">Trusted by Thousands</h2>
            <p className="text-medical-dark/60 font-light text-lg">Real experiences from pet parents who transitioned to home care.</p>
          </div>
          <div className="mt-8 md:mt-0 flex items-center space-x-2 bg-white px-6 py-3 rounded-full shadow-sm border border-medical-beige">
            <img 
              src="https://www.gstatic.com/images/branding/googleg/1x/googleg_standard_color_128dp.png" 
              className="w-5 h-5 object-contain" 
              alt="Google" 
            />
            <div className="flex text-yellow-400">
              {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
            </div>
            <span className="text-sm font-bold text-medical-dark">4.9/5 Rating</span>
          </div>
        </div>

        <div className="flex space-x-8 animate-marquee">
          <div className="grid md:grid-cols-3 gap-8 w-full">
            {MOCK_REVIEWS.map((review) => (
              <motion.div 
                key={review.id}
                className="glass p-10 rounded-[2.5rem] border border-medical-beige shadow-sm flex flex-col justify-between"
                whileHover={{ scale: 1.02 }}
              >
                <div>
                  <div className="flex text-yellow-400 mb-6">
                    {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <Quote size={32} className="text-medical-sage/20 mb-4" />
                  <p className="text-medical-dark/70 leading-relaxed italic mb-8">"{review.text}"</p>
                </div>
                <div className="flex items-center space-x-4">
                  <img src={review.profile_photo_url} className="w-12 h-12 rounded-full border-2 border-medical-teal" alt={review.author_name} />
                  <div>
                    <h4 className="font-bold text-medical-dark text-sm">{review.author_name}</h4>
                    <p className="text-[10px] uppercase tracking-widest text-medical-dark/40">{review.relative_time_description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReviewsCarousel;
