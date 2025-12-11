
import React from 'react';

export const SectorsSection: React.FC = () => {
  const sectors = [
    {
      title: 'Industrie Agro-alimentaire',
      description: 'Automatisation des lignes de production, contrôle qualité, traçabilité alimentaire.',
      icon: 'ri-restaurant-line',
      image: 'https://readdy.ai/api/search-image?query=modern%20food%20processing%20facility%20automated%20production%20line%20industrial%20food%20manufacturing%20equipment%20clean%20hygienic%20environment%20conveyor%20systems%20packaging%20automation&width=400&height=300&seq=agro-alimentaire&orientation=landscape',
      applications: ['Lignes d\'embouteillage', 'Contrôle poids/étiquetage', 'Pasteurisation', 'Conditionnement'],
      color: 'emerald'
    },
    {
      title: 'Industrie Textile',
      description: 'Contrôle des métiers à tisser, gestion des stocks, automatisation de la teinture.',
      icon: 'ri-shirt-line',
      image: 'https://readdy.ai/api/search-image?query=textile%20manufacturing%20facility%20automated%20weaving%20machines%20industrial%20textile%20production%20equipment%20modern%20factory%20floor%20organized%20machinery&width=400&height=300&seq=textile-industrie&orientation=landscape',
      applications: ['Métiers automatiques', 'Teinture contrôlée', 'Bobinage', 'Contrôle qualité'],
      color: 'blue'
    },
    {
      title: 'Industrie Chimique',
      description: 'Process de fabrication sécurisés, contrôle des réactions, dosage précis.',
      icon: 'ri-test-tube-line',
      image: 'https://readdy.ai/api/search-image?query=chemical%20manufacturing%20plant%20automated%20process%20control%20industrial%20chemical%20equipment%20safety%20systems%20pipelines%20control%20room&width=400&height=300&seq=chimique-industrie&orientation=landscape',
      applications: ['Réacteurs contrôlés', 'Dosage automatique', 'Sécurité process', 'Distillation'],
      color: 'purple'
    },
    {
      title: 'Énergie & Utilities',
      description: 'Gestion des réseaux électriques, stations de pompage, traitement des eaux.',
      icon: 'ri-lightning-line',
      image: 'https://readdy.ai/api/search-image?query=power%20generation%20facility%20electrical%20control%20systems%20energy%20management%20equipment%20industrial%20power%20plant%20automated%20systems%20control%20panels&width=400&height=300&seq=energie-utilities&orientation=landscape',
      applications: ['Supervision SCADA', 'Stations de pompage', 'Réseaux électriques', 'Traitement eaux'],
      color: 'yellow'
    },
    {
      title: 'Métallurgie',
      description: 'Fours industriels, laminoirs, contrôle des alliages, manutention automatisée.',
      icon: 'ri-hammer-line',
      image: 'https://readdy.ai/api/search-image?query=metallurgy%20industrial%20facility%20steel%20production%20automated%20furnaces%20rolling%20mills%20metal%20processing%20equipment%20heavy%20industry%20machinery&width=400&height=300&seq=metallurgie-industrie&orientation=landscape',
      applications: ['Fours automatiques', 'Laminoirs', 'Contrôle alliages', 'Manutention'],
      color: 'red'
    },
    {
      title: 'Cimenterie & BTP',
      description: 'Broyage, mélange, cuisson, ensachage automatisé, contrôle qualité ciment.',
      icon: 'ri-building-line',
      image: 'https://readdy.ai/api/search-image?query=cement%20manufacturing%20facility%20automated%20cement%20production%20equipment%20industrial%20concrete%20plant%20conveyor%20systems%20storage%20silos&width=400&height=300&seq=cimenterie-btp&orientation=landscape',
      applications: ['Broyage automatique', 'Fours rotatifs', 'Ensachage', 'Contrôle qualité'],
      color: 'stone'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; accent: string }> = {
      emerald: { bg: 'bg-emerald-50', text: 'text-emerald-900', accent: 'bg-emerald-500' },
      blue: { bg: 'bg-blue-50', text: 'text-blue-900', accent: 'bg-blue-500' },
      purple: { bg: 'bg-purple-50', text: 'text-purple-900', accent: 'bg-purple-500' },
      yellow: { bg: 'bg-yellow-50', text: 'text-yellow-900', accent: 'bg-yellow-500' },
      red: { bg: 'bg-red-50', text: 'text-red-900', accent: 'bg-red-500' },
      stone: { bg: 'bg-stone-50', text: 'text-stone-900', accent: 'bg-stone-500' }
    };
    return colors[color] || colors.emerald;
  };

  return (
    <section id="sectors" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4">
            SECTEURS D'APPLICATION
          </div>
          <h2 className="text-5xl font-black text-gray-900 leading-tight mb-6">
            Industries & Domaines d'Expertise
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            SOFIPAC intervient dans tous les secteurs industriels avec des solutions 
            d'automatisme adaptées aux spécificités de chaque métier.
          </p>
        </div>

        {/* Sectors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sectors.map((sector, index) => {
            const colorClasses = getColorClasses(sector.color);
            return (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group border"
              >
                {/* Image */}
                <div className="h-48 overflow-hidden">
                  <img
                    src={sector.image}
                    alt={sector.title}
                    className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-8">
                  {/* Icon & Title */}
                  <div className="flex items-center space-x-4 mb-4">
                    <div className={`w-12 h-12 ${colorClasses.bg} rounded-xl flex items-center justify-center`}>
                      <i className={`${sector.icon} text-xl ${colorClasses.text}`}></i>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-amber-900 transition-colors duration-300">
                      {sector.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {sector.description}
                  </p>

                  {/* Applications */}
                  <div className="space-y-2 mb-6">
                    <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wide">
                      Applications typiques
                    </h4>
                    <div className="space-y-2">
                      {sector.applications.map((app, appIndex) => (
                        <div key={appIndex} className="flex items-center space-x-2">
                          <div className={`w-2 h-2 ${colorClasses.accent} rounded-full`}></div>
                          <span className="text-sm text-gray-700">{app}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <button className="w-full bg-gray-50 text-gray-900 font-semibold py-3 px-4 rounded-xl hover:bg-amber-900 hover:text-white transition-colors duration-300 whitespace-nowrap">
                    <i className="ri-arrow-right-line mr-2"></i>
                    Voir nos solutions
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <div className="bg-stone-50 rounded-3xl p-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Votre Secteur n'est pas Listé ?
            </h3>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Nos ingénieurs étudient chaque projet sur mesure. Contactez-nous pour discuter 
              de vos besoins spécifiques en automatisation industrielle.
            </p>
            <button className="bg-amber-900 text-white font-bold px-10 py-4 rounded-full hover:bg-amber-800 transition-colors duration-300 whitespace-nowrap">
              <i className="ri-customer-service-2-line mr-2"></i>
              Consultation personnalisée
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
