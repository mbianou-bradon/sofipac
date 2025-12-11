
import React from 'react';

export const ExpertisesSection: React.FC = () => {
  const expertises = [
    {
      icon: 'ri-cpu-line',
      title: 'Automatisme Industriel',
      description: 'Solutions d\'automatisation complètes pour optimiser vos processus industriels et améliorer la productivité.'
    },
    {
      icon: 'ri-drop-line',
      title: 'Hydraulique & Pneumatique',
      description: 'Systèmes hydrauliques et pneumatiques performants pour tous vos besoins en transmission de puissance.'
    },
    {
      icon: 'ri-flashlight-line',
      title: 'Électricité Industrielle',
      description: 'Installations électriques industrielles conformes aux normes, de la conception à la maintenance.'
    },
    {
      icon: 'ri-dashboard-line',
      title: 'Instrumentation & Mesure',
      description: 'Instruments de mesure précis et fiables pour le contrôle de vos processus industriels.'
    },
    {
      icon: 'ri-settings-4-line',
      title: 'Robinetterie Industrielle',
      description: 'Large gamme de vannes et robinets industriels pour tous types d\'applications et fluides.'
    },
    {
      icon: 'ri-water-flash-line',
      title: 'Traitement d\'Eau',
      description: 'Solutions complètes de traitement et purification d\'eau pour l\'industrie et les collectivités.'
    },
    {
      icon: 'ri-direction-line',
      title: 'Guidage & Transmission',
      description: 'Systèmes de guidage linéaire et transmission mécanique pour vos machines industrielles.'
    },
    {
      icon: 'ri-hammer-line',
      title: 'Outillage Professionnel',
      description: 'Outillage spécialisé et pièces de rechange pour maintenance et réparation industrielle.'
    },
    {
      icon: 'ri-camera-line',
      title: 'Vidéosurveillance',
      description: 'Systèmes de vidéosurveillance et contrôle d\'accès pour sécuriser vos installations.'
    },
    {
      icon: 'ri-temp-cold-line',
      title: 'Froid & Climatisation',
      description: 'Solutions de climatisation et réfrigération industrielle adaptées au climat tropical.'
    },
    {
      icon: 'ri-sun-line',
      title: 'Énergie Solaire',
      description: 'Systèmes photovoltaïques et solutions énergétiques durables pour réduire vos coûts.'
    },
    {
      icon: 'ri-tools-line',
      title: 'Prestations Techniques',
      description: 'Services d\'installation, maintenance et dépannage par nos équipes d\'experts qualifiés.'
    }
  ];

  return (
    <section id="expertises" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div className="mb-20">
          <div className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4">
            NOS DOMAINES
          </div>
          <h2 className="text-6xl font-black text-gray-900 leading-tight max-w-3xl">
            <div>Expertise Industrielle</div>
            <div className="text-gray-600">Complète &amp; Certifiée</div>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {expertises.map((expertise, index) => (
            <div 
              key={index}
              className="bg-gray-50 rounded-2xl p-10 hover:bg-white hover:shadow-lg transition-all duration-300 group"
            >
              <div className="space-y-6">
                {/* Icon */}
                <div className="w-10 h-10 flex items-center justify-center">
                  <i className={`${expertise.icon} text-3xl text-gray-900 group-hover:text-amber-900 transition-colors duration-300`}></i>
                </div>
                
                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 leading-tight">
                  {expertise.title}
                </h3>
                
                {/* Description */}
                <p className="text-gray-600 leading-relaxed text-sm">
                  {expertise.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
