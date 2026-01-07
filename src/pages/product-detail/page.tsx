import React from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Navigation from '../../components/feature/Navigation';
import Footer from '../../components/feature/Footer';

const allProducts = [
  {
    id: 'instr-pressure-1',
    name: "Transmetteur de Pression Smart",
    category: "PRESSION",
    brand: "Endress+Hauser",
    model: "PMC71-ABC1F2GAAAA",
    price: "2,450,000 XAF",
    image: "https://readdy.ai/api/search-image?query=Professional%20industrial%20pressure%20transmitter%2C%20high-tech%20sensor%20device%2C%20metallic%20housing%20with%20digital%20display%2C%20industrial%20automation%20equipment%2C%20clean%20white%20background%2C%20product%20photography%20style%2C%20detailed%20engineering%20precision&width=800&height=600&seq=instr-pressure-1&orientation=landscape",
    gallery: [
      "https://readdy.ai/api/search-image?query=Industrial%20pressure%20transmitter%20close-up%20view%2C%20technical%20details%2C%20sensor%20connections%2C%20stainless%20steel%20housing%2C%20professional%20product%20photography&width=600&height=600&seq=instr-pressure-2&orientation=squarish",
      "https://readdy.ai/api/search-image?query=Pressure%20transmitter%20installation%20on%20industrial%20pipe%2C%20process%20measurement%2C%20field%20installation%2C%20industrial%20environment&width=600&height=600&seq=instr-pressure-3&orientation=squarish",
      "https://readdy.ai/api/search-image?query=Pressure%20transmitter%20digital%20display%20screen%2C%20configuration%20interface%2C%20technical%20specifications%2C%20industrial%20instrumentation&width=600&height=600&seq=instr-pressure-4&orientation=squarish"
    ],
    description: "Le transmetteur de pression différentielle PMC71 d'Endress+Hauser représente le summum de la technologie de mesure de pression industrielle. Conçu pour les applications process les plus exigeantes, il offre une précision exceptionnelle et une fiabilité à long terme.",
    longDescription: "Ce transmetteur intelligent intègre la technologie de capteur piézorésistif de dernière génération, garantissant des mesures stables même dans les conditions les plus difficiles. Sa conception robuste et sa certification ATEX en font le choix idéal pour les environnements explosifs et les applications critiques dans l'industrie pétrochimique, pharmaceutique et agroalimentaire.",
    features: [
      "Précision ±0,075% de l'étendue de mesure",
      "Plage de mesure : -1 à 400 bar",
      "Sortie analogique 4-20mA avec protocole HART",
      "Certification ATEX/IECEx pour zones explosives",
      "Boîtier en acier inoxydable 316L",
      "Afficheur LCD rétroéclairé intégré",
      "Diagnostic avancé et auto-surveillance",
      "Température de process : -40°C à +125°C"
    ],
    technicalSpecs: {
      "Type de capteur": "Piézorésistif",
      "Précision": "±0,075% de l'étendue",
      "Stabilité long terme": "±0,1% par an",
      "Temps de réponse": "< 90 ms",
      "Matériau membrane": "Acier inox 316L / Hastelloy C",
      "Raccordement process": "1/2\" NPT, G1/2, Tri-Clamp",
      "Alimentation": "10,5 - 45 VDC",
      "Protection": "IP67 / IP68",
      "Certification": "ATEX, IECEx, SIL2/3"
    },
    applications: [
      "Mesure de pression dans les réacteurs chimiques",
      "Contrôle de niveau par pression différentielle",
      "Surveillance de filtres et pompes",
      "Process agroalimentaires et pharmaceutiques",
      "Industrie pétrochimique et raffineries",
      "Centrales de production d'énergie"
    ],
    documents: [
      { name: "Fiche technique complète", icon: "ri-file-text-line" },
      { name: "Manuel d'installation", icon: "ri-tools-line" },
      { name: "Guide de configuration HART", icon: "ri-settings-3-line" },
      { name: "Certificats ATEX/IECEx", icon: "ri-shield-check-line" }
    ]
  },
  {
    id: 'instr-flow-1',
    name: "Débitmètre Électromagnétique",
    category: "DÉBIT",
    brand: "Krohne",
    model: "OPTIFLUX 4300",
    price: "3,850,000 XAF",
    image: "https://readdy.ai/api/search-image?query=Industrial%20electromagnetic%20flowmeter%2C%20process%20measurement%20device%2C%20stainless%20steel%20construction%2C%20industrial%20piping%20sensor%2C%20technical%20precision%20equipment%2C%20isolated%20white%20background%2C%20professional%20product%20shot&width=800&height=600&seq=instr-flow-1&orientation=landscape",
    gallery: [
      "https://readdy.ai/api/search-image?query=Electromagnetic%20flowmeter%20sensor%20body%2C%20flanged%20connection%2C%20stainless%20steel%20construction%2C%20industrial%20flow%20measurement&width=600&height=600&seq=instr-flow-2&orientation=squarish",
      "https://readdy.ai/api/search-image?query=Flowmeter%20transmitter%20electronics%2C%20digital%20display%2C%20configuration%20buttons%2C%20industrial%20instrumentation%20panel&width=600&height=600&seq=instr-flow-3&orientation=squarish",
      "https://readdy.ai/api/search-image?query=Electromagnetic%20flowmeter%20installed%20in%20industrial%20pipeline%2C%20process%20measurement%2C%20field%20installation%20view&width=600&height=600&seq=instr-flow-4&orientation=squarish"
    ],
    description: "Le débitmètre électromagnétique OPTIFLUX 4300 de Krohne est la solution de référence pour la mesure de débit des liquides conducteurs. Sa technologie éprouvée garantit des mesures précises et fiables sans perte de charge.",
    longDescription: "Basé sur la loi de Faraday, ce débitmètre mesure le débit volumétrique des liquides conducteurs avec une précision exceptionnelle. Sans pièces mobiles, il offre une maintenance minimale et une durée de vie prolongée. Son design compact et ses multiples options de revêtement le rendent adaptable à tous les fluides process.",
    features: [
      "Diamètres disponibles : DN15 à DN2000",
      "Précision ±0,2% de la valeur mesurée",
      "Revêtement PTFE, PFA, ou caoutchouc dur",
      "Électrodes en acier inox, Hastelloy ou platine",
      "Sorties Modbus RTU/TCP, Profibus DP",
      "Afficheur graphique couleur",
      "Fonction totalisateur intégrée",
      "Diagnostic avancé et vérification en ligne"
    ],
    technicalSpecs: {
      "Principe de mesure": "Électromagnétique (Loi de Faraday)",
      "Précision": "±0,2% de la valeur mesurée",
      "Répétabilité": "±0,1%",
      "Conductivité minimale": "≥ 5 μS/cm",
      "Vitesse de fluide": "0,1 à 10 m/s",
      "Pression process max": "PN40 / Class 300",
      "Température process": "-40°C à +180°C",
      "Alimentation": "85-260 VAC / 20-55 VDC",
      "Protection": "IP67 / IP68"
    },
    applications: [
      "Mesure de débit d'eau potable et usée",
      "Process chimiques et pétrochimiques",
      "Industrie agroalimentaire (lait, jus, bière)",
      "Pâte à papier et industries minières",
      "Dosage et transfert de produits",
      "Systèmes de refroidissement industriel"
    ],
    documents: [
      { name: "Documentation technique", icon: "ri-file-text-line" },
      { name: "Guide d'installation", icon: "ri-tools-line" },
      { name: "Configuration Modbus/Profibus", icon: "ri-settings-3-line" },
      { name: "Certificats de calibration", icon: "ri-shield-check-line" }
    ]
  },
  {
    id: 'instr-gas-1',
    name: "Analyseur de Gaz Multigaz",
    category: "ANALYSE",
    brand: "Emerson",
    model: "Rosemount X-STREAM",
    price: "8,950,000 XAF",
    image: "https://readdy.ai/api/search-image?query=Professional%20gas%20analyzer%20device%2C%20industrial%20measurement%20equipment%2C%20digital%20display%20panel%2C%20stainless%20steel%20housing%2C%20process%20automation%20technology%2C%20clean%20background%2C%20technical%20product%20photography&width=800&height=600&seq=instr-gas-1&orientation=landscape",
    gallery: [
      "https://readdy.ai/api/search-image?query=Gas%20analyzer%20control%20panel%2C%20digital%20interface%2C%20measurement%20display%2C%20industrial%20instrumentation%20front%20view&width=600&height=600&seq=instr-gas-2&orientation=squarish",
      "https://readdy.ai/api/search-image?query=Gas%20analyzer%20internal%20components%2C%20sensor%20modules%2C%20optical%20bench%2C%20technical%20precision%20equipment&width=600&height=600&seq=instr-gas-3&orientation=squarish",
      "https://readdy.ai/api/search-image?query=Gas%20analyzer%20installation%20in%20control%20room%2C%20industrial%20monitoring%20system%2C%20emissions%20measurement&width=600&height=600&seq=instr-gas-4&orientation=squarish"
    ],
    description: "L'analyseur multigaz Rosemount X-STREAM d'Emerson offre une surveillance continue et précise des émissions et des process industriels. Capable de mesurer simultanément jusqu'à 6 composants gazeux, il répond aux normes environnementales les plus strictes.",
    longDescription: "Utilisant la technologie infrarouge non-dispersive (NDIR) de pointe, cet analyseur garantit des mesures fiables et stables sur le long terme. Sa conception modulaire permet une configuration flexible selon vos besoins spécifiques. Certifié EPA et TÜV, il est idéal pour la surveillance des émissions, le contrôle qualité et l'optimisation des process.",
    features: [
      "Mesure simultanée de 6 gaz différents",
      "Technologie infrarouge NDIR haute précision",
      "Certification EPA, TÜV, MCERTS",
      "Interface Ethernet, RS485, Modbus TCP",
      "Écran tactile couleur 7 pouces",
      "Enregistrement de données intégré",
      "Alarmes configurables et relais de sortie",
      "Calibration automatique programmable"
    ],
    technicalSpecs: {
      "Gaz mesurables": "CO, CO2, SO2, NOx, CH4, O2",
      "Méthode": "NDIR, électrochimique, paramagnétique",
      "Précision": "±1% de la pleine échelle",
      "Temps de réponse": "< 10 secondes (T90)",
      "Plages de mesure": "Configurables selon application",
      "Température ambiante": "+5°C à +45°C",
      "Alimentation": "100-240 VAC, 50/60 Hz",
      "Communication": "Ethernet, RS485, Modbus TCP/RTU",
      "Protection": "IP54 (rack 19\")"
    },
    applications: [
      "Surveillance des émissions industrielles",
      "Contrôle de combustion (chaudières, fours)",
      "Process pétrochimiques et raffineries",
      "Incinérateurs et centrales thermiques",
      "Industrie cimentière et sidérurgique",
      "Contrôle qualité en production"
    ],
    documents: [
      { name: "Spécifications techniques", icon: "ri-file-text-line" },
      { name: "Manuel d'utilisation", icon: "ri-book-open-line" },
      { name: "Procédures de calibration", icon: "ri-settings-3-line" },
      { name: "Certificats EPA/TÜV", icon: "ri-shield-check-line" }
    ]
  },
  {
    id: 'instr-pid-1',
    name: "Régulateur PID Universel",
    category: "RÉGULATION",
    brand: "Yokogawa",
    model: "UT75A",
    price: "1,850,000 XAF",
    image: "https://readdy.ai/api/search-image?query=Industrial%20PID%20controller%20device%2C%20process%20control%20equipment%2C%20digital%20display%20with%20buttons%2C%20panel%20mount%20controller%2C%20automation%20technology%2C%20professional%20lighting%2C%20white%20background&width=800&height=600&seq=instr-pid-1&orientation=landscape",
    gallery: [
      "https://readdy.ai/api/search-image?query=PID%20controller%20front%20panel%2C%20digital%20display%2C%20control%20buttons%2C%20industrial%20interface%20design&width=600&height=600&seq=instr-pid-2&orientation=squarish",
      "https://readdy.ai/api/search-image?query=PID%20controller%20rear%20connections%2C%20terminal%20blocks%2C%20wiring%20diagram%2C%20industrial%20instrumentation&width=600&height=600&seq=instr-pid-3&orientation=squarish",
      "https://readdy.ai/api/search-image?query=PID%20controller%20installed%20in%20control%20panel%2C%20industrial%20automation%20cabinet%2C%20process%20control%20system&width=600&height=600&seq=instr-pid-4&orientation=squarish"
    ],
    description: "Le régulateur PID universel UT75A de Yokogawa est un contrôleur haute performance conçu pour la régulation précise de température, pression, débit et niveau. Son algorithme PID adaptatif garantit une stabilité optimale du process.",
    longDescription: "Avec ses 16 entrées universelles configurables, ce régulateur s'adapte à tous types de capteurs (thermocouples, RTD, 4-20mA, 0-10V). Son écran LCD haute résolution et son interface intuitive facilitent la configuration et la surveillance. Les fonctions avancées incluent l'auto-tuning, la cascade, le ratio et le contrôle prédictif.",
    features: [
      "Algorithme PID adaptatif avec auto-tuning",
      "16 entrées universelles configurables",
      "Sorties relais, SSR et analogiques 4-20mA",
      "Communication Modbus RTU/TCP",
      "Écran LCD rétroéclairé haute résolution",
      "Fonction cascade et ratio",
      "Enregistreur de tendances intégré",
      "Alarmes multiples configurables"
    ],
    technicalSpecs: {
      "Entrées": "TC, RTD, mV, V, mA (16 types)",
      "Précision": "±0,1% de la pleine échelle",
      "Sorties de contrôle": "Relais, SSR, 4-20mA",
      "Sorties d'alarme": "4 relais configurables",
      "Cycle de contrôle": "0,1 à 99,9 secondes",
      "Alimentation": "100-240 VAC, 50/60 Hz",
      "Montage": "Panneau 96x96mm DIN",
      "Protection frontale": "IP65",
      "Température ambiante": "0°C à +50°C"
    },
    applications: [
      "Régulation de température de fours et étuves",
      "Contrôle de pression dans réacteurs",
      "Régulation de débit et dosage",
      "Contrôle de niveau de cuves",
      "Process agroalimentaires",
      "Traitement thermique et plasturgie"
    ],
    documents: [
      { name: "Manuel d'utilisation", icon: "ri-book-open-line" },
      { name: "Guide de configuration", icon: "ri-settings-3-line" },
      { name: "Schémas de câblage", icon: "ri-plug-line" },
      { name: "Certificats de conformité", icon: "ri-shield-check-line" }
    ]
  },
  {
    id: 'instr-temp-1',
    name: "Capteur de Température RTD",
    category: "TEMPÉRATURE",
    brand: "WIKA",
    model: "TR10-B",
    price: "450,000 XAF",
    image: "https://readdy.ai/api/search-image?query=Industrial%20RTD%20temperature%20sensor%2C%20precision%20measurement%20probe%2C%20stainless%20steel%20construction%2C%20thermowell%20assembly%2C%20process%20instrumentation%2C%20clean%20background%2C%20technical%20detail&width=800&height=600&seq=instr-temp-1&orientation=landscape",
    gallery: [
      "https://readdy.ai/api/search-image?query=RTD%20temperature%20sensor%20probe%20close-up%2C%20stainless%20steel%20tip%2C%20precision%20measurement%20element&width=600&height=600&seq=instr-temp-2&orientation=squarish",
      "https://readdy.ai/api/search-image?query=Temperature%20sensor%20connection%20head%2C%20terminal%20block%2C%20industrial%20wiring%2C%20weatherproof%20housing&width=600&height=600&seq=instr-temp-3&orientation=squarish",
      "https://readdy.ai/api/search-image?query=RTD%20sensor%20installed%20in%20industrial%20pipe%2C%20thermowell%20mounting%2C%20process%20temperature%20measurement&width=600&height=600&seq=instr-temp-4&orientation=squarish"
    ],
    description: "La sonde de température RTD Pt100 TR10-B de WIKA offre une précision exceptionnelle pour les applications process industrielles. Son thermofourreau en acier inoxydable 316L garantit une protection optimale dans les environnements sévères.",
    longDescription: "Conçue selon les normes IEC 60751, cette sonde RTD utilise un élément Pt100 de classe A pour des mesures de haute précision. Le thermofourreau soudé assure une excellente résistance à la corrosion et aux contraintes mécaniques. Disponible en différentes longueurs et diamètres, elle s'adapte à toutes les configurations d'installation.",
    features: [
      "Plage de mesure : -200°C à +600°C",
      "Élément Pt100 classe A selon IEC 60751",
      "Thermofourreau en acier inox 316L soudé",
      "Longueur d'insertion personnalisable",
      "Tête de raccordement aluminium ou inox",
      "Raccordement process fileté ou à bride",
      "Temps de réponse rapide",
      "Certification 3.1 disponible"
    ],
    technicalSpecs: {
      "Type de capteur": "RTD Pt100",
      "Classe de précision": "Classe A (±0,15°C à 0°C)",
      "Plage de température": "-200°C à +600°C",
      "Matériau thermofourreau": "Acier inox 316L",
      "Diamètre thermofourreau": "6mm, 8mm, 10mm",
      "Longueur d'insertion": "50mm à 1000mm",
      "Raccordement": "G1/2\", 1/2\" NPT, bride",
      "Tête de raccordement": "Forme B, aluminium/inox",
      "Protection": "IP65 / IP68"
    },
    applications: [
      "Mesure de température dans réacteurs chimiques",
      "Process agroalimentaires et pharmaceutiques",
      "Chaudières et échangeurs thermiques",
      "Fours industriels et séchoirs",
      "Cuves de stockage et fermenteurs",
      "Systèmes HVAC industriels"
    ],
    documents: [
      { name: "Fiche technique produit", icon: "ri-file-text-line" },
      { name: "Guide de sélection", icon: "ri-guide-line" },
      { name: "Instructions de montage", icon: "ri-tools-line" },
      { name: "Certificat de calibration", icon: "ri-shield-check-line" }
    ]
  },
  {
    id: 'instr-scada-1',
    name: "Système SCADA Industriel",
    category: "SUPERVISION",
    brand: "Schneider Electric",
    model: "Vijeo Citect",
    price: "12,500,000 XAF",
    image: "https://readdy.ai/api/search-image?query=Industrial%20SCADA%20system%2C%20control%20room%20software%20interface%2C%20multiple%20monitors%20display%2C%20process%20automation%20graphics%2C%20industrial%20HMI%20screens%2C%20modern%20control%20center%20setup%2C%20professional%20environment&width=800&height=600&seq=instr-scada-1&orientation=landscape",
    gallery: [
      "https://readdy.ai/api/search-image?query=SCADA%20software%20interface%2C%20process%20control%20graphics%2C%20real-time%20data%20visualization%2C%20industrial%20automation%20HMI&width=600&height=600&seq=instr-scada-2&orientation=squarish",
      "https://readdy.ai/api/search-image?query=SCADA%20alarm%20management%20screen%2C%20event%20logging%2C%20industrial%20monitoring%20system%20interface&width=600&height=600&seq=instr-scada-3&orientation=squarish",
      "https://readdy.ai/api/search-image?query=SCADA%20trending%20and%20reporting%2C%20historical%20data%20charts%2C%20industrial%20process%20analytics%20dashboard&width=600&height=600&seq=instr-scada-4&orientation=squarish"
    ],
    description: "Vijeo Citect de Schneider Electric est une solution SCADA complète pour la supervision et le contrôle de process industriels complexes. Son interface graphique intuitive et ses capacités d'intégration en font le choix privilégié des grandes installations.",
    longDescription: "Cette plateforme SCADA de niveau entreprise offre une supervision en temps réel, une gestion avancée des alarmes, des rapports automatisés et une traçabilité complète. Compatible avec tous les protocoles industriels majeurs, elle s'intègre facilement dans votre infrastructure existante. Son architecture client-serveur permet une scalabilité illimitée.",
    features: [
      "Interface graphique intuitive et personnalisable",
      "Base de données temps réel haute performance",
      "Gestion avancée des alarmes et événements",
      "Rapports automatisés et historisation",
      "Support multi-protocoles (Modbus, OPC, Profinet)",
      "Architecture client-serveur redondante",
      "Accès web et mobile sécurisé",
      "Conformité FDA 21 CFR Part 11"
    ],
    technicalSpecs: {
      "Architecture": "Client-serveur distribuée",
      "Nombre de tags": "Illimité (selon licence)",
      "Protocoles supportés": "Modbus, OPC UA/DA, Profinet, EtherNet/IP",
      "Base de données": "SQL Server, Oracle",
      "Système d'exploitation": "Windows Server 2016/2019/2022",
      "Redondance": "Serveur, réseau, I/O",
      "Sécurité": "Authentification AD, cryptage SSL",
      "Accès distant": "Web HTML5, applications mobiles",
      "Conformité": "FDA 21 CFR Part 11, ISA-95"
    },
    applications: [
      "Supervision d'usines de production",
      "Gestion de l'énergie et utilities",
      "Traitement des eaux et stations d'épuration",
      "Industries pharmaceutiques et agroalimentaires",
      "Pétrochimie et raffineries",
      "Infrastructures critiques et smart cities"
    ],
    documents: [
      { name: "Brochure produit", icon: "ri-file-text-line" },
      { name: "Guide d'architecture système", icon: "ri-building-line" },
      { name: "Manuel d'administration", icon: "ri-settings-3-line" },
      { name: "Certifications et conformité", icon: "ri-shield-check-line" }
    ]
  }
];

