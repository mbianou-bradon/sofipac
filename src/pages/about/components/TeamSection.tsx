
import React from 'react';

export const TeamSection: React.FC = () => {
  const teamStats = [
    {
      icon: 'ri-graduation-cap-line',
      number: '15+',
      label: 'Ingénieurs',
      description: 'Spécialisés dans différents domaines techniques'
    },
    {
      icon: 'ri-user-settings-line',
      number: '25+',
      label: 'Technico-commerciaux',
      description: 'Pour vous accompagner dans vos projets'
    },
    {
      icon: 'ri-tools-line',
      number: '10+',
      label: 'Techniciens',
      description: 'Experts en installation et maintenance'
    },
    {
      icon: 'ri-customer-service-2-line',
      number: '8+',
      label: 'Service client',
      description: 'Dédiés à votre satisfaction'
    }
  ];

  const expertiseAreas = [
    {
      title: 'Automatisme & Électricité',
      description: 'Nos ingénieurs maîtrisent les technologies les plus avancées en automatisme industriel et installations électriques.',
      icon: 'ri-cpu-line'
    },
    {
      title: 'Instrumentation & Mesure',
      description: 'Expertise pointue en instruments de mesure, capteurs et systèmes de contrôle de processus industriels.',
      icon: 'ri-dashboard-line'
    },
    {
      title: 'Hydraulique & Pneumatique',
      description: 'Spécialistes des systèmes hydrauliques et pneumatiques pour tous types d\'applications industrielles.',
      icon: 'ri-drop-line'
    },
    {
      title: 'Froid & Climatisation',
      description: 'Techniciens certifiés en systèmes de réfrigération et climatisation adaptés au climat tropical.',
      icon: 'ri-temp-cold-line'
    }
  ];

  return (
    <section className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4">
            NOTRE ÉQUIPE
          </div>
          <h2 className="text-5xl font-black text-gray-900 leading-tight">
            L'Expertise Humaine au Cœur de Nos Succès
          </h2>
          <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
            Une équipe pluridisciplinaire d'experts passionnés, formés aux dernières technologies 
            et dédiés à la réussite de vos projets industriels.
          </p>
        </div>

        {/* Team Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {teamStats.map((stat, index) => (
            <div 
              key={index}
              className="bg-white rounded-3xl p-8 text-center shadow-sm hover:shadow-lg transition-all duration-300"
            >
              <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <i className={`${stat.icon} text-3xl text-amber-900`}></i>
              </div>
              <div className="text-4xl font-black text-gray-900 mb-2">
                {stat.number}
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                {stat.label}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Team Image & Values */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div>
            <div className="rounded-3xl overflow-hidden shadow-xl">
              <img
                src="https://readdy.ai/api/search-image?query=diverse%20african%20engineering%20team%20meeting%20in%20modern%20conference%20room%20professional%20industrial%20company%20brainstorming%20session%20technical%20discussions%20sophisticated%20office%20environment%20collaborative%20teamwork&width=600&height=500&seq=sofipac-team-meeting&orientation=landscape"
                alt="Équipe SOFIPAC en réunion"
                className="w-full h-96 object-cover object-center"
              />
            </div>
          </div>
          <div className="space-y-8">
            <div>
              <h3 className="text-3xl font-black text-gray-900 mb-6">
                Une Équipe Unie Par La Passion De L'Excellence
              </h3>
              <p className="text-gray-600 leading-relaxed text-lg mb-6">
                Chez SOFIPAC, nous croyons que la réussite repose sur les hommes et les femmes 
                qui composent notre équipe. Chaque membre apporte son expertise unique pour 
                créer des solutions industrielles d'exception.
              </p>
              <p className="text-gray-600 leading-relaxed text-lg">
                Nos collaborateurs bénéficient de formations régulières aux dernières technologies 
                et maintiennent des relations privilégiées avec nos partenaires internationaux.
              </p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 bg-amber-900 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <i className="ri-check-line text-white text-sm"></i>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Formation Continue</h4>
                  <p className="text-gray-600 text-sm">Mise à jour régulière des compétences techniques</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 bg-amber-900 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <i className="ri-check-line text-white text-sm"></i>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Certifications Internationales</h4>
                  <p className="text-gray-600 text-sm">Reconnaissance par nos partenaires manufacturiers</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-6 h-6 bg-amber-900 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <i className="ri-check-line text-white text-sm"></i>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Expérience Terrain</h4>
                  <p className="text-gray-600 text-sm">Connaissance approfondie des défis industriels locaux</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Expertise Areas */}
        <div>
          <div className="text-center mb-16">
            <h3 className="text-4xl font-black text-gray-900 mb-4">
              Nos Domaines d'Expertise
            </h3>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Des spécialistes formés et certifiés dans chaque domaine technique
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {expertiseAreas.map((area, index) => (
              <div 
                key={index}
                className="bg-white rounded-3xl p-8 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start space-x-6">
                  <div className="w-16 h-16 bg-amber-900 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <i className={`${area.icon} text-2xl text-white`}></i>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-3">
                      {area.title}
                    </h4>
                    <p className="text-gray-600 leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
