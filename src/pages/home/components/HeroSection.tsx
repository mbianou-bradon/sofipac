
import React from 'react';
import { Button } from '../../../components/base/Button';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=modern%20industrial%20automation%20facility%20in%20central%20africa%20with%20sophisticated%20electrical%20control%20panels%20robotic%20systems%20automated%20machinery%20professional%20industrial%20environment%20with%20african%20technicians%20working%20clean%20organized%20high-tech%20workspace%20blue%20lighting%20modern%20equipment&width=1920&height=1080&seq=sofipac-hero-001&orientation=landscape"
          alt="Installation industrielle moderne SOFIPAC"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-8 w-full max-w-5xl mx-auto">
        <div className="space-y-8">
          {/* Main Title */}
          <div className="space-y-6">
            <h1 className="text-7xl lg:text-8xl font-black text-white leading-tight">
              SOFIPAC
            </h1>
            <p className="text-4xl lg:text-5xl font-light italic text-white/95 leading-snug">
              Distributeur et Partenaire de IFM et SOPRA
            </p>
          </div>

          {/* Subtitle */}
          <p className="text-lg lg:text-xl text-white/85 font-medium max-w-2xl mx-auto leading-relaxed">
            Fournitures Industrielles &amp; Prestations Techniques | Douala - Garoua - Bafoussam - Yaoundé
          </p>

          {/* CTA Button */}
          <div className="pt-8">
            <Button 
              variant="secondary" 
              size="lg" 
              className="bg-white text-amber-900 hover:bg-gray-50"
              href="#catalogue"
            >
              Découvrir nos 120 000+ références
              <i className="ri-arrow-right-line ml-3 text-xl"></i>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="flex flex-col items-center space-y-2 text-white/70">
          <span className="text-sm font-medium">Découvrir</span>
          <div className="animate-bounce">
            <i className="ri-arrow-down-line text-2xl"></i>
          </div>
        </div>
      </div>
    </section>
  );
};
