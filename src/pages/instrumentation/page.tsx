import { Navigation } from '../../components/feature/Navigation';
import { Footer } from '../../components/feature/Footer';
import InstrumentationHeroSection from './components/InstrumentationHeroSection';
import ProductsSection from './components/ProductsSection';
import AdvantagesSection from './components/AdvantagesSection';
import SectorsSection from './components/SectorsSection';
import QuoteFormSection from './components/QuoteFormSection';

export default function InstrumentationPage() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <InstrumentationHeroSection />
      <ProductsSection />
      <AdvantagesSection />
      <SectorsSection />
      <QuoteFormSection />
      <Footer />
    </div>
  );
}