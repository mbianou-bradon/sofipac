
import React from 'react';
import { Navigation } from '../../components/feature/Navigation';
import { Footer } from '../../components/feature/Footer';
import { AboutHeroSection } from './components/AboutHeroSection';
import { TimelineSection } from './components/TimelineSection';
import { ValuesSection } from './components/ValuesSection';
import { LocationsSection } from './components/LocationsSection';
import { TeamSection } from './components/TeamSection';

const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <AboutHeroSection />
      <TimelineSection />
      <ValuesSection />
      <LocationsSection />
      <TeamSection />
      <Footer />
    </div>
  );
};

export default AboutPage;
