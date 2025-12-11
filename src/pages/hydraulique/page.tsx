import React from 'react';
import { HydrauliqueHeroSection } from './components/HydrauliqueHeroSection';
import { ProductsSection } from './components/ProductsSection';
import { AdvantagesSection } from './components/AdvantagesSection';
import { SectorsSection } from './components/SectorsSection';
import { QuoteFormSection } from './components/QuoteFormSection';

const HydrauliquePage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <HydrauliqueHeroSection />
      <ProductsSection />
      <AdvantagesSection />
      <SectorsSection />
      <QuoteFormSection />
    </div>
  );
};

export default HydrauliquePage;