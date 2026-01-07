import React from 'react';
import { useNavigate } from 'react-router-dom';

const instrumentationProducts = [
  {
    id: 'instr-pressure-1',
    name: "Transmetteur de Pression Smart",
    category: "PRESSION",
    brand: "Endress+Hauser",
    image: "https://readdy.ai/api/search-image?query=Professional%20industrial%20pressure%20transmitter%2C%20high-tech%20sensor%20device%2C%20metallic%20housing%20with%20digital%20display%2C%20industrial%20automation%20equipment%2C%20clean%20white%20background%2C%20product%20photography%20style%2C%20detailed%20engineering%20precision&width=400&height=300&seq=instr-pressure-1&orientation=landscape",
    description: "Transmetteur de pression différentielle haute précision avec sortie 4-20mA et protocole HART.",
    features: [
      "Précision ±0,075% de l'étendue",
      "Plage : -1 à 400 bar",
      "Sortie 4-20mA + HART",
      "Certification ATEX/IECEx"
    ]
  },
  {
    id: 'instr-flow-1',
    name: "Débitmètre Électromagnétique",
    category: "DÉBIT",
    brand: "Krohne",
    image: "https://readdy.ai/api/search-image?query=Industrial%20electromagnetic%20flowmeter%2C%20process%20measurement%20device%2C%20stainless%20steel%20construction%2C%20industrial%20piping%20sensor%2C%20technical%20precision%20equipment%2C%20isolated%20white%20background%2C%20professional%20product%20shot&width=400&height=300&seq=instr-flow-1&orientation=landscape",
    description: "Débitmètre électromagnétique pour liquides conducteurs avec affichage intégré et sorties multiples.",
    features: [
      "DN15 à DN2000",
      "Précision ±0,2% de la mesure",
      "Revêtement PTFE/PFA",
      "Sorties Modbus/Profibus"
    ]
  },
  {
    id: 'instr-gas-1',
    name: "Analyseur de Gaz Multigaz",
    category: "ANALYSE",
    brand: "Emerson",
    image: "https://readdy.ai/api/search-image?query=Professional%20gas%20analyzer%20device%2C%20industrial%20measurement%20equipment%2C%20digital%20display%20panel%2C%20stainless%20steel%20housing%2C%20process%20automation%20technology%2C%20clean%20background%2C%20technical%20product%20photography&width=400&height=300&seq=instr-gas-1&orientation=landscape",
    description: "Analyseur multigaz en ligne pour surveillance continue des émissions et process industriels.",
    features: [
      "Mesure simultanée 6 gaz",
      "Technologie infrarouge NDIR",
      "Certification EPA/TÜV",
      "Interface Ethernet/RS485"
    ]
  },
  {
    id: 'instr-pid-1',
    name: "Régulateur PID Universel",
    category: "RÉGULATION",
    brand: "Yokogawa",
    image: "https://readdy.ai/api/search-image?query=Industrial%20PID%20controller%20device%2C%20process%20control%20equipment%2C%20digital%20display%20with%20buttons%2C%20panel%20mount%20controller%2C%20automation%20technology%2C%20professional%20lighting%2C%20white%20background&width=400&height=300&seq=instr-pid-1&orientation=landscape",
    description: "Régulateur PID haute performance pour contrôle de température, pression et débit.",
    features: [
      "Algorithme PID adaptatif",
      "16 entrées universelles",
      "Sorties relais et analogiques",
      "Communication Modbus RTU"
    ]
  },
  {
    id: 'instr-temp-1',
    name: "Capteur de Température RTD",
    category: "TEMPÉRATURE",
    brand: "WIKA",
    image: "https://readdy.ai/api/search-image?query=Industrial%20RTD%20temperature%20sensor%2C%20precision%20measurement%20probe%2C%20stainless%20steel%20construction%2C%20thermowell%20assembly%2C%20process%20instrumentation%2C%20clean%20background%2C%20technical%20detail&width=400&height=300&seq=instr-temp-1&orientation=landscape",
    description: "Sonde de température RTD Pt100 avec thermofourreau pour applications process sévères.",
    features: [
      "Plage -200°C à +600°C",
      "Classe A selon IEC 60751",
      "Thermofourreau inox 316L",
      "Longueur personnalisable"
    ]
  },
  {
    id: 'instr-scada-1',
    name: "Système SCADA Industriel",
    category: "SUPERVISION",
    brand: "Schneider Electric",
    image: "https://readdy.ai/api/search-image?query=Industrial%20SCADA%20system%2C%20control%20room%20software%20interface%2C%20multiple%20monitors%20display%2C%20process%20automation%20graphics%2C%20industrial%20HMI%20screens%2C%20modern%20control%20center%20setup%2C%20professional%20environment&width=400&height=300&seq=instr-scada-1&orientation=landscape",
    description: "Solution SCADA complète pour supervision et contrôle de process industriels complexes.",
    features: [
      "Interface graphique intuitive",
      "Base de données temps réel",
      "Alarmes et événements",
      "Rapports automatisés"
    ]
  }
];

