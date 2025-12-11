
import React from 'react';

export const PneumatiqueHeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=modern%20pneumatic%20systems%20compressed%20air%20equipment%20cylinders%20valves%20compressors%20automated%20manufacturing%20facility%20professional%20industrial%20photography%20clean%20organized%20environment&width=1920&height=1080&seq=pneumatique-hero-bg&orientation=landscape"
          alt="Systèmes pneumatiques industriels"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/80 via-gray-800/70 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-block bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-6 py-2 mb-8">
            <span className="text-white font-semibold text-sm uppercase tracking-wider">
              <i className="ri-gas-station-line mr-2"></i>
              PNEUMATIQUE INDUSTRIELLE
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-6xl md:text-7xl font-black text-white leading-tight mb-8">
            Air
            <span className="block text-gray-300">Comprimé</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-gray-100 mb-12 leading-relaxed max-w-3xl mx-auto">
            Solutions pneumatiques complètes pour l'automation et la manutention. 
            Compresseurs, vérins, distributeurs et systèmes de traitement d'air.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-3xl font-black text-white mb-2">15K+</div>
              <div className="text-gray-200 text-sm font-medium">Composants pneumatiques</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-3xl font-black text-white mb-2">10 bar</div>
              <div className="text-gray-200 text-sm font-medium">Pression standard</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-3xl font-black text-white mb-2">100%</div>
              <div className="text-gray-200 text-sm font-medium">Sécurité intrinsèque</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-gray-600 hover:bg-gray-700 text-white font-bold px-8 py-4 rounded-full text-lg transition-all duration-300 whitespace-nowrap shadow-lg">
              <i className="ri-calculator-line mr-2"></i>
              Dimensionner mon Installation
            </button>
            <button className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300 whitespace-nowrap border border-white/30">
              <i className="ri-download-line mr-2"></i>
              Guide Technique
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};
