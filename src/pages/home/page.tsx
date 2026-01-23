
import React from 'react';
import { Navigation } from '../../components/feature/Navigation';
import { Footer } from '../../components/feature/Footer';
import { HeroSection } from './components/HeroSection';
import { StatsSection } from './components/StatsSection';
import { ExpertisesSection } from './components/ExpertisesSection';
import { CatalogueSection } from './components/CatalogueSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { PartnersSection } from './components/PartnersSection';
import { ClientsSection } from './components/ClientsSection';
import { CTASection } from './components/CTASection';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />
      <StatsSection />
      <ExpertisesSection />
      <CatalogueSection />
      <TestimonialsSection />
      <PartnersSection />
      <ClientsSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default HomePage;
