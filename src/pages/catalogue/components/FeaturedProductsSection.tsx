import React from 'react';
import { Link } from 'react-router-dom';

export const FeaturedProductsSection: React.FC = () => {
  const featuredProducts = [
    {
      id: 'schneider-m221',
      name: 'Automate Schneider M221',
      category: 'Automatisme',
      description: 'Automate programmable compact pour applications industrielles moyennes',
      image: 'https://readdy.ai/api/search-image?query=schneider%20electric%20modicon%20M221%20PLC%20programmable%20logic%20controller%20industrial%20automation%20compact%20design%20professional%20product%20photography%20clean%20white%20background&width=300&height=300&seq=product-m221&orientation=squarish',
      features: ['24 E/S', 'Ethernet intégré', 'Programming SoMachine'],
      price: 'Sur devis'
    },
    {
      id: 'wika-p30',
      name: 'Capteur WIKA P-30',
      category: 'Instrumentation',
      description: 'Transmetteur de pression haute précision pour applications industrielles',
      image: 'https://readdy.ai/api/search-image?query=WIKA%20P-30%20pressure%20transmitter%20industrial%20sensor%20stainless%20steel%20construction%20precision%20measurement%20instrument%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=product-wika-p30&orientation=squarish',
      features: ['0-10 bar', '4-20mA', 'IP67', 'Acier inoxydable'],
      price: 'Sur devis'
    },
    {
      id: 'grundfos-cr',
      name: 'Pompe Grundfos CR',
      category: 'Hydraulique',
      description: 'Pompe centrifuge multicellulaire verticale haute performance',
      image: 'https://readdy.ai/api/search-image?query=grundfos%20CR%20centrifugal%20pump%20vertical%20multistage%20high%20performance%20industrial%20pump%20stainless%20steel%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=product-grundfos-cr&orientation=squarish',
      features: ['Débit 1-40 m³/h', 'Hauteur 150m', 'Rendement élevé'],
      price: 'Sur devis'
    },
    {
      id: 'danfoss-abqm',
      name: 'Vanne Danfoss AB-QM',
      category: 'Robinetterie',
      description: 'Vanne d\'équilibrage automatique pour circuits hydrauliques',
      image: 'https://readdy.ai/api/search-image?query=danfoss%20AB-QM%20automatic%20balancing%20valve%20hydraulic%20circuit%20brass%20construction%20industrial%20valve%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=product-danfoss-abqm&orientation=squarish',
      features: ['DN15-DN300', 'Pression 25 bar', 'Équilibrage automatique'],
      price: 'Sur devis'
    },
    {
      id: 'abb-acs580',
      name: 'Variateur ABB ACS580',
      category: 'Automatisme',
      description: 'Variateur de fréquence pour moteurs asynchrones triphasés',
      image: 'https://readdy.ai/api/search-image?query=ABB%20ACS580%20frequency%20drive%20variable%20frequency%20drive%20industrial%20motor%20control%20compact%20design%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=product-abb-acs580&orientation=squarish',
      features: ['0.75-250 kW', 'Contrôle vectoriel', 'Interface intuitive'],
      price: 'Sur devis'
    },
    {
      id: 'parker-926169',
      name: 'Filtre Parker 926169',
      category: 'Hydraulique',
      description: 'Filtre hydraulique haute performance pour circuits industriels',
      image: 'https://readdy.ai/api/search-image?query=parker%20hydraulic%20filter%20926169%20industrial%20filtration%20system%20high%20performance%20metal%20construction%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=product-parker-filter&orientation=squarish',
      features: ['10 microns', 'Débit 100 L/min', 'Pression 350 bar'],
      price: 'Sur devis'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <div className="text-sm font-bold uppercase tracking-widest text-amber-600 mb-4">
            PRODUITS PHARES
          </div>
          <h2 className="text-4xl font-black text-gray-900 mb-6">
            Nos Solutions les Plus Demandées
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Découvrez une sélection de nos produits industriels les plus populaires, 
            choisis pour leur fiabilité et leurs performances exceptionnelles.
          </p>
        </div>

        {/* Featured Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {featuredProducts.map((product, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <div className="aspect-square overflow-hidden bg-gray-50">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="text-xs font-bold uppercase tracking-wider text-amber-600 mb-2">
                  {product.category}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-amber-900 transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {product.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-500">
                    {product.brand}
                  </span>
                  <Link 
                    to={`/product-detail?id=${product.id}`}
                    className="text-amber-600 hover:text-amber-700 font-medium text-sm transition-colors cursor-pointer"
                  >
                    En savoir plus →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Notice de commande personnalisée */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-3xl p-8 mb-12 border border-amber-200">
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
              <i className="ri-search-2-line text-2xl text-amber-600"></i>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-black text-gray-900 mb-3">
                Vous cherchez une référence spécifique ?
              </h3>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                Notre catalogue en ligne présente nos produits les plus demandés, mais SOFIPAC peut 
                commander et livrer <strong>plus de 100 000 références industrielles</strong> grâce à 
                notre réseau de 500+ fournisseurs partenaires.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="flex items-center gap-2 text-gray-600">
                  <i className="ri-time-line text-amber-600"></i>
                  <span className="font-medium">Livraison 7-15 jours</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <i className="ri-price-tag-3-line text-amber-600"></i>
                  <span className="font-medium">Tarifs négociés</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <i className="ri-award-line text-amber-600"></i>
                  <span className="font-medium">Garantie fabricant</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="inline-flex items-center bg-amber-900 text-white font-bold px-6 py-3 rounded-full hover:bg-amber-800 transition-colors duration-300 whitespace-nowrap">
                  <i className="ri-phone-line mr-2"></i>
                  Demander un devis
                </button>
                <button className="inline-flex items-center border-2 border-amber-900 text-amber-900 font-bold px-6 py-3 rounded-full hover:bg-amber-900 hover:text-white transition-all duration-300 whitespace-nowrap">
                  <i className="ri-mail-line mr-2"></i>
                  Envoyer votre référence
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Link 
            to="/produits"
            className="inline-flex items-center bg-amber-900 text-white font-bold px-8 py-4 rounded-full hover:bg-amber-800 transition-colors duration-300 whitespace-nowrap"
          >
            <i className="ri-grid-line mr-2 text-lg"></i>
            Voir tous nos produits
          </Link>
        </div>
      </div>
    </section>
  );
};
