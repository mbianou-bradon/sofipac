import React from 'react';

export const ElectriciteheroSection: React.FC = () => {
  const stats = [
    {
      number: '12K+',
      label: 'Installations Électriques',
      icon: 'ri-building-line'
    },
    {
      number: '400V',
      label: 'Tension Industrielle',
      icon: 'ri-flashlight-line'
    },
    {
      number: '99.9%',
      label: 'Disponibilité Réseau',
      icon: 'ri-shield-check-line'
    }
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Image de fond */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20industrial%20electrical%20control%20room%20with%20sophisticated%20panels%20switchgears%20and%20monitoring%20systems%20professional%20lighting%20clean%20industrial%20environment&width=1920&height=1080&seq=electricite-hero-bg&orientation=landscape')`
        }}
      />
      
      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40"></div>
      
      {/* Contenu */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
        {/* Badge */}
        <div className="inline-flex items-center px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full mb-8">
          <i className="ri-flashlight-line text-yellow-400 mr-3 text-lg"></i>
          <span className="text-white font-medium text-lg">Expertise Électricité Industrielle</span>
        </div>
        
        {/* Titre principal */}
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 leading-tight">
          Solutions Électriques
          <br />
          <span className="text-yellow-400">Industrielles</span>
        </h1>
        
        {/* Sous-titre */}
        <p className="text-xl md:text-2xl text-white/90 max-w-4xl mx-auto mb-12 leading-relaxed">
          Conception, installation et maintenance d'équipements électriques haute performance. 
          De la distribution BT aux systèmes de commande avancés, SOFIPAC maîtrise toute la chaîne électrique industrielle.
        </p>
        
        {/* Boutons d'action */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
          <button 
            onClick={() => document.getElementById('devis')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-yellow-500 text-white font-semibold rounded-lg hover:bg-yellow-600 transition-all duration-300 transform hover:scale-105 shadow-lg whitespace-nowrap"
          >
            <i className="ri-calculator-line mr-2"></i>
            Demander un devis
          </button>
          <button 
            onClick={() => document.getElementById('produits')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white border border-white/30 font-semibold rounded-lg hover:bg-white/20 transition-all duration-300 whitespace-nowrap"
          >
            <i className="ri-eye-line mr-2"></i>
            Découvrir nos solutions
          </button>
        </div>
        
        {/* Statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <div className="flex items-center justify-center mb-4">
                <div className="w-12 h-12 bg-yellow-400/20 rounded-full flex items-center justify-center">
                  <i className={`${stat.icon} text-2xl text-yellow-400`}></i>
                </div>
              </div>
              <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
              <div className="text-white/80">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Indicateur de scroll */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button 
          onClick={() => document.getElementById('produits')?.scrollIntoView({ behavior: 'smooth' })}
          className="w-10 h-10 border-2 border-white/30 rounded-full flex items-center justify-center text-white hover:border-yellow-400 hover:text-yellow-400 transition-colors duration-300"
        >
          <i className="ri-arrow-down-line"></i>
        </button>
      </div>
    </section>
  );
};