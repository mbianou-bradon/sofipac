
import React from 'react';

export const SectorsSection: React.FC = () => {
  const sectors = [
    {
      title: 'Sidérurgie & Métallurgie',
      description: 'Laminoirs, presses de forge, systèmes de coulée continue',
      icon: 'ri-hammer-line',
      image: 'https://readdy.ai/api/search-image?query=steel%20industry%20metallurgy%20rolling%20mills%20hydraulic%20forging%20presses%20continuous%20casting%20heavy%20industrial%20equipment%20professional%20photography&width=400&height=300&seq=hydraulique-metallurgie&orientation=landscape',
      applications: ['Presses de forge 10000T', 'Laminoirs à chaud/froid', 'Systèmes de coulée', 'Cisailles hydrauliques'],
      benefits: ['Forces extrêmes disponibles', 'Précision dimensionnelle', 'Fonctionnement haute température']
    },
    {
      title: 'Machines-Outils',
      description: 'Centres d\'usinage, tours CNC, rectifieuses de précision',
      icon: 'ri-settings-3-line',
      image: 'https://readdy.ai/api/search-image?query=CNC%20machining%20centers%20hydraulic%20machine%20tools%20precision%20manufacturing%20equipment%20industrial%20machinery%20professional%20photography&width=400&height=300&seq=hydraulique-machines-outils&orientation=landscape',
      applications: ['Serrage hydraulique', 'Axes d\'avance rapide', 'Têtes orientables', 'Changeurs d\'outils'],
      benefits: ['Précision micrométrique', 'Forces de serrage élevées', 'Dynamique optimale']
    },
    {
      title: 'BTP & Travaux Publics',
      description: 'Engins de terrassement, grues, équipements de forage',
      icon: 'ri-truck-line',
      image: 'https://readdy.ai/api/search-image?query=construction%20equipment%20excavators%20hydraulic%20cranes%20drilling%20rigs%20heavy%20machinery%20construction%20site%20professional%20photography&width=400&height=300&seq=hydraulique-btp&orientation=landscape',
      applications: ['Pelles hydrauliques', 'Grues mobiles', 'Foreuses rotatives', 'Compacteurs'],
      benefits: ['Mobilité tout-terrain', 'Puissance embarquée', 'Robustesse extrême']
    },
    {
      title: 'Agroalimentaire',
      description: 'Presses fruits, systèmes de convoyage, équipements de conditionnement',
      icon: 'ri-plant-line',
      image: 'https://readdy.ai/api/search-image?query=food%20processing%20hydraulic%20equipment%20fruit%20presses%20conveyor%20systems%20packaging%20machinery%20clean%20industrial%20environment%20professional%20photography&width=400&height=300&seq=hydraulique-agroalimentaire&orientation=landscape',
      applications: ['Presses à fruits', 'Convoyeurs', 'Emballeuses', 'Systèmes de dosage'],
      benefits: ['Hygiène alimentaire', 'Nettoyage facilité', 'Précision process']
    },
    {
      title: 'Énergie & Utilities',
      description: 'Centrales hydrauliques, barrages, systèmes de distribution',
      icon: 'ri-flashlight-line',
      image: 'https://readdy.ai/api/search-image?query=hydraulic%20power%20plants%20dam%20turbines%20energy%20distribution%20systems%20industrial%20power%20generation%20equipment%20professional%20photography&width=400&height=300&seq=hydraulique-energie&orientation=landscape',
      applications: ['Turbines hydrauliques', 'Vannes de régulation', 'Systèmes de secours', 'Groupes de pompage'],
      benefits: ['Fiabilité critique', 'Maintenance prédictive', 'Efficacité énergétique']
    },
    {
      title: 'Plasturgie',
      description: 'Presses à injecter, systèmes d\'extrusion, équipements de thermoformage',
      icon: 'ri-shapes-line',
      image: 'https://readdy.ai/api/search-image?query=plastic%20injection%20molding%20machines%20hydraulic%20presses%20extrusion%20equipment%20thermoforming%20systems%20professional%20manufacturing%20photography&width=400&height=300&seq=hydraulique-plasturgie&orientation=landscape',
      applications: ['Presses injection', 'Extrudeuses', 'Thermoformeuses', 'Systèmes de découpe'],
      benefits: ['Cycles rapides', 'Répétabilité process', 'Qualité constante']
    }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4">
            SECTEURS D'APPLICATION
          </div>
          <h2 className="text-5xl font-black text-gray-900 leading-tight">
            Industries Servies
          </h2>
          <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
            Nos solutions hydrauliques équipent les industries les plus exigeantes 
            d'Afrique centrale, de la sidérurgie à l'agroalimentaire.
          </p>
        </div>

        {/* Sectors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sectors.map((sector, index) => (
            <div 
              key={index}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={sector.image}
                  alt={sector.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="space-y-6">
                  {/* Header */}
                  <div>
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                        <i className={`${sector.icon} text-xl text-blue-600`}></i>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">
                        {sector.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 leading-relaxed">
                      {sector.description}
                    </p>
                  </div>

                  {/* Applications */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">
                      Applications Types :
                    </h4>
                    <div className="space-y-2">
                      {sector.applications.map((app, appIndex) => (
                        <div key={appIndex} className="flex items-center text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3 flex-shrink-0"></div>
                          {app}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Benefits */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">
                      Avantages Clés :
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {sector.benefits.map((benefit, benefitIndex) => (
                        <span
                          key={benefitIndex}
                          className="bg-blue-50 text-blue-700 px-2 py-1 rounded-lg text-xs font-medium"
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="pt-2">
                    <button className="w-full bg-blue-600 text-white font-semibold py-3 px-6 rounded-xl hover:bg-blue-700 transition-colors duration-300">
                      <i className="ri-arrow-right-line mr-2"></i>
                      Solutions pour ce Secteur
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-20">
          <h3 className="text-3xl font-bold text-gray-900 mb-6">
            Votre Secteur n'est pas Listé ?
          </h3>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Nos ingénieurs étudient des solutions sur-mesure pour tous types d'industries 
            et d'applications spécifiques.
          </p>
          <button className="bg-blue-600 text-white font-bold px-12 py-5 rounded-full hover:bg-blue-700 transition-colors duration-300 whitespace-nowrap">
            <i className="ri-customer-service-line mr-3"></i>
            Consultation Gratuite
          </button>
        </div>
      </div>
    </section>
  );
};
