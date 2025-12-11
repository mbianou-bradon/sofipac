
import InstrumentationHeroSection from './components/InstrumentationHeroSection';
import ProductsSection from './components/ProductsSection';
import AdvantagesSection from './components/AdvantagesSection';
import SectorsSection from './components/SectorsSection';
import QuoteFormSection from './components/QuoteFormSection';

export default function InstrumentationPage() {
  return (
    <div className="min-h-screen">
      <InstrumentationHeroSection />
      <ProductsSection />
      <AdvantagesSection />
      <SectorsSection />
      <QuoteFormSection />
    </div>
  );
}
