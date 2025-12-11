
import React from 'react';

const SectorsSection = () => {
  const sectors = [
    {
      name: 'Automobile',
      icon: 'ri-car-line',
      projects: 45,
      description: 'Lignes de production, robotisation, contrôle qualité',
      color: 'bg-blue-100 text-blue-600',
      examples: ['Renault Flins', 'PSA Sochaux', 'Michelin Clermont']
    },
    {
      name: 'Agroalimentaire',
      icon: 'ri-restaurant-line',
      projects: 38,
      description: 'Traçabilité, hygiène, automatisation des process',
      color: 'bg-green-100 text-green-600',
      examples: ['Danone Évian', 'Nestlé Noisiel', 'Lactalis Laval']
    },
    {
      name: 'Pharmaceutique',
      icon: 'ri-first-aid-kit-line',
      projects: 29,
      description: 'Salles blanches, validation, conformité FDA/EMA',
      color: 'bg-purple-100 text-purple-600',
      examples: ['Sanofi Lyon', 'Novartis Huningue', 'Boehringer Paris']
    },
    {
      name: 'Pétrochimie',
      icon: 'ri-oil-line',
      projects: 22,
      description: 'Sécurité ATEX, instrumentation, contrôle process',
      color: 'bg-orange-100 text-orange-600',
      examples: ['Total Le Havre', 'Exxon Gravenchon', 'BASF Chalampé']
    },
    {
      name: 'Sidérurgie',
      icon: 'ri-hammer-line',
      projects: 18,
      description: 'Haute température, automation lourde, sécurité',
      color: 'bg-red-100 text-red-600',
      examples: ['ArcelorMittal', 'Aperam Gueugnon', 'Vallourec']
    },
    {
      name: 'Énergie',
      icon: 'ri-flashlight-line',
      projects: 33,
      description: 'Smart grid, énergies renouvelables, distribution',
      color: 'bg-yellow-100 text-yellow-600',
      examples: ['EDF Hydraulique', 'Engie Green', 'RTE France']
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-900 mb-6">
            Secteurs <span className="text-orange-500">d'Expertise</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Notre expérience couvre tous les secteurs industriels majeurs. 
            Chaque domaine a ses spécificités que nous maîtrisons parfaitement.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sectors.map((sector, index) => (
            <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 group">
              <div className="flex items-center justify-between mb-6">
                <div className={`w-16 h-16 ${sector.color} rounded-full flex items-center justify-center`}>
                  <i className={`${sector.icon} text-2xl`}></i>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-black text-gray-900">{sector.projects}</div>
                  <div className="text-sm text-gray-500">projets</div>
                </div>
              </div>

              <h3 className="text-2xl font-black text-gray-900 mb-3">{sector.name}</h3>
              <p className="text-gray-600 mb-6">{sector.description}</p>

              <div className="border-t pt-4">
                <h4 className="font-bold text-gray-900 mb-3">Références clients :</h4>
                <div className="space-y-2">
                  {sector.examples.map((example, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <i className="ri-check-line text-green-500 text-sm"></i>
                      <span className="text-sm text-gray-700">{example}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SectorsSection;
