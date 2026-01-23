import React from 'react';
import { Navigation } from '../../components/feature/Navigation';
import { Footer } from '../../components/feature/Footer';
import { ProduitsHeroSection } from './components/ProduitsHeroSection';
import { ProductsGridSection } from './components/ProductsGridSection';
import { ProductsCategoriesSection } from './components/ProductsCategoriesSection';

const ProduitsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <ProduitsHeroSection />
      <ProductsCategoriesSection />
      <ProductsGridSection />
      <Footer />
    </div>
  );
};

export default ProduitsPage;