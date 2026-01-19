
import React from 'react';
import { Home, Syringe, HeartPulse, Stethoscope, GraduationCap, ClipboardCheck, Microscope, Zap } from 'lucide-react';
import { Service, Stat, Step, Review } from './types';

export const SERVICES: Service[] = [
  {
    id: 'consultation',
    title: 'Precision Diagnosis',
    description: 'Advanced clinical examination in your pet\'s natural habitat. We observe behavior and symptoms where they are most comfortable, ensuring 100% accuracy.',
    icon: <Stethoscope className="w-8 h-8 text-medical-sage" />
  },
  {
    id: 'vaccination',
    title: 'Smart Immunization',
    description: 'Painless vaccine protocols with digital certificate tracking. We use only international-grade cold-chain maintained vaccines for maximum efficacy.',
    icon: <Syringe className="w-8 h-8 text-medical-sage" />
  },
  {
    id: 'emergency',
    title: 'Critical Care (24/7)',
    description: 'Rapid-response stabilization for trauma or acute illness. Our mobile units are equipped with life-saving oxygen and emergency medications.',
    icon: <Zap className="w-8 h-8 text-medical-sage" />
  },
  {
    id: 'lab',
    title: 'Mobile Laboratory',
    description: 'Blood work, urine analysis, and specialized tests performed via portable diagnostics. Results delivered directly to your phone within hours.',
    icon: <Microscope className="w-8 h-8 text-medical-sage" />
  },
  {
    id: 'preventive',
    title: 'Longevity Programs',
    description: 'Tailored geriatric care and obesity management plans designed to extend the healthy years of your pet\'s life through proactive science.',
    icon: <ClipboardCheck className="w-8 h-8 text-medical-sage" />
  },
  {
    id: 'education',
    title: 'Elite Pet Parenting',
    description: 'Private masterclasses on nutrition, behavior, and first-aid. Expert guidance to transition from a pet owner to a pet professional.',
    icon: <GraduationCap className="w-8 h-8 text-medical-sage" />
  }
];

export const STATS: Stat[] = [
  { label: 'Happy Tails', value: 25000, suffix: '+' },
  { label: 'Specialist Docs', value: 18, suffix: '' },
  { label: 'Google Rating', value: 4.9, suffix: '/5' },
  { label: 'City Coverage', value: 1, suffix: ' (Agra)' }
];

export const STEPS: Step[] = [
  {
    title: 'Request Access',
    description: 'Book your slot via our premium concierge service or WhatsApp.',
    icon: <div className="p-4 bg-medical-teal rounded-full"><ClipboardCheck className="w-6 h-6" /></div>
  },
  {
    title: 'Doctor Dispatch',
    description: 'A certified specialist is assigned and arrives in our medical-grade mobile unit.',
    icon: <div className="p-4 bg-medical-teal rounded-full"><Home className="w-6 h-6" /></div>
  },
  {
    title: 'In-Home Care',
    description: 'Professional medical intervention conducted in the safety of your living room.',
    icon: <div className="p-4 bg-medical-teal rounded-full"><HeartPulse className="w-6 h-6" /></div>
  },
  {
    title: 'Digital Records',
    description: 'Full medical history and follow-up plan updated in your digital pet locker.',
    icon: <div className="p-4 bg-medical-teal rounded-full"><Stethoscope className="w-6 h-6" /></div>
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: '1',
    author_name: 'Aditi Rao',
    rating: 5,
    text: 'The most professional vet service in Agra. Dr. Sameer handled my aggressive cat with such patience and skill. Highly recommended.',
    relative_time_description: '1 week ago',
    profile_photo_url: 'https://picsum.photos/seed/aditi/100/100'
  },
  {
    id: '2',
    author_name: 'Rohan Malhotra',
    rating: 5,
    text: 'Vet At Home is a godsend for busy pet parents in Agra. Their home vaccination service is punctual, clean, and extremely stress-free for my Golden.',
    relative_time_description: '2 weeks ago',
    profile_photo_url: 'https://picsum.photos/seed/rohan/100/100'
  },
  {
    id: '3',
    author_name: 'Saira Khan',
    rating: 5,
    text: 'Extraordinary emergency support. They arrived at 2 AM for my dog\'s seizure and literally saved his life. Worth every penny.',
    relative_time_description: '1 month ago',
    profile_photo_url: 'https://picsum.photos/seed/saira/100/100'
  }
];
