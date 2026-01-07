import React, { Suspense } from 'react';
import { Navigation } from '../../components/feature/Navigation';
import { Footer } from '../../components/feature/Footer';
import { Link } from 'react-router-dom';

export default function HydrauliquePneumatiquePage() {
  const services = [
    {
      category: 'Hydraulique',
      icon: 'ri-drop-line',
      color: 'blue',
      items: [
        'Conception de circuits hydrauliques',
        'Installation de centrales hydrauliques',
        'Maintenance préventive et curative',
        'Dépannage d\'urgence 24/7',
        'Réparation de pompes et moteurs',
        'Remplacement de vérins hydrauliques'
      ]
    },
    {
      category: 'Pneumatique',
      icon: 'ri-gas-station-line',
      color: 'green',
      items: [
        'Conception de réseaux pneumatiques',
        'Installation de compresseurs',
        'Maintenance d\'équipements pneumatiques',
        'Optimisation de consommation d\'air',
        'Détection et réparation de fuites',
        'Installation de sécheurs d\'air'
      ]
    }
  ];

  const products = [
    {
      name: 'Pompe Grundfos CR',
      category: 'Hydraulique',
      description: 'Pompe centrifuge multicellulaire verticale haute performance',
      image: 'https://readdy.ai/api/search-image?query=grundfos%20CR%20centrifugal%20pump%20vertical%20multistage%20high%20performance%20industrial%20pump%20stainless%20steel%20professional%20product%20photography%20clean%20background&width=400&height=400&seq=prod-grundfos-cr-hp&orientation=squarish',
      features: ['Débit 1-40 m³/h', 'Hauteur 150m', 'Rendement élevé'],
      brand: 'Grundfos'
    },
    {
      name: 'Vérin Festo DSBC-32',
      category: 'Pneumatique',
      description: 'Vérin pneumatique compact double effet ISO 21287',
      image: 'https://readdy.ai/api/search-image?query=festo%20DSBC-32%20pneumatic%20cylinder%20compact%20double%20acting%20ISO%2021287%20industrial%20automation%20component%20professional%20product%20photography%20clean%20background&width=400&height=400&seq=prod-festo-cylinder-hp&orientation=squarish',
      features: ['Ø32mm', 'Course 25-500mm', 'Pression 12 bar'],
      brand: 'Festo'
    },
    {
      name: 'Distributeur Parker D1VW',
      category: 'Hydraulique',
      description: 'Électrodistributeur 4/3 proportionnel servo',
      image: 'https://readdy.ai/api/search-image?query=parker%20D1VW%20servo%20valve%204%2F3%20proportional%20electrohydraulic%20directional%20valve%20professional%20product%20photography%20clean%20background&width=400&height=400&seq=prod-parker-d1vw-hp&orientation=squarish',
      features: ['4/3 voies', 'Proportionnel', 'Débit 40 L/min'],
      brand: 'Parker'
    },
    {
      name: 'Distributeur SMC VQC1000',
      category: 'Pneumatique',
      description: 'Électrovanne 5/2 monostable pour commande pneumatique',
      image: 'https://readdy.ai/api/search-image?query=SMC%20VQC1000%20solenoid%20valve%205%2F2%20monostable%20pneumatic%20control%20industrial%20valve%20professional%20product%20photography%20clean%20background&width=400&height=400&seq=prod-smc-valve-hp&orientation=squarish',
      features: ['5/2 voies', '24V DC', 'Raccord G1/8'],
      brand: 'SMC'
    },
    {
      name: 'Filtre Hydac 0160D',
      category: 'Hydraulique',
      description: 'Élément filtrant return filter 10µm',
      image: 'https://readdy.ai/api/search-image?query=hydac%200160D%20filter%20element%20return%20filter%2010%20micron%20hydraulic%20filtration%20professional%20product%20photography%20clean%20background&width=400&height=400&seq=prod-hydac-0160d-hp&orientation=squarish',
      features: ['10µm', 'Débit 160 L/min', 'βx≥200'],
      brand: 'Hydac'
    },
    {
      name: 'FRL Aventics AS3',
      category: 'Pneumatique',
      description: 'Groupe de conditionnement air comprimé 3 éléments',
      image: 'https://readdy.ai/api/search-image?query=aventics%20AS3%20FRL%20filter%20regulator%20lubricator%20compressed%20air%20treatment%20industrial%20pneumatic%20component%20professional%20product%20photography%20clean%20background&width=400&height=400&seq=prod-aventics-frl-hp&orientation=squarish',
      features: ['Débit 1800 l/min', 'Pression 16 bar', 'Filtration 5μm'],
      brand: 'Aventics'
    }
  ];

  const sectors = [
    {
      name: 'Agroalimentaire',
      icon: 'ri-plant-line',
      description: 'Systèmes hydrauliques et pneumatiques pour lignes de production alimentaire'
    },
    {
      name: 'Industrie Minière',
      icon: 'ri-hammer-line',
      description: 'Équipements haute pression pour extraction et traitement minéral'
    },
    {
      name: 'Bâtiment & TP',
      icon: 'ri-building-line',
      description: 'Solutions hydrauliques pour engins de chantier et équipements lourds'
    },
    {
      name: 'Énergie',
      icon: 'ri-flashlight-line',
      description: 'Systèmes de contrôle hydraulique pour centrales et installations'
    }
  ];

  return (
    <>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="text-lg">Chargement...</div></div>}>
        <Navigation />
      </Suspense>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-cyan-800 to-teal-900"></div>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url("https://readdy.ai/api/search-image?query=modern%20industrial%20hydraulic%20pneumatic%20system%20factory%20equipment%20pipes%20valves%20cylinders%20compressors%20professional%20industrial%20facility%20high-tech%20manufacturing&width=1920&height=1080&seq=hydraulique-pneumatique-hero&orientation=landscape")',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-8">
          <div className="text-center text-white">
            <div className="inline-block bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full mb-6">
              <span className="text-sm font-bold">💧 Hydraulique & Pneumatique</span>
            </div>
            <h1 className="text-6xl font-black mb-6 leading-tight">
              Solutions Hydrauliques<br />& Pneumatiques Complètes
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto leading-relaxed">
              Conception, installation et maintenance de systèmes hydrauliques et pneumatiques 
              pour tous types d'industries. Expertise technique et service de qualité.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact">
                <button className="bg-white text-blue-900 font-bold px-8 py-4 rounded-full hover:bg-gray-100 transition-all duration-300 shadow-lg whitespace-nowrap">
                  <i className="ri-phone-line mr-2"></i>
                  Demander un devis
                </button>
              </Link>
              <Link to="/catalogue">
                <button className="bg-transparent border-2 border-white text-white font-bold px-8 py-4 rounded-full hover:bg-white/10 transition-all duration-300 whitespace-nowrap">
                  <i className="ri-book-line mr-2"></i>
                  Voir nos produits
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-6">
              Nos Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Solutions complètes pour vos systèmes hydrauliques et pneumatiques
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="bg-white rounded-3xl p-10 hover:shadow-2xl transition-all duration-300"
              >
                <div className={`w-20 h-20 bg-${service.color}-100 rounded-2xl flex items-center justify-center mb-6`}>
                  <i className={`${service.icon} text-4xl text-${service.color}-600`}></i>
                </div>
                <h3 className="text-3xl font-black text-gray-900 mb-6">
                  {service.category}
                </h3>
                <ul className="space-y-4">
                  {service.items.map((item, idx) => (
                    <li key={idx} className="flex items-start">
                      <div className="w-6 h-6 bg-amber-900 rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                        <i className="ri-check-line text-white text-sm"></i>
                      </div>
                      <span className="text-gray-700 text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-6">
              Produits & Équipements
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Large gamme de composants hydrauliques et pneumatiques de marques reconnues
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" data-product-shop>
            {products.map((product, index) => (
              <div 
                key={index}
                className="bg-stone-50 rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300 group"
              >
                <div className="aspect-square bg-white m-4 rounded-2xl overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-6 pt-0">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className={`inline-block ${product.category === 'Hydraulique' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'} text-xs font-bold px-2 py-1 rounded-full`}>
                        {product.category}
                      </span>
                      <span className="text-xs text-gray-500 font-medium">
                        {product.brand}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 leading-tight">
                      {product.name}
                    </h3>

                    <p className="text-gray-600 text-sm leading-relaxed">
                      {product.description}
                    </p>

                    <div>
                      <ul className="space-y-1">
                        {product.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                            <div className="w-1 h-1 bg-amber-900 rounded-full mr-2 flex-shrink-0"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-gray-200">
                      <Link to="/contact">
                        <button className="w-full bg-amber-900 text-white font-semibold px-4 py-2 rounded-full text-sm hover:bg-amber-800 transition-colors duration-300 whitespace-nowrap">
                          <i className="ri-shopping-cart-line mr-2"></i>
                          Commander
                        </button>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sectors Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-6">
              Secteurs d'Application
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nos solutions hydrauliques et pneumatiques pour tous les secteurs industriels
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sectors.map((sector, index) => (
              <div 
                key={index}
                className="bg-white rounded-3xl p-8 text-center hover:shadow-xl transition-all duration-300"
              >
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <i className={`${sector.icon} text-4xl text-blue-600`}></i>
                </div>
                <h3 className="text-xl font-black text-gray-900 mb-3">
                  {sector.name}
                </h3>
                <p className="text-gray-600 text-sm">
                  {sector.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-cyan-800">
        <div className="max-w-5xl mx-auto px-8 text-center">
          <h2 className="text-5xl font-black text-white mb-6">
            Besoin d'une Solution sur Mesure ?
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Nos ingénieurs sont à votre disposition pour concevoir et installer 
            le système hydraulique ou pneumatique adapté à vos besoins spécifiques.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <button className="bg-white text-blue-900 font-bold px-10 py-4 rounded-full hover:bg-gray-100 transition-all duration-300 shadow-lg whitespace-nowrap">
                <i className="ri-phone-line mr-2"></i>
                Contactez nos experts
              </button>
            </Link>
            <Link to="/realisations">
              <button className="bg-transparent border-2 border-white text-white font-bold px-10 py-4 rounded-full hover:bg-white/10 transition-all duration-300 whitespace-nowrap">
                <i className="ri-eye-line mr-2"></i>
                Voir nos réalisations
              </button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