export const ProductDetailPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const productId = searchParams.get('id');
  
  const product = allProducts.find(p => p.id === productId);
  
  const [selectedImage, setSelectedImage] = React.useState(0);
  const [activeTab, setActiveTab] = React.useState<'description' | 'specs' | 'applications'>('description');

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <i className="ri-error-warning-line text-6xl text-gray-400 mb-4"></i>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Produit non trouvé</h2>
          <button
            onClick={() => navigate(-1)}
            className="text-amber-600 hover:text-amber-700 font-medium"
          >
            ← Retour
          </button>
        </div>
      </div>
    );
  }

  const allImages = [product.image, ...product.gallery];

  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-8 py-4">
          <div className="flex items-center gap-2 text-sm">
            <button onClick={() => navigate('/')} className="text-gray-600 hover:text-amber-600">
              Accueil
            </button>
            <i className="ri-arrow-right-s-line text-gray-400"></i>
            <button onClick={() => navigate('/instrumentation')} className="text-gray-600 hover:text-amber-600">
              Instrumentation
            </button>
            <i className="ri-arrow-right-s-line text-gray-400"></i>
            <span className="text-gray-900 font-medium">{product.name}</span>
          </div>
        </div>
      </div>

      {/* Product Detail Section */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <div>
            <div className="bg-gray-50 rounded-2xl overflow-hidden mb-4 aspect-square">
              <img
                src={allImages[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="grid grid-cols-4 gap-3">
              {allImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === idx ? 'border-amber-600' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img src={img} alt={`View ${idx + 1}`} className="w-full h-full object-cover object-center" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full">
                {product.category}
              </span>
              <span className="text-sm text-gray-600 font-medium">{product.brand}</span>
            </div>
            
            <h1 className="text-4xl font-black text-gray-900 mb-3">
              {product.name}
            </h1>
            
            <p className="text-lg text-gray-600 mb-2">
              Modèle : <span className="font-bold text-gray-900">{product.model}</span>
            </p>
            
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-3xl font-black text-amber-900">{product.price}</span>
              <span className="text-sm text-gray-500">HT</span>
            </div>

            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              {product.description}
            </p>

            {/* Key Features */}
            <div className="bg-gray-50 rounded-xl p-6 mb-8">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Caractéristiques principales</h3>
              <ul className="space-y-2">
                {product.features.slice(0, 4).map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <i className="ri-checkbox-circle-fill text-green-600 text-xl flex-shrink-0 mt-0.5"></i>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <button className="flex-1 bg-amber-900 text-white font-bold py-4 px-6 rounded-lg hover:bg-amber-800 transition-colors whitespace-nowrap">
                <i className="ri-shopping-cart-line mr-2"></i>
                Demander un devis
              </button>
              <button className="flex-1 border-2 border-amber-900 text-amber-900 font-bold py-4 px-6 rounded-lg hover:bg-amber-900 hover:text-white transition-all whitespace-nowrap">
                <i className="ri-phone-line mr-2"></i>
                Nous contacter
              </button>
            </div>

            {/* Contact Info */}
            <div className="border-t border-gray-200 pt-6">
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <i className="ri-phone-line text-amber-600"></i>
                  <span>+237 684 09 22 77</span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="ri-mail-line text-amber-600"></i>
                  <span>info@sofipacsarl.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="border-t border-gray-200 pt-12">
          {/* Tab Navigation */}
          <div className="flex gap-2 mb-8 border-b border-gray-200">
            <button
              onClick={() => setActiveTab('description')}
              className={`px-6 py-3 font-bold transition-all whitespace-nowrap ${
                activeTab === 'description'
                  ? 'text-amber-900 border-b-2 border-amber-900'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Description détaillée
            </button>
            <button
              onClick={() => setActiveTab('specs')}
              className={`px-6 py-3 font-bold transition-all whitespace-nowrap ${
                activeTab === 'specs'
                  ? 'text-amber-900 border-b-2 border-amber-900'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Spécifications techniques
            </button>
            <button
              onClick={() => setActiveTab('applications')}
              className={`px-6 py-3 font-bold transition-all whitespace-nowrap ${
                activeTab === 'applications'
                  ? 'text-amber-900 border-b-2 border-amber-900'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Applications
            </button>
          </div>

          {/* Tab Content */}
          <div className="max-w-4xl">
            {activeTab === 'description' && (
              <div>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  {product.longDescription}
                </p>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Caractéristiques complètes</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <i className="ri-check-line text-green-600 text-xl flex-shrink-0 mt-0.5"></i>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'specs' && (
              <div>
                <div className="bg-gray-50 rounded-xl p-8">
                  <table className="w-full">
                    <tbody>
                      {Object.entries(product.technicalSpecs).map(([key, value], idx) => (
                        <tr key={idx} className="border-b border-gray-200 last:border-0">
                          <td className="py-4 pr-8 font-bold text-gray-900 w-1/3">{key}</td>
                          <td className="py-4 text-gray-700">{value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeTab === 'applications' && (
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Domaines d'application</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {product.applications.map((app, idx) => (
                    <div key={idx} className="flex items-start gap-3 bg-gray-50 rounded-lg p-4">
                      <i className="ri-arrow-right-circle-fill text-amber-600 text-xl flex-shrink-0 mt-0.5"></i>
                      <span className="text-gray-700 font-medium">{app}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Documents Section */}
        <div className="border-t border-gray-200 pt-12 mt-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Documentation technique</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {product.documents.map((doc, idx) => (
              <button
                key={idx}
                className="flex items-center gap-3 bg-gray-50 hover:bg-gray-100 rounded-lg p-4 transition-colors text-left"
              >
                <i className={`${doc.icon} text-2xl text-amber-600`}></i>
                <span className="text-gray-900 font-medium text-sm">{doc.name}</span>
                <i className="ri-download-line text-gray-400 ml-auto"></i>
              </button>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-3xl p-8 mt-12 border border-amber-200">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-black text-gray-900 mb-2">
                Besoin d'aide pour choisir ?
              </h3>
              <p className="text-gray-700">
                Nos ingénieurs sont à votre disposition pour vous conseiller sur le choix de l'instrumentation adaptée à vos besoins.
              </p>
            </div>
            <button className="bg-amber-900 text-white font-bold px-8 py-4 rounded-full hover:bg-amber-800 transition-colors whitespace-nowrap">
              <i className="ri-customer-service-2-line mr-2"></i>
              Consulter un expert
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetailPage;
