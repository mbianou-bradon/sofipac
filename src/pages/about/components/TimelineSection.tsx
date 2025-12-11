
import React from 'react';

export const TimelineSection: React.FC = () => {
  const timelineEvents = [
    {
      year: '2016',
      title: 'Fondation',
      description: 'Création de SOFIPAC à Douala avec une vision claire : devenir le distributeur de référence en fournitures industrielles en Afrique centrale.',
      icon: 'ri-building-line',
      image: 'https://readdy.ai/api/search-image?query=modern%20industrial%20building%20foundation%20ceremony%20african%20entrepreneurs%20business%20establishment%20industrial%20facility%20construction%20professional%20environment&width=400&height=300&seq=timeline-2016&orientation=landscape'
    },
    {
      year: '2018',
      title: 'Expansion Régionale',
      description: 'Ouverture de notre second site à Garoua pour mieux servir le nord du Cameroun et les pays limitrophes.',
      icon: 'ri-map-pin-line',
      image: 'https://readdy.ai/api/search-image?query=industrial%20facility%20expansion%20new%20warehouse%20opening%20regional%20development%20african%20industrial%20complex%20modern%20logistics%20center&width=400&height=300&seq=timeline-2018&orientation=landscape'
    },
    {
      year: '2020',
      title: '10 000+ Commandes',
      description: 'Franchissement du cap des 10 000 commandes traitées, confirmant notre position de leader sur le marché.',
      icon: 'ri-trophy-line',
      image: 'https://readdy.ai/api/search-image?query=industrial%20warehouse%20with%20organized%20inventory%20management%20systems%20modern%20logistics%20automated%20storage%20sophisticated%20equipment%20african%20industrial%20success&width=400&height=300&seq=timeline-2020&orientation=landscape'
    },
    {
      year: '2024',
      title: 'Leader Régional',
      description: 'Plus de 120 000 références livrées et reconnaissance comme partenaire privilégié des plus grandes industries de la région.',
      icon: 'ri-award-line',
      image: 'https://readdy.ai/api/search-image?query=successful%20african%20industrial%20company%20celebration%20modern%20facility%20achievement%20recognition%20professional%20team%20industrial%20leadership%20excellence&width=400&height=300&seq=timeline-2024&orientation=landscape'
    }
  ];

  return (
    <section id="timeline" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4">
            NOTRE PARCOURS
          </div>
          <h2 className="text-5xl font-black text-gray-900 leading-tight">
            Une Croissance Continue
          </h2>
          <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
            Découvrez les étapes clés qui ont façonné SOFIPAC et fait de nous 
            le partenaire industriel de référence en Afrique centrale.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-gray-200 h-full hidden lg:block"></div>

          {/* Timeline Events */}
          <div className="space-y-16 lg:space-y-24">
            {timelineEvents.map((event, index) => (
              <div
                key={index}
                className={`flex flex-col lg:flex-row items-center gap-12 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div className="flex-1 lg:max-w-lg">
                  <div className={`text-${index % 2 === 0 ? 'left' : 'right'} lg:text-${index % 2 === 0 ? 'right' : 'left'}`}>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 bg-amber-900 rounded-full flex items-center justify-center">
                        <i className={`${event.icon} text-2xl text-white`}></i>
                      </div>
                      <div>
                        <div className="text-4xl font-black text-amber-900">{event.year}</div>
                        <h3 className="text-2xl font-bold text-gray-900">{event.title}</h3>
                      </div>
                    </div>
                    <p className="text-gray-600 leading-relaxed text-lg">
                      {event.description}
                    </p>
                  </div>
                </div>

                {/* Timeline Node */}
                <div className="relative z-10 hidden lg:block">
                  <div className="w-6 h-6 bg-amber-900 rounded-full border-4 border-white shadow-lg"></div>
                </div>

                {/* Image */}
                <div className="flex-1 lg:max-w-lg">
                  <div className="rounded-2xl overflow-hidden shadow-xl">
                    <img
                      src={event.image}
                      alt={`SOFIPAC ${event.year} - ${event.title}`}
                      className="w-full h-80 object-cover object-center hover:scale-105 transition-transform duration-500"
                    />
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
