
import React from 'react';
import { Navigation } from '../../components/feature/Navigation';
import { Footer } from '../../components/feature/Footer';
import { CatalogueHeroSection } from './components/CatalogueHeroSection';
import { CategoriesSection } from './components/CategoriesSection';
import { FeaturedProductsSection } from './components/FeaturedProductsSection';
import { DownloadSection } from './components/DownloadSection';

const CataloguePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <CatalogueHeroSection />
      <CategoriesSection />
      <FeaturedProductsSection />
      <DownloadSection />
      <Footer />
    </div>
  );
};

export default CataloguePage;
