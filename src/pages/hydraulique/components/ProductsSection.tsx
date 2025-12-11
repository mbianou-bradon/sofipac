import React, { useState } from 'react';

export const ProductsSection: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState(0);

  const products = [
    {
      name: 'Pompes Hydrauliques',
      description: 'Pompes à engrenages, à palettes et à pistons pour toutes applications industrielles',
      icon: 'ri-water-flash-line',
      image: 'https://readdy.ai/api/search-image?query=industrial%20hydraulic%20pumps%20high%20pressure%20gear%20pumps%20piston%20pumps%20professional%20industrial%20equipment%20stainless%20steel%20construction%20clean%20background&width=600&height=400&seq=hydraulique-pompes&orientation=landscape',
      features: ['Débits 1-500 L/min', 'Pression jusqu\'à 350 bar', 'Rendement > 90%', 'Versions explosion-proof'],
      applications: ['Presses hydrauliques', 'Systèmes de levage', 'Machines-outils', 'Equipements mobiles'],
      brands: ['Parker', 'Bosch Rexroth', 'Eaton', 'Danfoss']
    },
    {
      name: 'Vérins Hydrauliques',
      description: 'Vérins simple et double effet, télescopiques, rotatifs pour tous types d\'applications',
      icon: 'ri-arrow-up-down-line',
      image: 'https://readdy.ai/api/search-image?query=hydraulic%20cylinders%20industrial%20actuators%20double%20acting%20single%20acting%20telescopic%20cylinders%20heavy%20duty%20construction%20professional%20equipment%20photography&width=600&height=400&seq=hydraulique-verins&orientation=landscape',
      features: ['Ø 20-500 mm', 'Courses jusqu\'à 10m', 'Force 1-1000 kN', 'Joints haute performance'],
      applications: ['Machines de production', 'Equipements BTP', 'Systèmes de manutention', 'Presses industrielles'],
      brands: ['Parker', 'Bosch Rexroth', 'Eaton', 'Hydac']
    },
    {
      name: 'Distributeurs',
      description: 'Distributeurs proportionnels, servo-distributeurs, clapets pour contrôle de débit',
      icon: 'ri-shuffle-line',
      image: 'https://readdy.ai/api/search-image?query=hydraulic%20distributors%20proportional%20valves%20servo%20valves%20industrial%20flow%20control%20equipment%20precision%20hydraulic%20components%20professional%20photography&width=600&height=400&seq=hydraulique-distributeurs&orientation=landscape',
      features: ['2-8 voies', 'Débit 10-1000 L/min', 'Contrôle électronique', 'Précision ±0.1%'],
      applications: ['Automation industrielle', 'Machines CNC', 'Robotique hydraulique', 'Systèmes mobiles'],
      brands: ['Moog', 'Parker', 'Bosch Rexroth', 'Atos']
    },
    {
      name: 'Filtration Hydraulique',
      description: 'Filtres aspiration, retour, haute pression pour maintenir la propreté du fluide',
      icon: 'ri-filter-line',
      image: 'https://readdy.ai/api/search-image?query=hydraulic%20filtration%20systems%20industrial%20filters%20high%20pressure%20filters%20return%20line%20filters%20professional%20filtration%20equipment%20clean%20industrial%20photography&width=600&height=400&seq=hydraulique-filtration&orientation=landscape',
      features: ['Filtration 3-25 μm', 'Pression 350 bar', 'Indicateurs colmatage', 'Éléments remplaçables'],
      applications: ['Systèmes hydrauliques', 'Machines-outils', 'Equipements mobiles', 'Centrales hydrauliques'],
      brands: ['Parker', 'Hydac', 'Pall', 'Mahle']
    },
    {
      name: 'Servo-valves',
      description: 'Servo-valves haute précision pour applications critiques et systèmes asservis',
      icon: 'ri-settings-4-line',
      image: 'https://readdy.ai/api/search-image?query=hydraulic%20servo%20valves%20high%20precision%20control%20valves%20industrial%20automation%20components%20sophisticated%20hydraulic%20control%20equipment%20professional%20photography&width=600&height=400&seq=hydraulique-servovalves&orientation=landscape',
      features: ['Réponse < 5 ms', 'Précision ±0.05%', 'Contrôle numérique', 'Compensation température'],
      applications: ['Machines d\'essai', 'Simulateurs', 'Presses de forge', 'Systèmes aéronautiques'],
      brands: ['Moog', 'Parker', 'Atos', 'Bosch Rexroth']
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
            Solutions Hydrauliques Professionnelles
          </h2>
          <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
            De la pompe hydraulique aux systèmes complets, nous fournissons tous les composants 
            pour vos applications industrielles les plus exigeantes.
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
                  ? 'bg-blue-600 text-white shadow-lg'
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
                  <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center">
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
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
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
                      className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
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
                <button className="bg-blue-600 text-white font-bold px-8 py-4 rounded-full hover:bg-blue-700 transition-colors duration-300 whitespace-nowrap">
                  <i className="ri-calculator-line mr-2"></i>
                  Dimensionner ma Solution
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Notice commande personnalisée - Hydraulique */}
        <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-3xl p-8 border border-cyan-200">
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center flex-shrink-0">
              <i className="ri-drop-line text-2xl text-cyan-600"></i>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-black text-gray-900 mb-3">
                Recherchez un composant hydraulique particulier ?
              </h3>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                SOFIPAC est partenaire des plus grandes marques hydrauliques : 
                <strong>Bosch Rexroth, Parker Hannifin, Eaton Vickers, Danfoss, Hydac, Atos</strong> et de nombreux autres fabricants. 
                Nous approvisionnons toutes les références hydrauliques pour vos installations industrielles.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2 text-gray-600">
                  <i className="ri-time-line text-cyan-600"></i>
                  <span className="font-medium">Approvisionnement : 7-15 jours</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <i className="ri-tools-line text-cyan-600"></i>
                  <span className="font-medium">Installation & maintenance</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <i className="ri-test-tube-line text-cyan-600"></i>
                  <span className="font-medium">Tests de pression inclus</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <i className="ri-file-list-3-line text-cyan-600"></i>
                  <span className="font-medium">Documentation complète</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="inline-flex items-center bg-cyan-600 text-white font-bold px-6 py-3 rounded-full hover:bg-cyan-700 transition-colors duration-300 whitespace-nowrap">
                  <i className="ri-phone-line mr-2"></i>
                  Contacter nos experts
                </button>
                <button className="inline-flex items-center border-2 border-cyan-600 text-cyan-600 font-bold px-6 py-3 rounded-full hover:bg-cyan-600 hover:text-white transition-all duration-300 whitespace-nowrap">
                  <i className="ri-calculator-line mr-2"></i>
                  Calcul dimensionnement
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
