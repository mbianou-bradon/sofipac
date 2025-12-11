import React, { useState } from 'react';

export const ProductsSection: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState(0);

  const products = [
    {
      title: 'Automates Programmables',
      description: 'Contrôleurs logiques programmables (PLC) pour l\'automatisation de vos processus industriels.',
      icon: 'ri-cpu-line',
      image: 'https://readdy.ai/api/search-image?query=programmable%20logic%20controller%20PLC%20industrial%20automation%20control%20unit%20sophisticated%20electronic%20device%20with%20multiple%20input%20output%20modules%20professional%20industrial%20equipment%20clean%20background&width=500&height=400&seq=plc-automates&orientation=landscape',
      features: ['Programmation ladder', 'Communication Ethernet', 'Modules E/S étendus', 'Interface graphique'],
      brands: ['Siemens', 'Schneider Electric', 'Omron', 'ABB']
    },
    {
      title: 'Capteurs Industriels',
      description: 'Large gamme de capteurs pour la détection, mesure et contrôle de vos installations.',
      icon: 'ri-radar-line',
      image: 'https://readdy.ai/api/search-image?query=industrial%20sensors%20proximity%20sensors%20photoelectric%20sensors%20pressure%20sensors%20temperature%20sensors%20organized%20professional%20display%20modern%20automation%20components%20clean%20background&width=500&height=400&seq=capteurs-industriels&orientation=landscape',
      features: ['Capteurs de proximité', 'Cellules photoélectriques', 'Capteurs inductifs', 'Détection ultrasonique'],
      brands: ['IFM', 'Leuze', 'Sick', 'Pepperl+Fuchs']
    },
    {
      title: 'Interfaces Homme-Machine',
      description: 'IHM tactiles et écrans de supervision pour le contrôle et la visualisation.',
      icon: 'ri-computer-line',
      image: 'https://readdy.ai/api/search-image?query=human%20machine%20interface%20HMI%20touchscreen%20industrial%20control%20panel%20modern%20display%20with%20control%20buttons%20professional%20automation%20interface%20clean%20technological%20background&width=500&height=400&seq=ihm-interface&orientation=landscape',
      features: ['Écrans tactiles', 'Supervision SCADA', 'Alarmes intégrées', 'Communication réseau'],
      brands: ['Siemens', 'Schneider Electric', 'Omron', 'Beijer']
    },
    {
      title: 'Régulateurs de Température',
      description: 'Contrôleurs précis pour la régulation thermique de vos processus.',
      icon: 'ri-temp-hot-line',
      image: 'https://readdy.ai/api/search-image?query=temperature%20controller%20industrial%20regulation%20device%20digital%20display%20control%20panel%20thermal%20management%20equipment%20professional%20industrial%20automation%20component%20clean%20background&width=500&height=400&seq=regulateurs-temp&orientation=landscape',
      features: ['Régulation PID', 'Alarmes configurables', 'Communication série', 'Affichage numérique'],
      brands: ['Omron', 'Watlow', 'Eurotherm', 'Yokogawa']
    },
    {
      title: 'Sondes & Thermocouples',
      description: 'Instruments de mesure de température haute précision pour tous environnements.',
      icon: 'ri-thermometer-line',
      image: 'https://readdy.ai/api/search-image?query=temperature%20probes%20thermocouples%20industrial%20measurement%20sensors%20stainless%20steel%20temperature%20sensing%20devices%20professional%20measurement%20equipment%20organized%20display%20clean%20background&width=500&height=400&seq=sondes-thermocouples&orientation=landscape',
      features: ['Haute précision', 'Résistance chimique', 'Large plage température', 'Montage flexible'],
      brands: ['Endress+Hauser', 'WIKA', 'Pyromation', 'Temperaturmesstechnik']
    }
  ];

  const brands = [
    { name: 'IFM', logo: 'ri-building-line' },
    { name: 'Leuze', logo: 'ri-building-2-line' },
    { name: 'Endress+Hauser', logo: 'ri-building-3-line' },
    { name: 'Sick', logo: 'ri-building-4-line' },
    { name: 'Omron', logo: 'ri-home-office-line' },
    { name: 'Siemens', logo: 'ri-community-line' },
    { name: 'Pepperl+Fuchs', logo: 'ri-government-line' }
  ];

  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4">
            GAMME PRODUITS
          </div>
          <h2 className="text-5xl font-black text-gray-900 leading-tight mb-6">
            Solutions d'Automatisme Complètes
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Plus de 15 000 références d'équipements d'automatisme industriel 
            des plus grandes marques mondiales.
          </p>
        </div>

        {/* Product Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {products.map((product, index) => (
            <button
              key={index}
              onClick={() => setSelectedProduct(index)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 whitespace-nowrap ${
                selectedProduct === index
                  ? 'bg-amber-900 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              <i className={`${product.icon} mr-2`}></i>
              {product.title}
            </button>
          ))}
        </div>

        {/* Selected Product Details */}
        <div className="bg-stone-50 rounded-3xl p-12 mb-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div>
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={products[selectedProduct].image}
                  alt={products[selectedProduct].title}
                  className="w-full h-96 object-cover object-center hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Content */}
            <div className="space-y-8">
              <div>
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-amber-900 rounded-2xl flex items-center justify-center">
                    <i className={`${products[selectedProduct].icon} text-2xl text-white`}></i>
                  </div>
                  <h3 className="text-3xl font-black text-gray-900">
                    {products[selectedProduct].title}
                  </h3>
                </div>

                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  {products[selectedProduct].description}
                </p>
              </div>

              {/* Features */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-4">
                  Caractéristiques principales
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  {products[selectedProduct].features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <i className="ri-check-line text-amber-900 font-bold"></i>
                      <span className="text-gray-700 font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Brands */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-4">
                  Marques disponibles
                </h4>
                <div className="flex flex-wrap gap-3">
                  {products[selectedProduct].brands.map((brand, index) => (
                    <span
                      key={index}
                      className="bg-white text-gray-700 px-4 py-2 rounded-full text-sm font-medium border"
                    >
                      {brand}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="pt-4">
                <button className="bg-amber-900 text-white font-bold px-8 py-4 rounded-full hover:bg-amber-800 transition-colors duration-300 whitespace-nowrap">
                  <i className="ri-shopping-cart-line mr-2"></i>
                  Demander un devis pour ce produit
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Partner Brands */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-12">
            Nos Marques Partenaires en Automatisme
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8">
            {brands.map((brand, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 group"
              >
                <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center">
                  <i className={`${brand.logo} text-3xl text-gray-600 group-hover:text-amber-900 transition-colors duration-300`}></i>
                </div>
                <div className="text-sm font-bold text-gray-900">
                  {brand.name}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notice commande personnalisée - Automatisme */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl p-8 border border-blue-200">
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
              <i className="ri-settings-3-line text-2xl text-blue-600"></i>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-black text-gray-900 mb-3">
                Besoin d'un composant d'automatisme spécifique ?
              </h3>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                SOFIPAC travaille avec tous les grands fabricants d'automatisme industriel : 
                <strong>Schneider Electric, Siemens, ABB, Omron, Mitsubishi, Allen-Bradley</strong> et bien d'autres. 
                Nous pouvons sourcer n'importe quelle référence d'automatisme pour vos projets.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2 text-gray-600">
                  <i className="ri-time-line text-blue-600"></i>
                  <span className="font-medium">Livraison express : 7-15 jours</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <i className="ri-tools-line text-blue-600"></i>
                  <span className="font-medium">Support technique inclus</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <i className="ri-medal-line text-blue-600"></i>
                  <span className="font-medium">Produits certifiés d'origine</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <i className="ri-customer-service-line text-blue-600"></i>
                  <span className="font-medium">Programmation & mise en service</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="inline-flex items-center bg-blue-600 text-white font-bold px-6 py-3 rounded-full hover:bg-blue-700 transition-colors duration-300 whitespace-nowrap">
                  <i className="ri-phone-line mr-2"></i>
                  +237 233 43 35 18
                </button>
                <button className="inline-flex items-center border-2 border-blue-600 text-blue-600 font-bold px-6 py-3 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 whitespace-nowrap">
                  <i className="ri-mail-send-line mr-2"></i>
                  Envoyer votre cahier des charges
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
