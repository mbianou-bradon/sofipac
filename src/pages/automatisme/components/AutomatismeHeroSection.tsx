
import React from 'react';

export const AutomatismeHeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://readdy.ai/api/search-image?query=modern%20industrial%20automation%20facility%20with%20programmable%20logic%20controllers%20advanced%20control%20panels%20sophisticated%20electrical%20equipment%20robotic%20systems%20clean%20professional%20environment%20high-tech%20manufacturing%20setting&width=1920&height=1080&seq=automatisme-hero&orientation=landscape')`
        }}
      ></div>
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40"></div>
      
      {/* Content */}
      <div className="relative z-10 text-center text-white w-full px-8">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <div className="text-sm font-bold uppercase tracking-widest text-amber-300 mb-4">
              EXPERTISE TECHNIQUE
            </div>
            <h1 className="text-7xl font-black leading-tight mb-6">
              <div>Automatisme</div>
              <div className="text-amber-300">Industriel</div>
            </h1>
            <p className="text-2xl leading-relaxed max-w-3xl mx-auto text-gray-200">
              Solutions complètes d'automatisation pour optimiser vos processus industriels 
              avec les technologies les plus avancées du marché.
            </p>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-3xl font-black text-amber-300 mb-2">15 000+</div>
              <div className="text-lg font-semibold">Références produits</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-3xl font-black text-amber-300 mb-2">25 ans</div>
              <div className="text-lg font-semibold">D'expérience</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <div className="text-3xl font-black text-amber-300 mb-2">7</div>
              <div className="text-lg font-semibold">Marques partenaires</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-amber-900 text-white font-bold px-10 py-4 rounded-full hover:bg-amber-800 transition-all duration-300 whitespace-nowrap shadow-xl">
              <i className="ri-file-list-3-line mr-2"></i>
              Demander un devis
            </button>
            <button className="bg-white/20 backdrop-blur-sm text-white font-bold px-10 py-4 rounded-full hover:bg-white/30 transition-all duration-300 whitespace-nowrap border border-white/30">
              <i className="ri-download-line mr-2"></i>
              Télécharger le catalogue
            </button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="animate-bounce">
          <i className="ri-arrow-down-line text-2xl text-white"></i>
        </div>
      </div>
    </section>
  );
};
