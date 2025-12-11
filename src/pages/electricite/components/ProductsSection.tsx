import React, { useState } from 'react';

export const ProductsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState(0);

  const categories = [
    {
      id: 'armoires',
      title: 'Armoires Électriques',
      icon: 'ri-dashboard-3-line',
      description: 'Armoires de distribution et de commande',
      products: [
        { name: 'Armoires TGBT', brand: 'Schneider Electric', specs: 'Jusqu\'à 4000A' },
        { name: 'Coffrets de distribution', brand: 'Legrand', specs: '63A à 630A' },
        { name: 'Armoires de commande moteur', brand: 'ABB', specs: 'Protection IP65' },
        { name: 'Tableaux divisionnaires', brand: 'Hager', specs: 'Modulaires 18-72 modules' }
      ]
    },
    {
      id: 'protection',
      title: 'Protection Électrique',
      icon: 'ri-shield-check-line',
      description: 'Disjoncteurs et dispositifs de protection',
      products: [
        { name: 'Disjoncteurs magnétothermiques', brand: 'Schneider Electric', specs: '1A à 6300A' },
        { name: 'Différentiels', brand: 'Legrand', specs: '30mA à 1A sensibilité' },
        { name: 'Parafoudres', brand: 'Citel', specs: 'Classe I, II, III' },
        { name: 'Relais de protection', brand: 'Schneider Electric', specs: 'Surcharge, court-circuit' }
      ]
    },
    {
      id: 'commande',
      title: 'Commande & Contrôle',
      icon: 'ri-settings-3-line',
      description: 'Contacteurs et systèmes de commande',
      products: [
        { name: 'Contacteurs', brand: 'Schneider Electric', specs: '9A à 800A' },
        { name: 'Relais auxiliaires', brand: 'Finder', specs: '2 à 14 contacts' },
        { name: 'Démarreurs progressifs', brand: 'ABB', specs: '3kW à 1000kW' },
        { name: 'Variateurs de vitesse', brand: 'Schneider Electric', specs: '0.18kW à 630kW' }
      ]
    },
    {
      id: 'distribution',
      title: 'Distribution BT',
      icon: 'ri-git-branch-line',
      description: 'Câblage et distribution basse tension',
      products: [
        { name: 'Câbles industriels', brand: 'Nexans', specs: '1.5mm² à 630mm²' },
        { name: 'Goulottes et chemins de câbles', brand: 'Legrand', specs: 'Métalliques et PVC' },
        { name: 'Bornes de connexion', brand: 'Wago', specs: 'Série 221-2273' },
        { name: 'Prises industrielles', brand: 'Legrand', specs: 'IP44 à IP67' }
      ]
    },
    {
      id: 'mesure',
      title: 'Mesure & Surveillance',
      icon: 'ri-line-chart-line',
      description: 'Appareils de mesure électrique',
      products: [
        { name: 'Analyseurs de réseau', brand: 'Schneider Electric', specs: 'PM8000 series' },
        { name: 'Compteurs d\'énergie', brand: 'Socomec', specs: 'Classe 0.5S' },
        { name: 'Transformateurs de courant', brand: 'Schneider Electric', specs: '5A à 6000A' },
        { name: 'Relais de surveillance', brand: 'ABB', specs: 'Tension, fréquence, phase' }
      ]
    }
  ];

  return (
    <section className="py-20 bg-gray-50" id="produits">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-yellow-100 rounded-full mb-6">
            <i className="ri-flashlight-line text-yellow-600 mr-2"></i>
            <span className="text-yellow-800 font-medium">Gamme Électrique Complète</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Solutions Électriques
            <span className="text-yellow-600"> Professionnelles</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez notre gamme complète d\'équipements électriques industriels. 
            De la protection à la distribution, nous équipons vos installations avec les meilleures marques du marché.
          </p>
        </div>

        {/* Navigation des catégories */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, index) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(index)}
              className={`flex items-center px-6 py-3 rounded-full font-medium transition-all duration-300 whitespace-nowrap ${
                activeCategory === index
                  ? 'bg-yellow-500 text-white shadow-lg transform scale-105'
                  : 'bg-white text-gray-700 hover:bg-yellow-50 hover:text-yellow-700 shadow-md'
              }`}
            >
              <i className={`${category.icon} mr-2`}></i>
              {category.title}
            </button>
          ))}
        </div>

        {/* Contenu de la catégorie active */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="flex items-center mb-8">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mr-6">
              <i className={`${categories[activeCategory].icon} text-2xl text-yellow-600`}></i>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {categories[activeCategory].title}
              </h3>
              <p className="text-gray-600 text-lg">
                {categories[activeCategory].description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories[activeCategory].products.map((product, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow duration-300"
              >
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-semibold text-gray-900 text-lg">
                    {product.name}
                  </h4>
                  <span className="text-sm text-yellow-600 bg-yellow-50 px-3 py-1 rounded-full">
                    {product.brand}
                  </span>
                </div>
                <div className="flex items-center text-gray-600">
                  <i className="ri-settings-line mr-2"></i>
                  <span>{product.specs}</span>
                </div>
                <button className="mt-4 text-yellow-600 hover:text-yellow-700 font-medium flex items-center">
                  Voir détails
                  <i className="ri-arrow-right-line ml-1"></i>
                </button>
              </div>
            ))}
          </div>

          {/* Call-to-action */}
          <div className="mt-10 text-center">
            <button className="px-8 py-4 bg-yellow-500 text-white font-semibold rounded-lg hover:bg-yellow-600 transition-colors duration-300 whitespace-nowrap">
              <i className="ri-file-list-3-line mr-2"></i>
              Catalogue Complet Électricité
            </button>
          </div>
        </div>

        {/* Notice commande personnalisée - Électricité */}
        <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-3xl p-8 border border-yellow-200">
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center flex-shrink-0">
              <i className="ri-flashlight-line text-2xl text-yellow-600"></i>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-black text-gray-900 mb-3">
                Besoin d'un équipement électrique industriel spécifique ?
              </h3>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                SOFIPAC collabore avec les leaders mondiaux de l'électrotechnique : 
                <strong>Schneider Electric, Legrand, ABB, Siemens, Hager, General Electric</strong> et de nombreux autres fabricants. 
                Nous sourçons tous vos besoins en équipements électriques industriels.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2 text-gray-600">
                  <i className="ri-time-line text-yellow-600"></i>
                  <span className="font-medium">Approvisionnement : 7-15 jours</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <i className="ri-shield-check-line text-yellow-600"></i>
                  <span className="font-medium">Conformité NFC 15-100</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <i className="ri-tools-line text-yellow-600"></i>
                  <span className="font-medium">Installation & câblage</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <i className="ri-file-shield-line text-yellow-600"></i>
                  <span className="font-medium">Certificats de conformité</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="inline-flex items-center bg-yellow-600 text-white font-bold px-6 py-3 rounded-full hover:bg-yellow-700 transition-colors duration-300 whitespace-nowrap">
                  <i className="ri-phone-line mr-2"></i>
                  Parler à un électricien
                </button>
                <button className="inline-flex items-center border-2 border-yellow-600 text-yellow-600 font-bold px-6 py-3 rounded-full hover:bg-yellow-600 hover:text-white transition-all duration-300 whitespace-nowrap">
                  <i className="ri-file-list-line mr-2"></i>
                  Envoyer votre schéma
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
