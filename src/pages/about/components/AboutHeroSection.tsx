
import React from 'react';
import { Button } from '../../../components/base/Button';

export const AboutHeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=professional%20african%20engineering%20team%20working%20in%20modern%20industrial%20facility%20sophisticated%20automation%20equipment%20electrical%20panels%20clean%20organized%20workspace%20diverse%20engineers%20technicians%20collaborating%20advanced%20technology%20central%20africa&width=1920&height=1080&seq=sofipac-team-hero&orientation=landscape"
          alt="Équipe SOFIPAC"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-8 w-full max-w-5xl mx-auto">
        <div className="space-y-8">
          {/* Label */}
          <div className="inline-block">
            <span className="bg-purple-100 text-purple-800 px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider">
              / QUI SOMMES-NOUS
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl lg:text-7xl font-black text-white leading-tight max-w-4xl mx-auto">
            8 Ans d'Excellence Industrielle en Afrique Centrale
          </h1>

          {/* Description */}
          <p className="text-lg lg:text-xl text-white/90 leading-relaxed max-w-3xl mx-auto">
            Depuis 2016, SOFIPAC accompagne les industries de l'Afrique centrale avec des solutions techniques 
            innovantes et un service de qualité. Notre expertise couvre l'automatisme, l'électricité, 
            l'instrumentation et bien plus encore.
          </p>

          {/* CTA Button */}
          <div className="pt-8">
            <Button 
              variant="secondary" 
              size="lg"
              href="#timeline"
            >
              Découvrir Notre Histoire
              <i className="ri-arrow-down-line ml-3 text-xl"></i>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
