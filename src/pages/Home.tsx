import React from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { HowItWorks } from '../components/HowItWorks';
import { FeatureShowcase } from '../components/FeatureShowcase';
import { Footer } from '../components/Footer';

export const Home: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar variant="floating" />
      <main className="flex-1">
        <Hero />
        <HowItWorks />
        <FeatureShowcase />
      </main>
      <Footer />
    </div>
  );
};
