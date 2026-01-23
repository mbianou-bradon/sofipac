import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export const ProductsGridSection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const products = [
    // Automatisme - Schneider Electric
    {
      id: 'schneider-m221',
      name: 'Automate Schneider M221',
      brand: 'Schneider Electric',
      category: 'automatisme',
      description: 'Automate programmable compact pour applications industrielles moyennes',
      image: 'https://readdy.ai/api/search-image?query=schneider%20electric%20modicon%20M221%20PLC%20programmable%20logic%20controller%20compact%20industrial%20automation%20device%20professional%20product%20photography%20clean%20white%20background&width=300&height=300&seq=m221-plc&orientation=squarish',
      features: ['24 E/S', 'Ethernet intégré', 'Programming SoMachine'],
      price: 'Sur devis',
      inStock: true
    },
    {
      id: 'schneider-tsx',
      name: 'Automate Schneider TSX Premium',
      brand: 'Schneider Electric',
      category: 'automatisme',
      description: 'Automate haute performance pour applications critiques',
      image: 'https://readdy.ai/api/search-image?query=schneider%20electric%20TSX%20Premium%20PLC%20high%20performance%20industrial%20automation%20controller%20rack%20mounted%20system%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=tsx-premium&orientation=squarish',
      features: ['64 E/S', 'Redondance', 'Communication multi-protocole'],
      price: 'Sur devis',
      inStock: true
    },
    {
      id: 'abb-acs580',
      name: 'Variateur ABB ACS580',
      brand: 'ABB',
      category: 'automatisme',
      description: 'Variateur de fréquence pour moteurs asynchrones triphasés',
      image: 'https://readdy.ai/api/search-image?query=ABB%20ACS580%20frequency%20drive%20variable%20speed%20drive%20industrial%20motor%20control%20compact%20design%20wall%20mounted%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=abb-acs580&orientation=squarish',
      features: ['0.75-250 kW', 'Contrôle vectoriel', 'Interface intuitive'],
      price: 'Sur devis',
      inStock: true
    },

    // IFM Electronic - Instrumentation
    {
      id: 'ifm-pi2793',
      name: 'Capteur de Pression IFM PI2793',
      brand: 'IFM Electronic',
      category: 'instrumentation',
      description: 'Transmetteur de pression compact avec affichage LED',
      image: 'https://readdy.ai/api/search-image?query=IFM%20Electronic%20PI2793%20pressure%20sensor%20transmitter%20compact%20design%20LED%20display%20stainless%20steel%20industrial%20sensor%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=ifm-pi2793&orientation=squarish',
      features: ['0-25 bar', '4-20mA + IO-Link', 'Affichage LED', 'IP67'],
      price: 'Sur devis',
      inStock: true
    },
    {
      id: 'ifm-si5000',
      name: 'Débitmètre IFM SI5000',
      brand: 'IFM Electronic',
      category: 'instrumentation',
      description: 'Débitmètre électromagnétique compact pour liquides conducteurs',
      image: 'https://readdy.ai/api/search-image?query=IFM%20Electronic%20SI5000%20electromagnetic%20flow%20meter%20compact%20design%20industrial%20flow%20measurement%20device%20stainless%20steel%20construction%20professional%20product%20photography&width=300&height=300&seq=ifm-si5000&orientation=squarish',
      features: ['DN15-DN100', 'Précision ±0.5%', 'IO-Link', 'Sans pièce mobile'],
      price: 'Sur devis',
      inStock: true
    },
    {
      id: 'ifm-ta2405',
      name: 'Capteur de Température IFM TA2405',
      brand: 'IFM Electronic',
      category: 'instrumentation',
      description: 'Capteur de température compact avec sonde Pt100',
      image: 'https://readdy.ai/api/search-image?query=IFM%20Electronic%20TA2405%20temperature%20sensor%20compact%20design%20Pt100%20probe%20industrial%20temperature%20measurement%20stainless%20steel%20construction%20professional%20product%20photography&width=300&height=300&seq=ifm-ta2405&orientation=squarish',
      features: ['-50 à +200°C', 'Sonde Pt100', '4-20mA', 'Boîtier IP67'],
      price: 'Sur devis',
      inStock: true
    },
    {
      id: 'ifm-o1d100',
      name: 'Capteur Photoélectrique IFM O1D100',
      brand: 'IFM Electronic',
      category: 'instrumentation',
      description: 'Capteur photoélectrique avec technologie laser pour détection précise',
      image: 'https://readdy.ai/api/search-image?query=IFM%20Electronic%20O1D100%20photoelectric%20sensor%20laser%20technology%20precision%20detection%20industrial%20sensor%20compact%20design%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=ifm-o1d100&orientation=squarish',
      features: ['Portée 100m', 'Technologie laser', 'IO-Link', 'Boîtier métallique'],
      price: 'Sur devis',
      inStock: true
    },

    // Sopra Pneumatic
    {
      id: 'sopra-sv300',
      name: 'Électrovanne Sopra SV300',
      brand: 'Sopra Pneumatic',
      category: 'pneumatique',
      description: 'Électrovanne pneumatique 5/2 voies pour commande de vérins',
      image: 'https://readdy.ai/api/search-image?query=Sopra%20Pneumatic%20SV300%20solenoid%20valve%20pneumatic%205way%202position%20valve%20industrial%20pneumatics%20brass%20construction%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=sopra-sv300&orientation=squarish',
      features: ['5/2 voies', '24V DC', 'Raccords G1/4', 'Débit 900 Nl/min'],
      price: 'Sur devis',
      inStock: true
    },
    {
      id: 'sopra-cyl200',
      name: 'Vérin Pneumatique Sopra CYL200',
      brand: 'Sopra Pneumatic',
      category: 'pneumatique',
      description: 'Vérin pneumatique double effet avec amortissement réglable',
      image: 'https://readdy.ai/api/search-image?query=Sopra%20Pneumatic%20CYL200%20pneumatic%20cylinder%20double%20acting%20adjustable%20cushioning%20industrial%20pneumatics%20aluminum%20construction%20professional%20product%20photography&width=300&height=300&seq=sopra-cyl200&orientation=squarish',
      features: ['Ø32-100mm', 'Course 25-500mm', 'Pression 10 bar', 'Amortissement réglable'],
      price: 'Sur devis',
      inStock: true
    },
    {
      id: 'sopra-fr400',
      name: 'FRL Sopra FR400',
      brand: 'Sopra Pneumatic',
      category: 'pneumatique',
      description: 'Groupe FRL (Filtre-Régulateur-Lubrificateur) modulaire',
      image: 'https://readdy.ai/api/search-image?query=Sopra%20Pneumatic%20FR400%20FRL%20unit%20filter%20regulator%20lubricator%20modular%20design%20industrial%20pneumatics%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=sopra-fr400&orientation=squarish',
      features: ['Débit 1800 Nl/min', 'Pression 0-12 bar', 'Raccords G1/4', 'Modulaire'],
      price: 'Sur devis',
      inStock: true
    },

    // Électricité
    {
      id: 'legrand-dx3',
      name: 'Disjoncteur Legrand DX³',
      brand: 'Legrand',
      category: 'electricite',
      description: 'Disjoncteur modulaire courbe C pour protection des circuits',
      image: 'https://readdy.ai/api/search-image?query=legrand%20DX3%20modular%20circuit%20breaker%20curve%20C%20electrical%20protection%20device%20white%20plastic%20construction%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=legrand-dx3&orientation=squarish',
      features: ['10-63A', 'Courbe C', '6kA', 'Modulaire'],
      price: 'Sur devis',
      inStock: true
    },
    {
      id: 'schneider-lc1d',
      name: 'Contacteur Schneider LC1D',
      brand: 'Schneider Electric',
      category: 'electricite',
      description: 'Contacteur de puissance pour commande de moteurs',
      image: 'https://readdy.ai/api/search-image?query=schneider%20electric%20LC1D%20contactor%20power%20contactor%20motor%20control%20industrial%20electrical%20component%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=schneider-lc1d&orientation=squarish',
      features: ['9-95A', '24-230V', 'AC3', 'Auxiliaires intégrés'],
      price: 'Sur devis',
      inStock: true
    },

    // Hydraulique
    {
      id: 'grundfos-cr',
      name: 'Pompe Grundfos CR',
      brand: 'Grundfos',
      category: 'hydraulique',
      description: 'Pompe centrifuge multicellulaire verticale haute performance',
      image: 'https://readdy.ai/api/search-image?query=grundfos%20CR%20centrifugal%20pump%20vertical%20multistage%20high%20performance%20stainless%20steel%20industrial%20pump%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=grundfos-cr&orientation=squarish',
      features: ['Débit 1-40 m³/h', 'Hauteur 150m', 'Rendement élevé', 'Acier inoxydable'],
      price: 'Sur devis',
      inStock: true
    },
    {
      id: 'parker-926169',
      name: 'Filtre Parker 926169',
      brand: 'Parker',
      category: 'hydraulique',
      description: 'Filtre hydraulique haute performance pour circuits industriels',
      image: 'https://readdy.ai/api/search-image?query=parker%20hydraulic%20filter%20926169%20industrial%20filtration%20high%20performance%20metal%20construction%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=parker-filter&orientation=squarish',
      features: ['10 microns', 'Débit 100 L/min', 'Pression 350 bar', 'Métal'],
      price: 'Sur devis',
      inStock: true
    },

    // Robinetterie
    {
      id: 'danfoss-abqm',
      name: 'Vanne Danfoss AB-QM',
      brand: 'Danfoss',
      category: 'robinetterie',
      description: 'Vanne d\'équilibrage automatique pour circuits hydrauliques',
      image: 'https://readdy.ai/api/search-image?query=danfoss%20AB-QM%20automatic%20balancing%20valve%20hydraulic%20circuits%20brass%20construction%20industrial%20valve%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=danfoss-abqm&orientation=squarish',
      features: ['DN15-DN300', 'Pression 25 bar', 'Équilibrage automatique', 'Laiton'],
      price: 'Sur devis',
      inStock: true
    },
    {
      id: 'kitz-316',
      name: 'Vanne à Bille KITZ 316',
      brand: 'KITZ',
      category: 'robinetterie',
      description: 'Vanne à bille en acier inoxydable 316 pour applications critiques',
      image: 'https://readdy.ai/api/search-image?query=KITZ%20316%20stainless%20steel%20ball%20valve%20industrial%20valve%20high%20pressure%20applications%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=kitz-316&orientation=squarish',
      features: ['DN15-DN100', 'PN40', 'Acier 316L', 'Passage intégral'],
      price: 'Sur devis',
      inStock: true
    },

    // Plus de produits IFM Electronic
    {
      id: 'ifm-lk1022',
      name: 'Capteur de Niveau IFM LK1022',
      brand: 'IFM Electronic',
      category: 'instrumentation',
      description: 'Capteur de niveau capacitif pour liquides et solides',
      image: 'https://readdy.ai/api/search-image?query=IFM%20Electronic%20LK1022%20capacitive%20level%20sensor%20liquid%20solid%20detection%20industrial%20sensor%20stainless%20steel%20construction%20professional%20product%20photography&width=300&height=300&seq=ifm-lk1022&orientation=squarish',
      features: ['Capacitif', 'PNP/NPN', 'M18', 'Température -25/+70°C'],
      price: 'Sur devis',
      inStock: true
    },
    {
      id: 'ifm-ig5863',
      name: 'Capteur Inductif IFM IG5863',
      brand: 'IFM Electronic',
      category: 'instrumentation',
      description: 'Capteur inductif de proximité M18 pour détection métallique',
      image: 'https://readdy.ai/api/search-image?query=IFM%20Electronic%20IG5863%20inductive%20proximity%20sensor%20M18%20metal%20detection%20industrial%20sensor%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=ifm-ig5863&orientation=squarish',
      features: ['M18', 'Portée 5mm', 'IP67', 'Connecteur M12'],
      price: 'Sur devis',
      inStock: true
    },

    // Plus de produits Sopra Pneumatic
    {
      id: 'sopra-qe08',
      name: 'Raccord Rapide Sopra QE08',
      brand: 'Sopra Pneumatic',
      category: 'pneumatique',
      description: 'Raccord rapide pneumatique pour tube Ø8mm',
      image: 'https://readdy.ai/api/search-image?query=Sopra%20Pneumatic%20QE08%20quick%20connect%20fitting%20pneumatic%20tube%208mm%20brass%20construction%20industrial%20pneumatics%20professional%20product%20photography&width=300&height=300&seq=sopra-qe08&orientation=squarish',
      features: ['Tube Ø8mm', 'Filetage G1/4', 'Laiton nickelé', 'Démontage rapide'],
      price: 'Sur devis',
      inStock: true
    },
    {
      id: 'sopra-sc25',
      name: 'Silencieux Sopra SC25',
      brand: 'Sopra Pneumatic',
      category: 'pneumatique',
      description: 'Silencieux pneumatique pour réduction du bruit d\'échappement',
      image: 'https://readdy.ai/api/search-image?query=Sopra%20Pneumatic%20SC25%20pneumatic%20silencer%20muffler%20noise%20reduction%20brass%20construction%20industrial%20pneumatics%20professional%20product%20photography&width=300&height=300&seq=sopra-sc25&orientation=squarish',
      features: ['Filetage G1/4', 'Réduction 20dB', 'Laiton', 'Filtrant'],
      price: 'Sur devis',
      inStock: true
    }
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = [
    { id: 'all', name: 'Tous', count: products.length },
    { id: 'automatisme', name: 'Automatisme', count: products.filter(p => p.category === 'automatisme').length },
    { id: 'electricite', name: 'Électricité', count: products.filter(p => p.category === 'electricite').length },
    { id: 'instrumentation', name: 'Instrumentation', count: products.filter(p => p.category === 'instrumentation').length },
    { id: 'hydraulique', name: 'Hydraulique', count: products.filter(p => p.category === 'hydraulique').length },
    { id: 'pneumatique', name: 'Pneumatique', count: products.filter(p => p.category === 'pneumatique').length },
    { id: 'robinetterie', name: 'Robinetterie', count: products.filter(p => p.category === 'robinetterie').length }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        {/* Search and Filters */}
        <div className="mb-12">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between mb-8">
            {/* Search */}
            <div className="relative flex-1 max-w-lg">
              <i className="ri-search-line absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl"></i>
              <input
                type="text"
                placeholder="Rechercher un produit, une marque..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-full focus:outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200 text-sm"
              />
            </div>

            {/* Results count */}
            <div className="text-gray-600">
              <span className="font-semibold text-amber-900">{filteredProducts.length}</span> produits trouvés
            </div>
          </div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                  selectedCategory === category.id
                    ? 'bg-amber-900 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8" data-product-shop>
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <div className="aspect-square overflow-hidden bg-gray-50 relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                {product.inStock && (
                  <div className="absolute top-3 left-3 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    En stock
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
                    {product.brand}
                  </span>
                  <span className="text-xs text-gray-500">
                    {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-amber-900 transition-colors line-clamp-2">
                  {product.name}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {product.description}
                </p>
                
                {/* Features */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-1">
                    {product.features.slice(0, 2).map((feature, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded"
                      >
                        {feature}
                      </span>
                    ))}
                    {product.features.length > 2 && (
                      <span className="text-gray-500 text-xs px-2 py-1">
                        +{product.features.length - 2} autres
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-amber-900">
                    {product.price}
                  </span>
                  <Link
                    to={`/product-detail?id=${product.id}`}
                    className="bg-amber-900 text-white px-4 py-2 rounded-lg hover:bg-amber-800 transition-colors text-sm font-medium whitespace-nowrap cursor-pointer"
                  >
                    Détails
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="ri-search-line text-3xl text-gray-400"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Aucun produit trouvé
            </h3>
            <p className="text-gray-600 mb-6">
              Essayez de modifier vos critères de recherche ou contactez-nous pour une demande spécifique.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
              }}
              className="bg-amber-900 text-white px-6 py-3 rounded-full hover:bg-amber-800 transition-colors font-medium whitespace-nowrap"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}

        {/* Call to action */}
        <div className="mt-20 text-center">
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-3xl p-12 border border-amber-200">
            <h3 className="text-3xl font-black text-gray-900 mb-4">
              Vous ne trouvez pas ce que vous cherchez ?
            </h3>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Notre catalogue présente nos produits les plus demandés, mais nous pouvons commander 
              plus de 100 000 références industrielles grâce à notre réseau de partenaires.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center bg-amber-900 text-white font-bold px-8 py-4 rounded-full hover:bg-amber-800 transition-colors duration-300 whitespace-nowrap">
                <i className="ri-phone-line mr-2"></i>
                Demander un devis
              </button>
              <button className="inline-flex items-center border-2 border-amber-900 text-amber-900 font-bold px-8 py-4 rounded-full hover:bg-amber-900 hover:text-white transition-all duration-300 whitespace-nowrap">
                <i className="ri-mail-line mr-2"></i>
                Contact commercial
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};