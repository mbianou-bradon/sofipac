
import React from 'react';

export const AdvantagesSection: React.FC = () => {
  const advantages = [
    {
      icon: 'ri-thunder-line',
      title: 'Puissance Exceptionnelle',
      description: 'Forces jusqu\'à 1000 kN avec un encombrement minimal',
      stat: '10x',
      statLabel: 'Plus puissant que pneumatique',
      color: 'blue'
    },
    {
      icon: 'ri-target-line',
      title: 'Précision Millimétrique',
      description: 'Contrôle de position et vitesse ultra-précis',
      stat: '±0.01mm',
      statLabel: 'Précision de positionnement',
      color: 'indigo'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Fiabilité Industrielle',
      description: 'Fonctionnement 24/7 en environnements sévères',
      stat: '99.8%',
      statLabel: 'Taux de disponibilité',
      color: 'cyan'
    },
    {
      icon: 'ri-speed-line',
      title: 'Réponse Instantanée',
      description: 'Temps de réponse ultra-rapides pour applications critiques',
      stat: '< 5ms',
      statLabel: 'Temps de réponse servo',
      color: 'blue'
    },
    {
      icon: 'ri-leaf-line',
      title: 'Efficacité Énergétique',
      description: 'Systèmes optimisés pour réduire la consommation',
      stat: '-25%',
      statLabel: 'Consommation énergétique',
      color: 'green'
    },
    {
      icon: 'ri-tools-line',
      title: 'Maintenance Simplifiée',
      description: 'Composants modulaires et diagnostics intégrés',
      stat: '75%',
      statLabel: 'Réduction temps maintenance',
      color: 'orange'
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4">
            AVANTAGES COMPÉTITIFS
          </div>
          <h2 className="text-5xl font-black text-gray-900 leading-tight">
            Pourquoi Choisir l'Hydraulique ?
          </h2>
          <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
            L'hydraulique industrielle offre des performances inégalées pour vos applications 
            les plus exigeantes en termes de puissance, précision et fiabilité.
          </p>
        </div>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((advantage, index) => (
            <div 
              key={index}
              className="bg-gray-50 rounded-3xl p-8 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="space-y-6">
                {/* Icon */}
                <div className={`w-16 h-16 bg-${advantage.color}-100 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <i className={`${advantage.icon} text-2xl text-${advantage.color}-600`}></i>
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {advantage.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-4">
                    {advantage.description}
                  </p>
                </div>

                {/* Stat */}
                <div className={`bg-${advantage.color}-50 rounded-2xl p-4`}>
                  <div className={`text-3xl font-black text-${advantage.color}-600 mb-1`}>
                    {advantage.stat}
                  </div>
                  <div className={`text-${advantage.color}-700 text-sm font-medium`}>
                    {advantage.statLabel}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Optimisez Vos Performances Industrielles
            </h3>
            <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
              Nos experts vous accompagnent dans le dimensionnement et l'optimisation 
              de vos systèmes hydrauliques pour maximiser votre productivité.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 font-bold px-8 py-4 rounded-full hover:bg-gray-50 transition-colors duration-300 whitespace-nowrap">
                <i className="ri-calculator-line mr-2"></i>
                Étude Personnalisée
              </button>
              <button className="bg-blue-500 text-white font-semibold px-8 py-4 rounded-full hover:bg-blue-400 transition-colors duration-300 whitespace-nowrap border border-white/30">
                <i className="ri-download-line mr-2"></i>
                Guide Technique
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