export const ProductsSection: React.FC = () => {
  const navigate = useNavigate();

  const handleViewDetails = (productId: string) => {
    navigate(`/product-detail?id=${productId}`);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <div className="text-sm font-bold uppercase tracking-widest text-amber-600 mb-4">
            NOS PRODUITS
          </div>
          <h2 className="text-4xl font-black text-gray-900 mb-6">
            Solutions d'Instrumentation & Mesure
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explorez notre gamme complète d'instruments de mesure industrielle : capteurs haute précision, 
            transmetteurs intelligents, analyseurs process et systèmes de supervision SCADA.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          {instrumentationProducts.map((product, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
            >
              <div className="aspect-video overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                  <span className="text-sm text-gray-500 font-medium">
                    {product.brand}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-amber-900 transition-colors">
                  {product.name}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {product.description}
                </p>
                
                <ul className="space-y-1 mb-6">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-600">
                      <i className="ri-check-line text-green-600 mr-2 flex-shrink-0"></i>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <div className="flex gap-3">
                  <button 
                    onClick={() => handleViewDetails(product.id)}
                    className="flex-1 bg-amber-900 text-white font-bold py-3 px-4 rounded-lg hover:bg-amber-800 transition-colors whitespace-nowrap"
                  >
                    <i className="ri-information-line mr-2"></i>
                    Détails
                  </button>
                  <button className="flex-1 border-2 border-amber-900 text-amber-900 font-bold py-3 px-4 rounded-lg hover:bg-amber-900 hover:text-white transition-all whitespace-nowrap">
                    <i className="ri-shopping-cart-line mr-2"></i>
                    Devis
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Notice commande personnalisée - Instrumentation */}
        <div className="bg-gradient-to-r from-teal-50 to-green-50 rounded-3xl p-8 border border-teal-200">
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
              <i className="ri-dashboard-line text-2xl text-teal-600"></i>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-black text-gray-900 mb-3">
                Recherchez un instrument de mesure particulier ?
              </h3>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                SOFIPAC travaille avec les spécialistes mondiaux de l'instrumentation : 
                <strong>Endress+Hauser, Emerson Rosemount, WIKA, Krohne, Yokogawa, Fluke</strong> et de nombreux autres experts. 
                Nous pouvons sourcer n'importe quel instrument de mesure industrielle pour vos process.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center gap-2 text-gray-600">
                  <i className="ri-time-line text-teal-600"></i>
                  <span className="font-medium">Livraison express : 7-15 jours</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <i className="ri-award-line text-teal-600"></i>
                  <span className="font-medium">Étalonnage COFRAC</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <i className="ri-settings-2-line text-teal-600"></i>
                  <span className="font-medium">Configuration process</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <i className="ri-computer-line text-teal-600"></i>
                  <span className="font-medium">Intégration SCADA</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="inline-flex items-center bg-teal-600 text-white font-bold px-6 py-3 rounded-full hover:bg-teal-700 transition-colors duration-300 whitespace-nowrap">
                  <i className="ri-phone-line mr-2"></i>
                  Consulter nos ingénieurs
                </button>
                <button className="inline-flex items-center border-2 border-teal-600 text-teal-600 font-bold px-6 py-3 rounded-full hover:bg-teal-600 hover:text-white transition-all duration-300 whitespace-nowrap">
                  <i className="ri-file-chart-line mr-2"></i>
                  Spécifications techniques
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsSection;
