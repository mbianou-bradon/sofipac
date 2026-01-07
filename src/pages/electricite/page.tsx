import React from 'react';
import { Navigation } from '../../components/feature/Navigation';
import { Footer } from '../../components/feature/Footer';
import { ElectriciteheroSection } from './components/ElectriciteheroSection';
import { ProductsSection } from './components/ProductsSection';
import { AdvantagesSection } from './components/AdvantagesSection';
import { SectorsSection } from './components/SectorsSection';
import { QuoteFormSection } from './components/QuoteFormSection';

const ElectricitePage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <ElectriciteheroSection />
      <ProductsSection />
      <AdvantagesSection />
      <SectorsSection />
      <QuoteFormSection />
      <Footer />
    </div>
  );
};

export default ElectricitePage;