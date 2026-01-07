import React from 'react';

export const LocationsSection: React.FC = () => {
  const locations = [
    {
      name: 'Siège social - Douala',
      address: 'Boulevard de la Liberté, Douala, Cameroun',
      phone: '+237 690 40 42 74',
      email: 'info@sofipacsarl.com',
      hours: 'Lun-Ven: 8h00 - 17h00',
      services: ['Vente', 'Support technique', 'Formation'],
      mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3981.2!2d9.7!3d4.05!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNMKwMDMnMDAuMCJOIDnCsDQyJzAwLjAiRQ!5e0!3m2!1sfr!2scm!4v1609459200000!5m2!1sfr!2scm'
    },
    {
      name: 'Bureau régional - Garoua',
      address: 'Avenue Ahmadou Ahidjo, Garoua, Cameroun',
      phone: '+237 696 15 71 89',
      email: 'sofipacsarl@gmail.com',
      hours: 'Lun-Ven: 8h00 - 17h00',
      services: ['Vente', 'Support technique'],
      mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3925.5!2d13.4!3d9.3!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwMTgnMDAuMCJOIDEzwrAyNCcwMC4wIkU!5e0!3m2!1sfr!2scm!4v1609459200000!5m2!1sfr!2scm'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-black text-gray-900 mb-4">
            Nos bureaux
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Deux implantations stratégiques pour vous accompagner partout au Cameroun
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {locations.map((location, index) => (
            <div key={index} className="bg-gray-50 rounded-2xl overflow-hidden shadow-lg">
              {/* Map */}
              <div className="h-64 bg-gray-300">
                <iframe
                  src={location.mapEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Carte ${location.name}`}
                ></iframe>
              </div>

              {/* Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{location.name}</h3>
                
                <div className="space-y-4 mb-6">
                  <div className="flex items-start space-x-3">
                    <i className="ri-map-pin-line text-amber-600 text-xl mt-1"></i>
                    <p className="text-gray-600">{location.address}</p>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <i className="ri-phone-line text-amber-600 text-xl"></i>
                    <p className="text-gray-600">{location.phone}</p>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <i className="ri-mail-line text-amber-600 text-xl"></i>
                    <p className="text-gray-600">{location.email}</p>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <i className="ri-time-line text-amber-600 text-xl"></i>
                    <p className="text-gray-600">{location.hours}</p>
                  </div>
                </div>

                {/* Services */}
                <div>
                  <h4 className="text-lg font-bold text-gray-900 mb-3">Services disponibles</h4>
                  <div className="flex flex-wrap gap-2">
                    {location.services.map((service, serviceIndex) => (
                      <span 
                        key={serviceIndex}
                        className="px-3 py-1 bg-amber-100 text-amber-800 text-sm font-medium rounded-full"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-16">
          <div className="bg-amber-50 rounded-2xl p-8 lg:p-12">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Besoin d'une visite sur site ?
            </h3>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Nos ingénieurs se déplacent dans toute l'Afrique centrale pour étudier vos projets et vous accompagner
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="tel:+237684092277"
                className="inline-flex items-center justify-center px-8 py-4 bg-amber-900 text-white font-bold rounded-full hover:bg-amber-800 transition-colors duration-300"
              >
                <i className="ri-phone-line mr-3"></i>
                Appeler maintenant
              </a>
              <a 
                href="https://wa.me/237690404274"
                className="inline-flex items-center justify-center px-8 py-4 bg-green-600 text-white font-bold rounded-full hover:bg-green-700 transition-colors duration-300"
              >
                <i className="ri-whatsapp-line mr-3"></i>
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};