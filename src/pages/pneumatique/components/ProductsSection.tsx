import React, { useState } from 'react';

export const ProductsSection: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState(0);

  const products = [
    {
      name: 'Compresseurs',
      description: 'Compresseurs à vis, à pistons et centrifuges pour production d\'air comprimé',
      icon: 'ri-cpu-line',
      image: 'https://readdy.ai/api/search-image?query=industrial%20air%20compressors%20screw%20compressors%20piston%20compressors%20professional%20compressed%20air%20equipment%20manufacturing%20facility%20clean%20industrial%20photography&width=600&height=400&seq=pneumatique-compresseurs&orientation=landscape',
      features: ['Débit 50-5000 m³/h', 'Pression 7-13 bar', 'Variateurs intégrés', 'Sécheurs incorporés'],
      applications: ['Centrales d\'air', 'Ateliers mécaniques', 'Lignes de production', 'Applications médicales'],
      brands: ['Atlas Copco', 'Ingersoll Rand', 'Kaeser', 'CompAir']
    },
    {
      name: 'Vérins Pneumatiques',
      description: 'Vérins ISO, compacts, rotatifs et sans tige pour toutes applications d\'automation',
      icon: 'ri-arrow-up-down-line',
      image: 'https://readdy.ai/api/search-image?query=pneumatic%20cylinders%20industrial%20actuators%20ISO%20cylinders%20compact%20cylinders%20rotary%20actuators%20automation%20equipment%20professional%20photography&width=600&height=400&seq=pneumatique-verins&orientation=landscape',
      features: ['Ø 12-320 mm', 'Courses 10-2000 mm', 'Vitesses 0.1-2 m/s', 'Détection magnétique'],
      applications: ['Automation industrielle', 'Emballage', 'Manutention', 'Robotique'],
      brands: ['Festo', 'SMC', 'Parker', 'Aventics']
    },
    {
      name: 'Distributeurs',
      description: 'Électrovannes, distributeurs manuels et pilotes pour contrôle pneumatique',
      icon: 'ri-shuffle-line',
      image: 'https://readdy.ai/api/search-image?query=pneumatic%20valves%20solenoid%20valves%20directional%20valves%20manual%20valves%20pilot%20valves%20industrial%20automation%20components%20professional%20photography&width=600&height=400&seq=pneumatique-distributeurs&orientation=landscape',
      features: ['2-5 voies', 'Débit 100-10000 Nl/min', 'Tensions 24V DC/AC', 'Connecteurs M12'],
      applications: ['Contrôle séquentiel', 'Systèmes automatisés', 'Machines spéciales', 'Lignes de production'],
      brands: ['Festo', 'SMC', 'Asco', 'Bürkert']
    },
    {
      name: 'Traitement d\'Air',
      description: 'FRL, sécheurs, filtres pour garantir la qualité de l\'air comprimé',
      icon: 'ri-filter-3-line',
      image: 'https://readdy.ai/api/search-image?query=pneumatic%20air%20treatment%20equipment%20FRL%20units%20air%20dryers%20filters%20regulators%20lubricators%20industrial%20air%20preparation%20professional%20photography&width=600&height=400&seq=pneumatique-traitement&orientation=landscape',
      features: ['Filtration 0.01-40 μm', 'Séchage -40°C', 'Régulation 0.5-16 bar', 'Surveillance continue'],
      applications: ['Préparation air', 'Protection équipements', 'Qualité process', 'Environnements critiques'],
      brands: ['Parker', 'Festo', 'SMC', 'Donaldson']
    },
    {
      name: 'Raccords & Flexibles',
      description: 'Raccords instantanés, flexibles spiralés et tubes pour réseaux pneumatiques',
      icon: 'ri-links-line',
      image: 'https://readdy.ai/api/search-image?query=pneumatic%20fittings%20push-in%20fittings%20spiral%20hoses%20pneumatic%20tubing%20industrial%20air%20distribution%20system%20professional%20photography&width=600&height=400&seq=pneumatique-raccords&orientation=landscape',
      features: ['Ø 4-28 mm', 'Pression 16 bar', 'Matériaux FDA', 'Montage instantané'],
      applications: ['Distribution air', 'Connexions machines', 'Réseaux mobiles', 'Applications alimentaires'],
      brands: ['Festo', 'SMC', 'Parker', 'Legris']
    }
  ];

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4">
            GAMME COMPLÈTE
          </div>
          <h2 className="text-5xl font-black text-gray-900 leading-tight">
            Solutions Pneumatiques Intégrées
          </h2>
          <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
            Du compresseur aux actionneurs, nous fournissons tous les composants 
            pour vos systèmes pneumatiques industriels performants et fiables.
          </p>
        </div>

        {/* Product Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {products.map((product, index) => (
            <button
              key={index}
              onClick={() => setSelectedProduct(index)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 whitespace-nowrap ${
                selectedProduct === index
                  ? 'bg-gray-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 shadow-sm'
              }`}
            >
              <i className={`${product.icon} mr-2`}></i>
              {product.name}
            </button>
          ))}
        </div>

        {/* Selected Product Details */}
        <div className="bg-white rounded-3xl p-12 shadow-lg">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="order-2 lg:order-1">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={products[selectedProduct].image}
                  alt={products[selectedProduct].name}
                  className="w-full h-96 object-cover object-center hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2 space-y-8">
              <div>
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gray-600 rounded-2xl flex items-center justify-center">
                    <i className={`${products[selectedProduct].icon} text-2xl text-white`}></i>
                  </div>
                  <h3 className="text-3xl font-black text-gray-900">
                    {products[selectedProduct].name}
                  </h3>
                </div>

                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  {products[selectedProduct].description}
                </p>
              </div>

              {/* Features */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-4">
                  Caractéristiques Techniques
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {products[selectedProduct].features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center">
                      <div className="w-2 h-2 bg-gray-600 rounded-full mr-3"></div>
                      <span className="text-gray-700 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Applications */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-4">
                  Applications Types
                </h4>
                <div className="flex flex-wrap gap-2">
                  {products[selectedProduct].applications.map((app, appIndex) => (
                    <span
                      key={appIndex}
                      className="bg-gray-50 text-gray-700 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              {/* Brands */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-4">
                  Marques Partenaires
                </h4>
                <div className="flex flex-wrap gap-3">
                  {products[selectedProduct].brands.map((brand, brandIndex) => (
                    <span
                      key={brandIndex}
                      className="bg-gray-100 text-gray-700 px-4 py-2 rounded-full text-sm font-medium"
                    >
                      {brand}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="pt-4">
                <button className="bg-gray-600 text-white font-bold px-8 py-4 rounded-full hover:bg-gray-700 transition-colors duration-300 whitespace-nowrap">
                  <i className="ri-calculator-line mr-2"></i>
                  Calculer ma Configuration
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Notice commande personnalisée - Pneumatique */}
        <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-3xl p-8 border border-indigo-200">
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0">
              <i className="ri-gas-station-line text-2xl text-indigo-600"></i>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-black text-gray-900 mb-3">
                À la recherche d'un composant pneumatique spécialisé ?
              </h3>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                SOFIPAC distribue les meilleures marques pneumatiques : 
                <strong>Festo, SMC Corporation, Parker Pneumatics, Norgren, Aventics (Emerson), Camozzi</strong> et bien d'autres. 
                Nous pouvons fournir n'importe quel composant pneumatique pour vos automatismes.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2 text-gray-600">
                  <i className="ri-time-line text-indigo-600"></i>
                  <span className="font-medium">Livraison rapide : 7-15 jours</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <i className="ri-settings-4-line text-indigo-600"></i>
                  <span className="font-medium">Configuration sur mesure</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <i className="ri-checkbox-circle-line text-indigo-600"></i>
                  <span className="font-medium">Tests qualité inclus</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <i className="ri-book-open-line text-indigo-600"></i>
                  <span className="font-medium">Formation utilisateur</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="inline-flex items-center bg-indigo-600 text-white font-bold px-6 py-3 rounded-full hover:bg-indigo-700 transition-colors duration-300 whitespace-nowrap">
                  <i className="ri-phone-line mr-2"></i>
                  Nous contacter
                </button>
                <button className="inline-flex items-center border-2 border-indigo-600 text-indigo-600 font-bold px-6 py-3 rounded-full hover:bg-indigo-600 hover:text-white transition-all duration-300 whitespace-nowrap">
                  <i className="ri-file-text-line mr-2"></i>
                  Demande de référence
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
