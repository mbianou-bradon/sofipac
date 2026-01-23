import React from 'react';

export const StatsSection: React.FC = () => {
  const stats = [
    {
      icon: 'ri-package-line',
      number: '15 000+',
      label: 'Commandes traitées',
      description: 'Projets industriels réalisés avec succès'
    },
    {
      icon: 'ri-database-line',
      number: '120 000+',
      label: 'Références livrées',
      description: 'Produits industriels de qualité certifiée'
    },
    {
      icon: 'ri-calendar-line',
      number: '15 ans',
      label: "D'expertise",
      description: 'Au service de l\'industrie en Afrique centrale'
    },
    {
      icon: 'ri-team-line',
      number: '15+',
      label: 'Ingénieurs',
      description: 'Équipe qualifiée et expérimentée'
    }
  ];

  return (
    <section className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="bg-white rounded-3xl p-12 shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              <div className="space-y-6">
                {/* Icon */}
                <div className="w-12 h-12 flex items-center justify-center">
                  <i className={`${stat.icon} text-4xl text-amber-900`}></i>
                </div>
                
                {/* Number */}
                <div className="text-5xl font-black text-gray-900 leading-none">
                  {stat.number}
                </div>
                
                {/* Label */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {stat.label}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {stat.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
