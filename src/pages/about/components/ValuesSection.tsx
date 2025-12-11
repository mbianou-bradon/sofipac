
import React from 'react';

export const ValuesSection: React.FC = () => {
  const values = [
    {
      icon: 'ri-customer-service-2-line',
      title: 'Écoute Client',
      description: 'Nous plaçons les besoins de nos clients au cœur de nos préoccupations, en proposant des solutions sur mesure adaptées à leurs défis spécifiques.',
      color: 'bg-blue-50 text-blue-600'
    },
    {
      icon: 'ri-timer-flash-line',
      title: 'Réactivité',
      description: 'Notre équipe s\'engage à répondre rapidement à vos demandes et à livrer vos commandes dans les meilleurs délais.',
      color: 'bg-green-50 text-green-600'
    },
    {
      icon: 'ri-24-hours-line',
      title: 'Disponibilité',
      description: 'Nos experts techniques sont disponibles pour vous accompagner à chaque étape de vos projets industriels.',
      color: 'bg-purple-50 text-purple-600'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Respect des Engagements',
      description: 'Nous respectons scrupuleusement nos engagements en termes de qualité, délais et service après-vente.',
      color: 'bg-amber-50 text-amber-600'
    }
  ];

  const missions = [
    {
      title: 'Notre Mission',
      description: 'Fournir des solutions industrielles complètes et innovantes pour accompagner le développement économique de l\'Afrique centrale.',
      icon: 'ri-target-line'
    },
    {
      title: 'Notre Vision',
      description: 'Devenir le distributeur de référence en Afrique centrale, reconnu pour notre expertise technique et la qualité de notre service.',
      icon: 'ri-eye-line'
    }
  ];

  return (
    <section className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-8">
        {/* Mission & Vision */}
        <div className="mb-20">
          <div className="grid lg:grid-cols-2 gap-12">
            {missions.map((mission, index) => (
              <div key={index} className="bg-white rounded-3xl p-10 shadow-sm">
                <div className="flex items-start space-x-6">
                  <div className="w-16 h-16 bg-amber-900 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <i className={`${mission.icon} text-2xl text-white`}></i>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      {mission.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed text-lg">
                      {mission.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div>
          <div className="text-center mb-16">
            <div className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4">
              NOS VALEURS
            </div>
            <h2 className="text-5xl font-black text-gray-900 leading-tight">
              Ce Qui Nous Guide
            </h2>
            <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
              Nos valeurs fondamentales façonnent notre approche et garantissent 
              l'excellence de notre service à chaque interaction.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                className="bg-white rounded-3xl p-10 shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <div className="space-y-6">
                  <div className={`w-20 h-20 rounded-2xl flex items-center justify-center ${value.color}`}>
                    <i className={`${value.icon} text-3xl`}></i>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900">
                    {value.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
