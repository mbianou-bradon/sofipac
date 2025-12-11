
import React, { useState } from 'react';

export const CategoriesSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState(0);

  const categories = [
    {
      title: 'Automatisme Industriel',
      description: 'Automates programmables, interfaces homme-machine, variateurs de vitesse, capteurs industriels',
      icon: 'ri-cpu-line',
      products: '15 000+ références',
      image: 'https://readdy.ai/api/search-image?query=industrial%20automation%20control%20panel%20with%20PLC%20programmable%20logic%20controller%20HMI%20human%20machine%20interface%20sophisticated%20electrical%20components%20organized%20professional%20layout%20modern%20technology&width=500&height=400&seq=cat-automatisme&orientation=landscape',
      brands: ['Schneider Electric', 'Siemens', 'ABB', 'Omron']
    },
    {
      title: 'Électricité Industrielle',
      description: 'Disjoncteurs, contacteurs, relais, armoires électriques, câblage et protection',
      icon: 'ri-flashlight-line',
      products: '25 000+ références',
      image: 'https://readdy.ai/api/search-image?query=industrial%20electrical%20equipment%20circuit%20breakers%20contactors%20relays%20electrical%20panels%20professional%20electrical%20components%20organized%20display%20modern%20electrical%20systems&width=500&height=400&seq=cat-electricite&orientation=landscape',
      brands: ['Legrand', 'Schneider', 'Hager', 'Moeller']
    },
    {
      title: 'Instrumentation & Mesure',
      description: 'Capteurs de pression, température, débit, analyseurs, transmetteurs',
      icon: 'ri-dashboard-line',
      products: '20 000+ références',
      image: 'https://readdy.ai/api/search-image?query=precision%20industrial%20measurement%20instruments%20pressure%20sensors%20temperature%20transmitters%20flow%20meters%20sophisticated%20monitoring%20equipment%20professional%20instrumentation%20display&width=500&height=400&seq=cat-instrumentation&orientation=landscape',
      brands: ['Endress+Hauser', 'WIKA', 'Krohne', 'Vega']
    },
    {
      title: 'Hydraulique & Pneumatique',
      description: 'Pompes, vérins, distributeurs, filtres, raccords et accessoires',
      icon: 'ri-drop-line',
      products: '18 000+ références',
      image: 'https://readdy.ai/api/search-image?query=hydraulic%20and%20pneumatic%20components%20pumps%20cylinders%20valves%20distributors%20organized%20industrial%20equipment%20professional%20display%20modern%20fluid%20power%20systems&width=500&height=400&seq=cat-hydraulique&orientation=landscape',
      brands: ['Parker', 'Festo', 'Bosch Rexroth', 'Aventics']
    },
    {
      title: 'Robinetterie Industrielle',
      description: 'Vannes, robinets, raccords, clapets, régulateurs de pression',
      icon: 'ri-settings-4-line',
      products: '12 000+ références',
      image: 'https://readdy.ai/api/search-image?query=industrial%20valves%20and%20fittings%20stainless%20steel%20ball%20valves%20gate%20valves%20pressure%20regulators%20professional%20piping%20components%20organized%20display&width=500&height=400&seq=cat-robinetterie&orientation=landscape',
      brands: ['Danfoss', 'Spirax Sarco', 'KSB', 'Pentair']
    },
    {
      title: 'Traitement d\'Eau',
      description: 'Filtres, pompes doseuses, analyseurs, systèmes de purification',
      icon: 'ri-water-flash-line',
      products: '8 000+ références',
      image: 'https://readdy.ai/api/search-image?query=water%20treatment%20equipment%20filtration%20systems%20dosing%20pumps%20water%20purification%20components%20professional%20water%20treatment%20facility%20organized%20industrial%20equipment&width=500&height=400&seq=cat-traitement-eau&orientation=landscape',
      brands: ['Grundfos', 'Pentair', 'Culligan', 'Prominent']
    }
  ];

  return (
    <section id="categories" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4">
            NOS CATÉGORIES
          </div>
          <h2 className="text-5xl font-black text-gray-900 leading-tight">
            Explorez Nos Domaines d'Expertise
          </h2>
          <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
            Des milliers de références dans chaque catégorie pour répondre 
            à tous vos besoins industriels spécifiques.
          </p>
        </div>

        {/* Categories Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category, index) => (
            <button
              key={index}
              onClick={() => setSelectedCategory(index)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 whitespace-nowrap ${
                selectedCategory === index
                  ? 'bg-amber-900 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 shadow-sm'
              }`}
            >
              <i className={`${category.icon} mr-2`}></i>
              {category.title}
            </button>
          ))}
        </div>

        {/* Selected Category Details */}
        <div className="bg-white rounded-3xl p-12 shadow-lg">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="order-2 lg:order-1">
              <div className="rounded-2xl overflow-hidden shadow-xl">
                <img
                  src={categories[selectedCategory].image}
                  alt={categories[selectedCategory].title}
                  className="w-full h-96 object-cover object-center hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2 space-y-8">
              <div>
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-16 h-16 bg-amber-900 rounded-2xl flex items-center justify-center">
                    <i className={`${categories[selectedCategory].icon} text-2xl text-white`}></i>
                  </div>
                  <div>
                    <h3 className="text-3xl font-black text-gray-900">
                      {categories[selectedCategory].title}
                    </h3>
                    <p className="text-amber-900 font-bold">
                      {categories[selectedCategory].products}
                    </p>
                  </div>
                </div>

                <p className="text-gray-600 text-lg leading-relaxed">
                  {categories[selectedCategory].description}
                </p>
              </div>

              {/* Brands */}
              <div>
                <h4 className="text-lg font-bold text-gray-900 mb-4">
                  Marques Partenaires
                </h4>
                <div className="flex flex-wrap gap-3">
                  {categories[selectedCategory].brands.map((brand, brandIndex) => (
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
                <button className="bg-amber-900 text-white font-bold px-8 py-4 rounded-full hover:bg-amber-800 transition-colors duration-300 whitespace-nowrap">
                  <i className="ri-search-line mr-2"></i>
                  Explorer cette catégorie
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
