
import React from 'react';

export const LocationsSection: React.FC = () => {
  const locations = [
    {
      city: 'Douala - Siège Social',
      description: 'Notre siège social et principal centre de distribution',
      address: '1344 Boulevard Général LECLERC\nB.P.: 3724 Akwa - Douala\nCameroun',
      phone: '+237 233 43 35 18 / +237 696 91 18 65',
      email: 'info@sofipacsarl.com',
      website: 'www.sofipacsarl.com',
      image: 'https://readdy.ai/api/search-image?query=modern%20industrial%20facility%20in%20douala%20cameroon%20professional%20building%20entrance%20african%20industrial%20complex%20clean%20organized%20exterior%20sophisticated%20warehouse%20distribution%20center&width=500&height=400&seq=location-douala&orientation=landscape',
      services: [
        'Centre de distribution principal',
        'Atelier de maintenance',
        'Équipe commerciale',
        'Service après-vente'
      ]
    },
    {
      city: 'Garoua - Agence',
      description: 'Notre antenne pour le Nord Cameroun et la région',
      address: 'Yelwa en face de la pharmacie Jade\nGaroua, Cameroun',
      phone: '+237 222 27 15 82 / +237 674 48 54 52 / +237 696 15 71 89',
      email: 'info@sofipacsarl.com',
      website: 'www.sofipacsarl.com',
      image: 'https://readdy.ai/api/search-image?query=industrial%20facility%20garoua%20northern%20cameroon%20regional%20distribution%20center%20modern%20warehouse%20building%20african%20industrial%20development%20clean%20professional%20architecture&width=500&height=400&seq=location-garoua&orientation=landscape',
      services: [
        'Distribution régionale',
        'Support technique local',
        'Logistique Nord Cameroun',
        'Relations clientèle'
      ]
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4">
            NOS IMPLANTATIONS
          </div>
          <h2 className="text-5xl font-black text-gray-900 leading-tight">
            Présents Où Vous Êtes
          </h2>
          <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
            Deux sites stratégiques pour couvrir l'ensemble de l'Afrique centrale 
            et vous offrir un service de proximité optimal.
          </p>
        </div>

        {/* Locations */}
        <div className="grid lg:grid-cols-2 gap-16">
          {locations.map((location, index) => (
            <div key={index} className="group">
              {/* Image */}
              <div className="relative mb-8 rounded-3xl overflow-hidden shadow-xl">
                <img
                  src={location.image}
                  alt={`SOFIPAC ${location.city}`}
                  className="w-full h-80 object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-3xl font-black">{location.city}</h3>
                  <p className="text-white/90 mt-2">{location.description}</p>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-8">
                {/* Contact Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-3">
                      ADRESSE
                    </h4>
                    <p className="text-gray-700 leading-relaxed whitespace-pre-line">
                      {location.address}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-3">
                      CONTACT
                    </h4>
                    <div className="space-y-2">
                      <p className="text-gray-700 text-sm leading-relaxed">{location.phone}</p>
                      <p className="text-gray-700">{location.email}</p>
                      <p className="text-gray-600 text-sm">{location.website}</p>
                    </div>
                  </div>
                </div>

                {/* Services */}
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-gray-500 mb-4">
                    SERVICES DISPONIBLES
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {location.services.map((service, serviceIndex) => (
                      <div key={serviceIndex} className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-amber-900 rounded-full flex-shrink-0"></div>
                        <span className="text-gray-700 text-sm">{service}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Map Section */}
        <div className="mt-24">
          <div className="bg-stone-50 rounded-3xl p-12">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Notre Couverture Géographique
              </h3>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Stratégiquement positionnés pour servir l'ensemble du Cameroun et des pays limitrophes
              </p>
            </div>

            {/* Embedded Map */}
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d254825.7168796032!2d9.568272!3d4.0510665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x10613bdf49e9de25%3A0x9867b0e6d5b55fca!2sDouala%2C%20Cameroun!5e0!3m2!1sfr!2sfr!4v1703234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localisation SOFIPAC"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
