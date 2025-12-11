
import React from 'react';
import { Navigation } from '../../components/feature/Navigation';
import { Footer } from '../../components/feature/Footer';
import { PneumatiqueHeroSection } from './components/PneumatiqueHeroSection';
import { ProductsSection } from './components/ProductsSection';
import { AdvantagesSection } from './components/AdvantagesSection';
import { SectorsSection } from './components/SectorsSection';
import { QuoteFormSection } from './components/QuoteFormSection';

const PneumatiquePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main>
        <PneumatiqueHeroSection />
        <ProductsSection />
        <AdvantagesSection />
        <SectorsSection />
        <QuoteFormSection />
      </main>
      <Footer />
    </div>
  );
};

export default PneumatiquePage;
