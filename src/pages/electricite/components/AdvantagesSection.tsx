
import React from 'react';

export const AdvantagesSection: React.FC = () => {
  const advantages = [
    {
      icon: 'ri-shield-check-line',
      title: 'Sécurité Maximale',
      description: 'Conformité NFC 15-100 et normes CE',
      metric: '100%',
      unit: 'Conformité'
    },
    {
      icon: 'ri-time-line',
      title: 'Disponibilité Continue',
      description: 'Systèmes redondants et maintenance préventive',
      metric: '99.9%',
      unit: 'Uptime'
    },
    {
      icon: 'ri-flashlight-line',
      title: 'Efficacité Énergétique',
      description: 'Optimisation consommation et facteur de puissance',
      metric: '-30%',
      unit: 'Consommation'
    },
    {
      icon: 'ri-speed-line',
      title: 'Installation Rapide',
      description: 'Pré-câblage en atelier et mise en service express',
      metric: '48h',
      unit: 'Délai moyen'
    },
    {
      icon: 'ri-tools-line',
      title: 'Maintenance Simplifiée',
      description: 'Diagnostic à distance et télémaintenance',
      metric: '24/7',
      unit: 'Support'
    },
    {
      icon: 'ri-shield-star-line',
      title: 'Garantie Étendue',
      description: 'Couverture complète équipements et main d\'œuvre',
      metric: '5 ans',
      unit: 'Garantie'
    }
  ];

  return (
    <section className="py-20 bg-white" id="avantages">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-yellow-100 rounded-full mb-6">
            <i className="ri-award-line text-yellow-600 mr-2"></i>
            <span className="text-yellow-800 font-medium">Avantages Compétitifs</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Pourquoi Choisir Notre
            <span className="text-yellow-600"> Expertise Électrique</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Notre expertise technique et notre approche méthodique garantissent des installations 
            électriques fiables, sécurisées et performantes pour votre industrie.
          </p>
        </div>

        {/* Grille des avantages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((advantage, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-8 hover:shadow-lg transition-all duration-300 hover:transform hover:scale-105 group"
            >
              {/* Icône */}
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-6 group-hover:bg-yellow-500 transition-colors duration-300">
                <i className={`${advantage.icon} text-2xl text-yellow-600 group-hover:text-white`}></i>
              </div>

              {/* Contenu */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {advantage.title}
              </h3>
              <p className="text-gray-600 mb-4 leading-relaxed">
                {advantage.description}
              </p>

              {/* Métrique */}
              <div className="flex items-baseline">
                <span className="text-3xl font-bold text-yellow-600">
                  {advantage.metric}
                </span>
                <span className="text-sm text-gray-500 ml-2">
                  {advantage.unit}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Section témoignage */}
        <div className="mt-20 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-2xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-2/3 mb-6 md:mb-0">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-500 mr-3">
                  {[...Array(5)].map((_, i) => (
                    <i key={i} className="ri-star-fill"></i>
                  ))}
                </div>
                <span className="text-gray-600 font-medium">Excellence Certifiée</span>
              </div>
              <blockquote className="text-xl text-gray-800 mb-4 italic">
                "SOFIPAC a modernisé notre installation électrique avec un professionnalisme remarquable. 
                Zéro défaut, respect des délais et une efficacité énergétique améliorée de 35%."
              </blockquote>
              <cite className="text-gray-600 font-medium">
                - Directeur Technique, Groupe Industriel Rhône-Alpes
              </cite>
            </div>
            <div className="md:w-1/3 text-center">
              <img 
                src="https://readdy.ai/api/search-image?query=Professional%20industrial%20electrical%20engineer%20in%20safety%20gear%20inspecting%20modern%20electrical%20control%20panel%20with%20digital%20tablet%20satisfaction%20portrait&width=300&height=300&seq=electricite-testimonial&orientation=squarish"
                alt="Expert électricité industrielle"
                className="w-32 h-32 rounded-full mx-auto object-cover shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
