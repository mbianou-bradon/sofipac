
import React from 'react';

export const SectorsSection: React.FC = () => {
  const sectors = [
    {
      title: 'Industrie Pharmaceutique',
      icon: 'ri-heart-pulse-line',
      description: 'Salles blanches, armoires ATEX et systèmes de sécurité',
      applications: ['Zones classifiées', 'Contrôle environnemental', 'Traçabilité énergétique'],
      image: 'https://readdy.ai/api/search-image?query=Clean%20pharmaceutical%20manufacturing%20facility%20with%20advanced%20electrical%20control%20systems%20and%20sterile%20environment%20professional%20industrial%20photography&width=400&height=300&seq=pharma-elect&orientation=landscape'
    },
    {
      title: 'Agroalimentaire',
      icon: 'ri-restaurant-line',
      description: 'Installations IP65/IP67 et respect HACCP',
      applications: ['Lignes de production', 'Chambres froides', 'Systèmes de lavage'],
      image: 'https://readdy.ai/api/search-image?query=Modern%20food%20processing%20plant%20with%20stainless%20steel%20electrical%20installations%20and%20hygiene%20compliant%20control%20panels%20professional%20industrial%20photography&width=400&height=300&seq=agro-elect&orientation=landscape'
    },
    {
      title: 'Automobile & Transport',
      icon: 'ri-car-line',
      description: 'Chaînes de montage et robotique industrielle',
      applications: ['Postes de soudage', 'Convoyeurs automatisés', 'Contrôle qualité'],
      image: 'https://readdy.ai/api/search-image?query=Automotive%20assembly%20line%20with%20sophisticated%20electrical%20control%20systems%20and%20industrial%20robots%20modern%20manufacturing%20facility&width=400&height=300&seq=auto-elect&orientation=landscape'
    },
    {
      title: 'Chimie & Pétrochimie',
      icon: 'ri-flask-line',
      description: 'Équipements antidéflagrants et zones ATEX',
      applications: ['Zones explosibles', 'Contrôle de process', 'Sécurité intrinsèque'],
      image: 'https://readdy.ai/api/search-image?query=Chemical%20processing%20plant%20with%20explosion-proof%20electrical%20equipment%20and%20ATEX%20compliant%20control%20systems%20industrial%20safety&width=400&height=300&seq=chimie-elect&orientation=landscape'
    },
    {
      title: 'Énergie & Utilities',
      icon: 'ri-lightning-line',
      description: 'Postes HT/BT et systèmes de distribution',
      applications: ['Transformateurs', 'Cellules MT', 'Supervision SCADA'],
      image: 'https://readdy.ai/api/search-image?query=Electrical%20substation%20with%20high%20voltage%20transformers%20and%20modern%20control%20room%20sophisticated%20power%20distribution%20systems&width=400&height=300&seq=energy-elect&orientation=landscape'
    },
    {
      title: 'Métallurgie & Sidérurgie',
      icon: 'ri-hammer-line',
      description: 'Fours électriques et systèmes haute intensité',
      applications: ['Fours à arc', 'Laminoirs', 'Manutention lourde'],
      image: 'https://readdy.ai/api/search-image?query=Steel%20manufacturing%20plant%20with%20heavy%20duty%20electrical%20installations%20arc%20furnaces%20and%20high%20current%20control%20systems%20industrial%20metallurgy&width=400&height=300&seq=metal-elect&orientation=landscape'
    }
  ];

  return (
    <section className="py-20 bg-gray-50" id="secteurs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-yellow-100 rounded-full mb-6">
            <i className="ri-building-line text-yellow-600 mr-2"></i>
            <span className="text-yellow-800 font-medium">Secteurs d'Application</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Industries
            <span className="text-yellow-600"> Spécialisées</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Notre expertise électrique s'adapte aux exigences spécifiques de chaque secteur industriel. 
            Découvrez nos réalisations et savoir-faire métier.
          </p>
        </div>

        {/* Grille des secteurs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sectors.map((sector, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:-translate-y-2 group"
            >
              {/* Image */}
              <div className="h-48 overflow-hidden">
                <img
                  src={sector.image}
                  alt={sector.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* Contenu */}
              <div className="p-6">
                {/* Icône et titre */}
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mr-4 group-hover:bg-yellow-500 transition-colors duration-300">
                    <i className={`${sector.icon} text-xl text-yellow-600 group-hover:text-white`}></i>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {sector.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {sector.description}
                </p>

                {/* Applications */}
                <div className="space-y-2 mb-6">
                  {sector.applications.map((app, appIndex) => (
                    <div key={appIndex} className="flex items-center text-sm text-gray-600">
                      <i className="ri-check-line text-yellow-600 mr-2"></i>
                      <span>{app}</span>
                    </div>
                  ))}
                </div>

                {/* Bouton */}
                <button className="w-full px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-yellow-500 hover:text-white transition-all duration-300 font-medium whitespace-nowrap">
                  <i className="ri-eye-line mr-2"></i>
                  Voir nos réalisations
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Statistiques sectorielles */}
        <div className="mt-20 bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Notre Impact Sectoriel
            </h3>
            <p className="text-gray-600">
              Quelques chiffres clés de nos interventions électriques par secteur
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-600 mb-2">850+</div>
              <div className="text-sm text-gray-600">Armoires Livrées</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-600 mb-2">2.5GW</div>
              <div className="text-sm text-gray-600">Puissance Installée</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-600 mb-2">99.7%</div>
              <div className="text-sm text-gray-600">Taux de Conformité</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-600 mb-2">24h</div>
              <div className="text-sm text-gray-600">SAV Réactif</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
