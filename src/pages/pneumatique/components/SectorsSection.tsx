
import React from 'react';

export const SectorsSection: React.FC = () => {
  const sectors = [
    {
      title: 'Emballage & Conditionnement',
      description: 'Lignes d\'emballage automatisées, systèmes de pick & place',
      icon: 'ri-box-3-line',
      image: 'https://readdy.ai/api/search-image?query=automated%20packaging%20lines%20pneumatic%20pick%20and%20place%20systems%20conveyor%20belts%20industrial%20packaging%20equipment%20professional%20photography&width=400&height=300&seq=pneumatique-emballage&orientation=landscape',
      applications: ['Machines d\'emballage', 'Systèmes de tri', 'Convoyeurs pneumatiques', 'Étiquetage automatique'],
      benefits: ['Cadences élevées', 'Mouvements précis', 'Faible maintenance']
    },
    {
      title: 'Automobile & Transport',
      description: 'Chaînes de montage, outillage pneumatique, systèmes de serrage',
      icon: 'ri-car-line',
      image: 'https://readdy.ai/api/search-image?query=automotive%20assembly%20line%20pneumatic%20tools%20clamping%20systems%20car%20manufacturing%20facility%20industrial%20automation%20professional%20photography&width=400&height=300&seq=pneumatique-automobile&orientation=landscape',
      applications: ['Lignes d\'assemblage', 'Outillage pneumatique', 'Systèmes de serrage', 'Manutention pièces'],
      benefits: ['Fiabilité process', 'Ergonomie opérateurs', 'Sécurité ATEX']
    },
    {
      title: 'Textile & Habillement',
      description: 'Machines à coudre industrielles, systèmes de coupe automatique',
      icon: 'ri-shirt-line',
      image: 'https://readdy.ai/api/search-image?query=industrial%20textile%20machinery%20pneumatic%20sewing%20machines%20automatic%20cutting%20systems%20textile%20manufacturing%20professional%20photography&width=400&height=300&seq=pneumatique-textile&orientation=landscape',
      applications: ['Machines à coudre', 'Découpe automatique', 'Presses textiles', 'Systèmes de transport'],
      benefits: ['Précision coupe', 'Vitesse production', 'Qualité constante']
    },
    {
      title: 'Agroalimentaire',
      description: 'Systèmes de dosage, convoyage hygiénique, emballage alimentaire',
      icon: 'ri-plant-line',
      image: 'https://readdy.ai/api/search-image?query=food%20processing%20pneumatic%20dosing%20systems%20hygienic%20conveyors%20food%20packaging%20equipment%20clean%20industrial%20environment%20professional%20photography&width=400&height=300&seq=pneumatique-agroalimentaire&orientation=landscape',
      applications: ['Dosage produits', 'Convoyage hygiénique', 'Emballage alimentaire', 'Systèmes CIP'],
      benefits: ['Hygiène alimentaire', 'Nettoyage facile', 'Conformité FDA']
    },
    {
      title: 'Pharmaceutique',
      description: 'Systèmes de dosage précis, environnements stériles, validation FDA',
      icon: 'ri-capsule-line',
      image: 'https://readdy.ai/api/search-image?query=pharmaceutical%20manufacturing%20pneumatic%20dosing%20systems%20sterile%20environment%20tablet%20production%20clean%20room%20professional%20photography&width=400&height=300&seq=pneumatique-pharma&orientation=landscape',
      applications: ['Production comprimés', 'Dosage précis', 'Systèmes stériles', 'Conditionnement'],
      benefits: ['Validation FDA', 'Traçabilité complète', 'Environnement stérile']
    },
    {
      title: 'Bois & Ameublement',
      description: 'Machines à bois, systèmes de serrage, automation menuiserie',
      icon: 'ri-home-4-line',
      image: 'https://readdy.ai/api/search-image?query=woodworking%20machinery%20pneumatic%20clamping%20systems%20furniture%20manufacturing%20automated%20carpentry%20equipment%20professional%20photography&width=400&height=300&seq=pneumatique-bois&orientation=landscape',
      applications: ['Machines à bois', 'Serrage pièces', 'Ponçage automatique', 'Manutention panneaux'],
      benefits: ['Serrage uniforme', 'Sécurité opérateur', 'Productivité élevée']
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
            La pneumatique industrielle équipe de nombreux secteurs d'activité 
            grâce à sa polyvalence et sa facilité d'intégration.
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
                      <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                        <i className={`${sector.icon} text-xl text-gray-600`}></i>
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
                          <div className="w-1.5 h-1.5 bg-gray-600 rounded-full mr-3 flex-shrink-0"></div>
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
                          className="bg-gray-50 text-gray-700 px-2 py-1 rounded-lg text-xs font-medium"
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="pt-2">
                    <button className="w-full bg-gray-600 text-white font-semibold py-3 px-6 rounded-xl hover:bg-gray-700 transition-colors duration-300">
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
            Application Spécifique ?
          </h3>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Nos ingénieurs pneumatiques conçoivent des solutions sur-mesure 
            pour tous types d'applications industrielles.
          </p>
          <button className="bg-gray-600 text-white font-bold px-12 py-5 rounded-full hover:bg-gray-700 transition-colors duration-300 whitespace-nowrap">
            <i className="ri-customer-service-line mr-3"></i>
            Étude Personnalisée
          </button>
        </div>
      </div>
    </section>
  );
};
