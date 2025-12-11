
import React from 'react';

export const AdvantagesSection: React.FC = () => {
  const advantages = [
    {
      icon: 'ri-speed-up-line',
      title: 'Productivité Optimisée',
      description: 'Augmentez votre rendement jusqu\'à 40% grâce à l\'automatisation de vos processus industriels.',
      stats: '+40%',
      color: 'amber'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Sécurité Renforcée',
      description: 'Réduisez les risques d\'accidents et améliorez la sécurité de vos opérateurs.',
      stats: '-75%',
      color: 'emerald'
    },
    {
      icon: 'ri-line-chart-line',
      title: 'Qualité Constante',
      description: 'Garantissez une qualité uniforme et reproductible de vos produits.',
      stats: '99.8%',
      color: 'blue'
    },
    {
      icon: 'ri-money-dollar-circle-line',
      title: 'ROI Rapide',
      description: 'Amortissement de votre investissement en moins de 18 mois en moyenne.',
      stats: '< 18 mois',
      color: 'purple'
    },
    {
      icon: 'ri-24-hours-line',
      title: 'Disponibilité 24/7',
      description: 'Production continue sans interruption, même en dehors des heures ouvrées.',
      stats: '24/7',
      color: 'indigo'
    },
    {
      icon: 'ri-leaf-line',
      title: 'Économies d\'Énergie',
      description: 'Réduisez votre consommation énergétique jusqu\'à 30% avec nos solutions intelligentes.',
      stats: '-30%',
      color: 'green'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string }> = {
      amber: { bg: 'bg-amber-100', text: 'text-amber-900', border: 'border-amber-200' },
      emerald: { bg: 'bg-emerald-100', text: 'text-emerald-900', border: 'border-emerald-200' },
      blue: { bg: 'bg-blue-100', text: 'text-blue-900', border: 'border-blue-200' },
      purple: { bg: 'bg-purple-100', text: 'text-purple-900', border: 'border-purple-200' },
      indigo: { bg: 'bg-indigo-100', text: 'text-indigo-900', border: 'border-indigo-200' },
      green: { bg: 'bg-green-100', text: 'text-green-900', border: 'border-green-200' }
    };
    return colors[color] || colors.amber;
  };

  return (
    <section id="advantages" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4">
            AVANTAGES CONCURRENTIELS
          </div>
          <h2 className="text-5xl font-black text-gray-900 leading-tight mb-6">
            Pourquoi Choisir l'Automatisme ?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez les bénéfices concrets de l'automatisation industrielle 
            pour votre entreprise et votre compétitivité.
          </p>
        </div>

        {/* Advantages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {advantages.map((advantage, index) => {
            const colorClasses = getColorClasses(advantage.color);
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 hover:shadow-xl transition-all duration-300 group border"
              >
                {/* Icon & Stats */}
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-16 h-16 ${colorClasses.bg} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <i className={`${advantage.icon} text-2xl ${colorClasses.text}`}></i>
                  </div>
                  <div className={`text-2xl font-black ${colorClasses.text}`}>
                    {advantage.stats}
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-amber-900 transition-colors duration-300">
                    {advantage.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {advantage.description}
                  </p>
                </div>

                {/* Hover Effect */}
                <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className={`w-full h-1 ${colorClasses.bg} rounded-full`}>
                    <div className={`h-full ${colorClasses.bg.replace('100', '500')} rounded-full w-3/4 animate-pulse`}></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="bg-gradient-to-r from-amber-900 to-amber-800 rounded-3xl p-12 text-center text-white">
          <div className="max-w-3xl mx-auto">
            <h3 className="text-3xl font-black mb-6">
              Prêt à Automatiser Vos Processus ?
            </h3>
            <p className="text-xl leading-relaxed mb-8 text-amber-100">
              Nos experts vous accompagnent dans l'analyse de vos besoins et la mise en place 
              de solutions d'automatisme adaptées à votre activité.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <button className="bg-white text-amber-900 font-bold px-8 py-4 rounded-full hover:bg-gray-100 transition-colors duration-300 whitespace-nowrap">
                <i className="ri-user-line mr-2"></i>
                Consultation gratuite
              </button>
              <button className="bg-amber-700 text-white font-bold px-8 py-4 rounded-full hover:bg-amber-600 transition-colors duration-300 whitespace-nowrap">
                <i className="ri-phone-line mr-2"></i>
                Contactez nos experts
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
