import React from 'react';
import { Button } from '../../../components/base/Button';

export const DownloadSection: React.FC = () => {

  const downloadCatalogue = () => {
    const link = document.createElement('a');
    link.href = '/catalogue-2025.pdf';
    link.download = 'SOFIPAC-Catalogue-2025.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const catalogueFeatures = [
    {
      icon: 'ri-book-open-line',
      title: 'Catalogue Complet 2025',
      description: '600 pages de références techniques détaillées'
    },
    {
      icon: 'ri-price-tag-3-line',
      title: 'Tarifs Actualisés',
      description: 'Prix publics et conditions commerciales'
    },
    {
      icon: 'ri-search-line',
      title: 'Index Détaillé',
      description: 'Recherche rapide par marque et référence'
    },
    {
      icon: 'ri-tools-line',
      title: 'Fiches Techniques',
      description: 'Spécifications complètes de chaque produit'
    }
  ];

  const downloadOptions = [
    {
      title: 'Version PDF Complète',
      size: '45 MB',
      icon: 'ri-file-pdf-line',
      description: 'Catalogue intégral avec toutes les références',
      type: 'Téléchargement direct'
    },
    {
      title: 'Version Interactive',
      size: 'En ligne',
      icon: 'ri-global-line',
      description: 'Consultation en ligne avec moteur de recherche',
      type: 'Accès web'
    },
    {
      title: 'Catalogue par Domaine',
      size: '5-8 MB',
      icon: 'ri-folder-line',
      description: 'Versions spécialisées par secteur d\'activité',
      type: 'Téléchargements séparés'
    }
  ];

  return (
    <section className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-8">

        {/* Header */}
        <div className="text-center mb-20">
          <div className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4">
            TÉLÉCHARGEMENTS
          </div>
          <h2 className="text-5xl font-black text-gray-900 leading-tight">
            Accédez à Notre Documentation
          </h2>
          <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
            Téléchargez notre catalogue 2025 et découvrez l'ensemble de nos solutions 
            industrielles avec les spécifications techniques détaillées.
          </p>
        </div>

        {/* Main Download Section */}
        <div className="bg-white rounded-3xl p-12 shadow-lg mb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">

            {/* Content */}
            <div>
              <div className="space-y-8">
                <div>
                  <h3 className="text-4xl font-black text-gray-900 mb-4">
                    Catalogue SOFIPAC 2025
                  </h3>
                  <p className="text-gray-600 text-lg leading-relaxed">
                    Notre catalogue 2025 rassemble plus de 120 000 références industrielles 
                    soigneusement sélectionnées pour répondre à tous vos besoins techniques.
                  </p>
                </div>

                {/* Features */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {catalogueFeatures.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                        <i className={`${feature.icon} text-xl text-amber-900`}></i>
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900 mb-1">
                          {feature.title}
                        </h4>
                        <p className="text-gray-600 text-sm">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Main CTA */}
                <div className="pt-4">
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={downloadCatalogue}
                  >
                    <i className="ri-download-line mr-3 text-xl"></i>
                    Télécharger le Catalogue PDF
                  </Button>
                </div>
              </div>
            </div>

            {/* Catalogue Mockup */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-80 h-96 bg-gradient-to-br from-amber-900 to-amber-800 rounded-2xl shadow-2xl p-8 flex flex-col justify-between transform rotate-3 hover:rotate-0 transition-transform duration-500">
                  <div className="text-white text-center space-y-4">
                    <div className="w-16 h-16 bg-white/20 rounded-xl mx-auto flex items-center justify-center">
                      <i className="ri-book-open-line text-3xl text-white"></i>
                    </div>
                    <div>
                      <h3 className="text-3xl font-black">SOFIPAC</h3>
                      <p className="text-white/90">CATALOGUE 2025</p>
                    </div>
                  </div>

                  <div className="text-center text-white/80 space-y-2">
                    <p className="text-sm">120 000+ références</p>
                    <p className="text-sm">Solutions industrielles</p>
                    <p className="text-sm">Afrique centrale</p>
                  </div>
                </div>

                <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                  <i className="ri-download-cloud-line text-2xl text-white"></i>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Download Options */}
        <div>
          <h3 className="text-3xl font-black text-gray-900 mb-12 text-center">
            Options de Téléchargement
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {downloadOptions.map((option, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 group cursor-pointer"
                onClick={option.title === 'Version PDF Complète' ? downloadCatalogue : undefined}
              >
                <div className="text-center space-y-6">
                  <div className="w-20 h-20 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto group-hover:bg-amber-200 transition-colors duration-300">
                    <i className={`${option.icon} text-3xl text-amber-900`}></i>
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-gray-900 mb-2">
                      {option.title}
                    </h4>
                    <p className="text-amber-900 font-semibold mb-3">
                      {option.size}
                    </p>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                      {option.description}
                    </p>
                    <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                      {option.type}
                    </span>
                  </div>

                  <button className="w-full bg-amber-900 text-white font-semibold py-3 px-6 rounded-xl hover:bg-amber-800 transition-colors duration-300">
                    <i className="ri-arrow-right-line mr-2"></i>
                    Accéder
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="mt-20 text-center">
          <div className="bg-amber-900 rounded-3xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Besoin d'Informations Spécifiques ?
            </h3>
            <p className="text-amber-100 text-lg mb-8 max-w-2xl mx-auto">
              Nos équipes peuvent vous fournir des documentations techniques personnalisées 
              selon vos projets et secteurs d'activité.
            </p>
            <Button
              variant="secondary"
              size="lg"
              className="bg-white text-amber-900 hover:bg-gray-50"
            >
              <i className="ri-customer-service-2-line mr-3 text-xl"></i>
              Contacter nos Experts
            </Button>
          </div>
        </div>

      </div>
    </section>
  );
};
