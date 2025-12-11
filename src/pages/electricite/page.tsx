import React from 'react';
import { ElectriciteheroSection } from './components/ElectriciteheroSection';
import { ProductsSection } from './components/ProductsSection';
import { AdvantagesSection } from './components/AdvantagesSection';
import { SectorsSection } from './components/SectorsSection';
import { QuoteFormSection } from './components/QuoteFormSection';

const ElectricitePage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <ElectriciteheroSection />
      <ProductsSection />
      <AdvantagesSection />
      <SectorsSection />
      <QuoteFormSection />
    </div>
  );
};

export default ElectricitePage;