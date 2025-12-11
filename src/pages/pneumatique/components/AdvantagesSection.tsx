
import React from 'react';

export const AdvantagesSection: React.FC = () => {
  const advantages = [
    {
      icon: 'ri-shield-check-line',
      title: 'Sécurité Intrinsèque',
      description: 'Aucun risque d\'explosion ou d\'étincelles',
      stat: '100%',
      statLabel: 'Sécurité environnement ATEX',
      color: 'green'
    },
    {
      icon: 'ri-speed-line',
      title: 'Vitesses Élevées',
      description: 'Mouvements rapides et cycles cadencés',
      stat: '2 m/s',
      statLabel: 'Vitesse max vérins',
      color: 'blue'
    },
    {
      icon: 'ri-coin-line',
      title: 'Coût Optimisé',
      description: 'Investissement réduit et maintenance simple',
      stat: '-40%',
      statLabel: 'Coût vs hydraulique',
      color: 'amber'
    },
    {
      icon: 'ri-leaf-line',
      title: 'Écologique',
      description: 'Fluide naturel, pas de pollution',
      stat: '0%',
      statLabel: 'Impact environnemental',
      color: 'emerald'
    },
    {
      icon: 'ri-tools-line',
      title: 'Maintenance Réduite',
      description: 'Composants robustes, peu d\'usure',
      stat: '80%',
      statLabel: 'Réduction interventions',
      color: 'purple'
    },
    {
      icon: 'ri-temperature-line',
      title: 'Large Gamme Température',
      description: 'Fonctionnement de -40°C à +200°C',
      stat: '240°C',
      statLabel: 'Plage de température',
      color: 'red'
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
            Pourquoi Choisir le Pneumatique ?
          </h2>
          <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
            La pneumatique industrielle offre simplicité, sécurité et efficacité 
            pour une large gamme d'applications d'automation et de manutention.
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

        {/* Comparison Section */}
        <div className="mt-24">
          <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Pneumatique vs Autres Technologies
          </h3>
          
          <div className="bg-gray-50 rounded-3xl p-8 overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-4 px-4 font-semibold text-gray-900">Critère</th>
                  <th className="text-center py-4 px-4 font-semibold text-green-600">Pneumatique</th>
                  <th className="text-center py-4 px-4 font-semibold text-gray-600">Hydraulique</th>
                  <th className="text-center py-4 px-4 font-semibold text-gray-600">Électrique</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 font-medium">Coût initial</td>
                  <td className="py-3 px-4 text-center text-green-600">●●●</td>
                  <td className="py-3 px-4 text-center text-gray-500">●●</td>
                  <td className="py-3 px-4 text-center text-gray-500">●</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 font-medium">Sécurité</td>
                  <td className="py-3 px-4 text-center text-green-600">●●●</td>
                  <td className="py-3 px-4 text-center text-gray-500">●●</td>
                  <td className="py-3 px-4 text-center text-gray-500">●●</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 font-medium">Vitesse</td>
                  <td className="py-3 px-4 text-center text-green-600">●●●</td>
                  <td className="py-3 px-4 text-center text-gray-500">●●</td>
                  <td className="py-3 px-4 text-center text-gray-500">●●●</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 font-medium">Force</td>
                  <td className="py-3 px-4 text-center text-gray-500">●●</td>
                  <td className="py-3 px-4 text-center text-green-600">●●●</td>
                  <td className="py-3 px-4 text-center text-gray-500">●●</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium">Maintenance</td>
                  <td className="py-3 px-4 text-center text-green-600">●●●</td>
                  <td className="py-3 px-4 text-center text-gray-500">●</td>
                  <td className="py-3 px-4 text-center text-gray-500">●●</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <div className="bg-gradient-to-r from-gray-600 to-gray-800 rounded-3xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Optimisez Votre Automation
            </h3>
            <p className="text-gray-100 text-lg mb-8 max-w-2xl mx-auto">
              Nos experts pneumatiques vous accompagnent dans la conception 
              et l'optimisation de vos systèmes d'automation industrielle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-gray-600 font-bold px-8 py-4 rounded-full hover:bg-gray-50 transition-colors duration-300 whitespace-nowrap">
                <i className="ri-calculator-line mr-2"></i>
                Dimensionnement Gratuit
              </button>
              <button className="bg-gray-500 text-white font-semibold px-8 py-4 rounded-full hover:bg-gray-400 transition-colors duration-300 whitespace-nowrap border border-white/30">
                <i className="ri-book-open-line mr-2"></i>
                Guide Pneumatique
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
