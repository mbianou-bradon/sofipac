import React from 'react';

export const HydrauliqueHeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://readdy.ai/api/search-image?query=industrial%20hydraulic%20systems%20heavy%20machinery%20hydraulic%20pumps%20cylinders%20professional%20industrial%20equipment%20modern%20factory%20setting%20blue%20and%20steel%20colors&width=1920&height=1080&seq=hydraulique-hero&orientation=landscape')`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-2 mb-8">
            <i className="ri-drop-line text-blue-300 mr-2"></i>
            <span className="text-white font-medium">Solutions Hydrauliques Industrielles</span>
          </div>

          {/* Main Title */}
          <h1 className="text-6xl md:text-7xl font-black text-white leading-tight mb-8">
            Puissance &amp; Précision
            <span className="block text-blue-300">Hydraulique</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-blue-100 mb-12 max-w-3xl mx-auto leading-relaxed">
            Équipements hydrauliques haute performance pour l'industrie africaine. 
            De la pompe au système complet, nous dimensionnons vos solutions sur-mesure.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-4xl font-black text-white mb-2">18K+</div>
              <div className="text-blue-200 text-sm font-medium">Références Hydrauliques</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-4xl font-black text-white mb-2">350</div>
              <div className="text-blue-200 text-sm font-medium">Bar Pression Max</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-4xl font-black text-white mb-2">95%</div>
              <div className="text-blue-200 text-sm font-medium">Rendement Système</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-blue-600 text-white font-bold px-10 py-5 rounded-full hover:bg-blue-700 transition-all duration-300 shadow-xl whitespace-nowrap">
              <i className="ri-calculator-line mr-3"></i>
              Dimensionner ma Solution
            </button>
            <button className="bg-white/10 backdrop-blur-sm text-white font-semibold px-10 py-5 rounded-full hover:bg-white/20 transition-all duration-300 border border-white/30 whitespace-nowrap">
              <i className="ri-download-line mr-3"></i>
              Catalogue Hydraulique
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex flex-col items-center space-y-2 text-white/60">
          <span className="text-sm font-medium">Découvrir</span>
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
};