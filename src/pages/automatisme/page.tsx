
import React from 'react';
import { Navigation } from '../../components/feature/Navigation';
import { Footer } from '../../components/feature/Footer';
import { AutomatismeHeroSection } from './components/AutomatismeHeroSection';
import { ProductsSection } from './components/ProductsSection';
import { AdvantagesSection } from './components/AdvantagesSection';
import { SectorsSection } from './components/SectorsSection';
import { QuoteFormSection } from './components/QuoteFormSection';
import { SimulatorSection } from './components/SimulatorSection';

const AutomatismePage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <AutomatismeHeroSection />
      <ProductsSection />
      <AdvantagesSection />
      <SectorsSection />
      <SimulatorSection />
      <QuoteFormSection />
      <Footer />
    </div>
  );
};

export default AutomatismePage;
