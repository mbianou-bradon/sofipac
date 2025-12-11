
export default function AdvantagesSection() {
  const advantages = [
    {
      title: 'Précision Exceptionnelle',
      description: 'Instruments haute précision avec exactitude jusqu\'à 0.1% et répétabilité garantie.',
      icon: 'ri-focus-line',
      stat: '0.1%',
      statLabel: 'Précision de mesure',
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Traçabilité Complète',
      description: 'Étalonnage COFRAC et certificats de conformité pour toutes vos exigences qualité.',
      icon: 'ri-file-text-line',
      stat: '100%',
      statLabel: 'Traçabilité COFRAC',
      color: 'from-emerald-500 to-emerald-600'
    },
    {
      title: 'Maintenance Prédictive',
      description: 'Surveillance continue et diagnostics avancés pour optimiser vos opérations.',
      icon: 'ri-tools-line',
      stat: '24/7',
      statLabel: 'Monitoring continu',
      color: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Intégration Système',
      description: 'Solutions complètes intégrées à vos systèmes existants (DCS, SCADA, MES).',
      icon: 'ri-links-line',
      stat: '95%',
      statLabel: 'Compatibilité protocoles',
      color: 'from-amber-500 to-amber-600'
    },
    {
      title: 'Sécurité Renforcée',
      description: 'Solutions certifiées SIL pour environnements critiques et zones ATEX.',
      icon: 'ri-shield-check-line',
      stat: 'SIL 3',
      statLabel: 'Niveau sécuritaire',
      color: 'from-red-500 to-red-600'
    },
    {
      title: 'Support Expert',
      description: 'Équipe d\'ingénieurs spécialisés disponible pour assistance technique.',
      icon: 'ri-customer-service-line',
      stat: '2h',
      statLabel: 'Temps de réponse',
      color: 'from-teal-500 to-teal-600'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Pourquoi Choisir Notre Instrumentation ?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Des solutions d'instrumentation qui combinent performance technique, 
            fiabilité opérationnelle et conformité réglementaire.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((advantage, index) => (
            <div 
              key={index} 
              className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-gray-200"
            >
              <div className="flex items-start justify-between mb-6">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${advantage.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <i className={`${advantage.icon} text-white text-2xl`}></i>
                </div>
                <div className="text-right">
                  <div className={`text-2xl font-bold bg-gradient-to-r ${advantage.color} bg-clip-text text-transparent`}>
                    {advantage.stat}
                  </div>
                  <div className="text-xs text-gray-500 font-medium">
                    {advantage.statLabel}
                  </div>
                </div>
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-gray-800 transition-colors duration-200">
                {advantage.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed mb-6">
                {advantage.description}
              </p>

              <div className="flex items-center text-sm font-medium">
                <span className={`bg-gradient-to-r ${advantage.color} bg-clip-text text-transparent`}>
                  En savoir plus
                </span>
                <i className="ri-arrow-right-line ml-2 text-gray-400 group-hover:text-gray-600 group-hover:translate-x-1 transition-all duration-200"></i>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Besoin d'une Solution Sur Mesure ?
            </h3>
            <p className="text-emerald-100 mb-6 max-w-2xl mx-auto">
              Nos ingénieurs étudient vos besoins spécifiques et conçoivent 
              des solutions d'instrumentation parfaitement adaptées à vos processus.
            </p>
            <button className="bg-white text-emerald-600 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 whitespace-nowrap">
              <i className="ri-phone-line mr-2"></i>
              Contactez nos Experts
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
