// Fix: Added React import to provide namespace for React.ReactNode
import React from 'react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface Review {
  id: string;
  author_name: string;
  rating: number;
  text: string;
  relative_time_description: string;
  profile_photo_url: string;
}

export interface Stat {
  label: string;
  value: number;
  suffix: string;
}

export interface Step {
  title: string;
  description: string;
  icon: React.ReactNode;
}