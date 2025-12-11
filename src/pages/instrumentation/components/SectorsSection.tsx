
export default function SectorsSection() {
  const sectors = [
    {
      title: 'Industrie Chimique & Pétrochimique',
      description: 'Solutions ATEX pour environnements explosifs, analyseurs process et systèmes SIS.',
      applications: [
        'Analyseurs de gaz en ligne',
        'Capteurs antidéflagrants ATEX Zone 1',
        'Systèmes SIS certifiés SIL 2/3',
        'Surveillance émissions atmosphériques'
      ],
      icon: 'ri-flask-line',
      color: 'from-orange-500 to-red-500',
      image: 'https://readdy.ai/api/search-image?query=chemical%20petrochemical%20industrial%20plant%20with%20large%20pipes%20and%20pressure%20vessels%2C%20ATEX%20certified%20instrumentation%20and%20gas%20analyzers%2C%20explosion%20proof%20enclosures%20and%20safety%20systems%2C%20industrial%20process%20control%20in%20hazardous%20environment&width=500&height=300&seq=chimie-petrochimie&orientation=landscape'
    },
    {
      title: 'Industrie Pharmaceutique',
      description: 'Instrumentation qualifiée FDA/GMP pour validation de processus et contrôle qualité.',
      applications: [
        'Systèmes de pesage haute précision',
        'Analyseurs PAT (Process Analytical Technology)',
        'Monitoring environnemental salles propres',
        'Traçabilité complète et audit trail'
      ],
      icon: 'ri-capsule-line',
      color: 'from-blue-500 to-indigo-500',
      image: 'https://readdy.ai/api/search-image?query=pharmaceutical%20manufacturing%20facility%20with%20precision%20analytical%20instruments%2C%20clean%20room%20environment%20with%20monitoring%20systems%2C%20FDA%20compliant%20measurement%20devices%2C%20sterile%20process%20control%20equipment%20in%20white%20cleanroom%20setting&width=500&height=300&seq=pharmaceutique&orientation=landscape'
    },
    {
      title: 'Agroalimentaire & Boissons',
      description: 'Solutions hygiéniques IP65/67 pour processus alimentaires et contrôle CCP.',
      applications: [
        'Capteurs hygiéniques 3A/EHEDG',
        'Analyseurs NIR pour qualité produits',
        'Systèmes CIP/SIP automatisés',
        'Traçabilité HACCP complète'
      ],
      icon: 'ri-restaurant-line',
      color: 'from-green-500 to-emerald-500',
      image: 'https://readdy.ai/api/search-image?query=food%20processing%20facility%20with%20hygienic%20instrumentation%2C%20stainless%20steel%20sensors%20and%20measurement%20devices%2C%20IP67%20rated%20equipment%20for%20food%20safety%2C%20clean%20industrial%20kitchen%20environment%20with%20monitoring%20systems&width=500&height=300&seq=agroalimentaire&orientation=landscape'
    },
    {
      title: 'Énergie & Utilities',
      description: 'Instrumentation pour centrales, réseaux de distribution et énergies renouvelables.',
      applications: [
        'Analyseurs de combustion optimisée',
        'Surveillance qualité eau/vapeur',
        'Systèmes SCADA centralisés',
        'Monitoring performance énergétique'
      ],
      icon: 'ri-flashlight-line',
      color: 'from-yellow-500 to-orange-500',
      image: 'https://readdy.ai/api/search-image?query=power%20plant%20control%20room%20with%20advanced%20monitoring%20systems%2C%20energy%20distribution%20instrumentation%2C%20combustion%20analyzers%20and%20steam%20quality%20sensors%2C%20electrical%20utility%20control%20center%20with%20multiple%20displays&width=500&height=300&seq=energie-utilities&orientation=landscape'
    },
    {
      title: 'Traitement des Eaux',
      description: 'Solutions complètes pour surveillance qualité eau potable et traitement effluents.',
      applications: [
        'Analyseurs multi-paramètres en ligne',
        'Turbidimètres et analyseurs chlore',
        'Systèmes télémétrie GSM/4G',
        'Conformité directive eau potable'
      ],
      icon: 'ri-drop-line',
      color: 'from-cyan-500 to-blue-500',
      image: 'https://readdy.ai/api/search-image?query=water%20treatment%20plant%20with%20advanced%20monitoring%20equipment%2C%20multi-parameter%20analyzers%20for%20water%20quality%2C%20turbidity%20meters%20and%20chlorine%20sensors%2C%20clean%20water%20processing%20facility%20with%20digital%20instrumentation&width=500&height=300&seq=traitement-eaux&orientation=landscape'
    },
    {
      title: 'Métallurgie & Sidérurgie',
      description: 'Instrumentation haute température pour fours, coulées et traitements thermiques.',
      applications: [
        'Pyrométrie infrarouge haute température',
        'Analyseurs composition métaux',
        'Systèmes pesage dynamique',
        'Contrôle atmosphères protectrices'
      ],
      icon: 'ri-hammer-line',
      color: 'from-gray-500 to-slate-600',
      image: 'https://readdy.ai/api/search-image?query=steel%20metallurgy%20plant%20with%20high%20temperature%20measurement%20instruments%2C%20pyrometers%20and%20metal%20composition%20analyzers%2C%20industrial%20furnaces%20with%20monitoring%20systems%2C%20heavy%20industry%20measurement%20equipment&width=500&height=300&seq=metallurgie&orientation=landscape'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Secteurs d'Application Spécialisés
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Solutions d'instrumentation adaptées aux contraintes spécifiques 
            de chaque industrie et conformes aux réglementations sectorielles.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sectors.map((sector, index) => (
            <div key={index} className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={sector.image}
                  alt={sector.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute top-4 left-4 w-12 h-12 rounded-lg bg-gradient-to-r ${sector.color} flex items-center justify-center shadow-lg`}>
                  <i className={`${sector.icon} text-white text-xl`}></i>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-gray-800 transition-colors duration-200">
                  {sector.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {sector.description}
                </p>

                <div className="space-y-2 mb-6">
                  {sector.applications.map((app, appIndex) => (
                    <div key={appIndex} className="flex items-center space-x-3">
                      <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                      <span className="text-sm text-gray-700">{app}</span>
                    </div>
                  ))}
                </div>

                <button className={`w-full bg-gradient-to-r ${sector.color} text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all duration-200 transform group-hover:scale-105 whitespace-nowrap`}>
                  <i className="ri-arrow-right-line mr-2"></i>
                  Découvrir les Solutions
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Votre Secteur n'est pas Listé ?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Nous développons des solutions sur mesure pour tous les secteurs industriels. 
              Contactez-nous pour étudier vos besoins spécifiques.
            </p>
            <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 whitespace-nowrap">
              <i className="ri-chat-3-line mr-2"></i>
              Discuter de votre Projet
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
