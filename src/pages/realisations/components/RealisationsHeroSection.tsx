import React from 'react';

const RealisationsHeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://readdy.ai/api/search-image?query=African%20engineers%20and%20technicians%20working%20in%20modern%20industrial%20automation%20control%20room%20with%20multiple%20monitoring%20screens%2C%20professional%20Black%20African%20team%20in%20high-tech%20manufacturing%20facility%20with%20advanced%20control%20systems%2C%20diverse%20African%20industrial%20workforce%20in%20contemporary%20factory%20environment%20with%20orange%20and%20blue%20lighting&width=1920&height=1080&seq=hero-realisations-africa&orientation=landscape')`
        }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <span className="inline-block bg-orange-500/20 backdrop-blur-sm border border-orange-500/30 text-orange-300 px-6 py-2 rounded-full text-sm font-medium">
              Excellence Technique Prouvée
            </span>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-black mb-8 leading-tight">
            Nos <span className="text-orange-400">Réalisations</span>
            <br />Industrielles
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-12 leading-relaxed max-w-3xl mx-auto">
            Découvrez nos projets d'automatisme, électricité, hydraulique, pneumatique et instrumentation 
            réalisés pour les plus grandes entreprises industrielles.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 mb-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                <i className="ri-settings-3-line text-xl text-white"></i>
              </div>
              <div className="text-2xl font-black mb-1">150+</div>
              <div className="text-sm text-gray-300">Projets Automatisme</div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                <i className="ri-flashlight-line text-xl text-white"></i>
              </div>
              <div className="text-2xl font-black mb-1">120+</div>
              <div className="text-sm text-gray-300">Projets Électricité</div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                <i className="ri-drop-line text-xl text-white"></i>
              </div>
              <div className="text-2xl font-black mb-1">85+</div>
              <div className="text-sm text-gray-300">Projets Hydraulique</div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                <i className="ri-air-balloon-line text-xl text-white"></i>
              </div>
              <div className="text-2xl font-black mb-1">90+</div>
              <div className="text-sm text-gray-300">Projets Pneumatique</div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                <i className="ri-radar-line text-xl text-white"></i>
              </div>
              <div className="text-2xl font-black mb-1">75+</div>
              <div className="text-sm text-gray-300">Projets Instrumentation</div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a 
              href="#projets" 
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 shadow-lg whitespace-nowrap"
            >
              <i className="ri-eye-line mr-2"></i>
              Voir nos Projets
            </a>
            <a 
              href="#contact" 
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 whitespace-nowrap"
            >
              <i className="ri-phone-line mr-2"></i>
              Demander un Devis
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <i className="ri-arrow-down-line text-2xl"></i>
      </div>
    </section>
  );
};

export default RealisationsHeroSection;
