import React from 'react';

export const ContactInfoSection: React.FC = () => {
  const contactMethods = [
    {
      icon: 'ri-phone-line',
      title: 'Téléphone',
      primary: '+237 684 09 22 77',
      secondary: 'Lun-Ven 8h-17h',
      color: 'amber'
    },
    {
      icon: 'ri-mail-line',
      title: 'Email',
      primary: 'info@sofipacsarl.com',
      secondary: 'Réponse sous 24h',
      color: 'emerald'
    },
    {
      icon: 'ri-whatsapp-line',
      title: 'WhatsApp',
      primary: '+237 690 40 42 74',
      secondary: 'Support technique',
      color: 'green'
    },
    {
      icon: 'ri-map-pin-line',
      title: 'Adresse',
      primary: 'Douala - Cameroun',
      secondary: 'Siège social',
      color: 'red'
    }
  ];

  const services = [
    {
      title: 'Devis gratuit',
      description: 'Étude personnalisée de votre projet',
      icon: 'ri-file-text-line'
    },
    {
      title: 'Conseil technique',
      description: 'Expertise de nos ingénieurs',
      icon: 'ri-user-settings-line'
    },
    {
      title: 'Support 24/7',
      description: 'Assistance technique continue',
      icon: 'ri-customer-service-2-line'
    },
    {
      title: 'Formation',
      description: 'Formation de vos équipes',
      icon: 'ri-graduation-cap-line'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Contact Methods */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-black text-gray-900 mb-4">
              Comment nous joindre
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Plusieurs moyens pour nous contacter selon vos préférences
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactMethods.map((method, index) => (
              <div key={index} className="text-center group">
                <div className={`w-16 h-16 bg-${method.color}-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-${method.color}-200 transition-colors duration-300`}>
                  <i className={`${method.icon} text-2xl text-${method.color}-600`}></i>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{method.title}</h3>
                <p className="text-lg font-medium text-gray-700 mb-1">{method.primary}</p>
                <p className="text-sm text-gray-500">{method.secondary}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-black text-gray-900 mb-4">
              Nos services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Un accompagnement complet pour tous vos projets industriels
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 text-center hover:bg-gray-100 transition-colors duration-300">
                <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <i className={`${service.icon} text-xl text-amber-600`}></i>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};