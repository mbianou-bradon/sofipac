import React, { useState, Suspense } from 'react';
import { Navigation } from '../../components/feature/Navigation';
import { Footer } from '../../components/feature/Footer';

export default function ProduitsPage() {
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['Tous', 'Automatisme', 'Électricité', 'Instrumentation', 'Hydraulique', 'Pneumatique', 'Robinetterie'];

  const allProducts = [
    // Automatisme (25+ produits)
    {
      name: 'Automate Schneider M221',
      category: 'Automatisme',
      description: 'Automate programmable compact pour applications industrielles moyennes',
      image: 'https://readdy.ai/api/search-image?query=schneider%20electric%20modicon%20M221%20PLC%20programmable%20logic%20controller%20industrial%20automation%20compact%20design%20professional%20product%20photography%20clean%20white%20background&width=300&height=300&seq=prod-m221&orientation=squarish',
      features: ['24 E/S', 'Ethernet intégré', 'Programming SoMachine'],
      price: 'Sur devis',
      brand: 'Schneider Electric'
    },
    {
      name: 'Automate Siemens S7-1200',
      category: 'Automatisme',
      description: 'CPU compacte haute performance pour automatisation moyenne',
      image: 'https://readdy.ai/api/search-image?query=siemens%20S7-1200%20PLC%20CPU%20compact%20high%20performance%20automation%20controller%20industrial%20grade%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-siemens-s7&orientation=squarish',
      features: ['CPU 1214C', 'PROFINET intégré', 'TIA Portal'],
      price: 'Sur devis',
      brand: 'Siemens'
    },
    {
      name: 'Automate ABB AC500',
      category: 'Automatisme',
      description: 'Système PLC modulaire pour applications complexes',
      image: 'https://readdy.ai/api/search-image?query=ABB%20AC500%20PLC%20modular%20system%20complex%20applications%20industrial%20automation%20controller%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-abb-ac500&orientation=squarish',
      features: ['Modulaire', 'Redondance', 'Multi-protocoles'],
      price: 'Sur devis',
      brand: 'ABB'
    },
    {
      name: 'Variateur ABB ACS580',
      category: 'Automatisme',
      description: 'Variateur de fréquence pour moteurs asynchrones triphasés',
      image: 'https://readdy.ai/api/search-image?query=ABB%20ACS580%20frequency%20drive%20variable%20frequency%20drive%20industrial%20motor%20control%20compact%20design%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-abb-acs580&orientation=squarish',
      features: ['0.75-250 kW', 'Contrôle vectoriel', 'Interface intuitive'],
      price: 'Sur devis',
      brand: 'ABB'
    },
    {
      name: 'Variateur Schneider ATV320',
      category: 'Automatisme',
      description: 'Variateur compact économique pour pompes et ventilateurs',
      image: 'https://readdy.ai/api/search-image?query=schneider%20electric%20ATV320%20variable%20frequency%20drive%20compact%20economic%20pumps%20fans%20motor%20control%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-schneider-atv320&orientation=squarish',
      features: ['0.18-15 kW', 'Contrôle U/f', 'Modbus RTU'],
      price: 'Sur devis',
      brand: 'Schneider Electric'
    },
    {
      name: 'Variateur Siemens G120C',
      category: 'Automatisme',
      description: 'Convertisseur de fréquence compact ultra-performant',
      image: 'https://readdy.ai/api/search-image?query=siemens%20G120C%20frequency%20converter%20compact%20ultra%20high%20performance%20motor%20drive%20industrial%20automation%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-siemens-g120c&orientation=squarish',
      features: ['0.55-132 kW', 'PROFINET', 'Sécurité intégrée'],
      price: 'Sur devis',
      brand: 'Siemens'
    },
    {
      name: 'Interface HMI Schneider HMIGTO',
      category: 'Automatisme',
      description: 'Écran tactile optimisé 12" couleur haute résolution',
      image: 'https://readdy.ai/api/search-image?query=schneider%20electric%20HMIGTO%20HMI%20touchscreen%2012%20inch%20color%20high%20resolution%20industrial%20display%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-schneider-hmigto&orientation=squarish',
      features: ['12" tactile', 'Ethernet', 'Vijeo Designer'],
      price: 'Sur devis',
      brand: 'Schneider Electric'
    },
    {
      name: 'Interface HMI Siemens TP700',
      category: 'Automatisme',
      description: 'Écran tactile 7" pour supervision industrielle',
      image: 'https://readdy.ai/api/search-image?query=siemens%20TP700%20HMI%20human%20machine%20interface%20touchscreen%20industrial%20display%20control%20panel%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-siemens-hmi&orientation=squarish',
      features: ['7" tactile', 'Ethernet', 'WinCC Runtime'],
      price: 'Sur devis',
      brand: 'Siemens'
    },
    {
      name: 'Interface HMI ABB CP635',
      category: 'Automatisme',
      description: 'Panel PC industriel 15" pour applications critiques',
      image: 'https://readdy.ai/api/search-image?query=ABB%20CP635%20industrial%20panel%20PC%2015%20inch%20critical%20applications%20robust%20industrial%20computer%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-abb-cp635&orientation=squarish',
      features: ['15" tactile', 'Intel Core i5', 'Windows 10 IoT'],
      price: 'Sur devis',
      brand: 'ABB'
    },
    {
      name: 'Capteur Sick WT100L',
      category: 'Automatisme',
      description: 'Capteur de distance laser haute précision',
      image: 'https://readdy.ai/api/search-image?query=sick%20WT100L%20laser%20distance%20sensor%20high%20precision%20industrial%20measurement%20device%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-sick-wt100l&orientation=squarish',
      features: ['Portée 100m', 'Précision ±3mm', 'IP67'],
      price: 'Sur devis',
      brand: 'Sick'
    },
    {
      name: 'Capteur Balluff BES M18',
      category: 'Automatisme',
      description: 'Capteur inductif M18 pour détection métaux',
      image: 'https://readdy.ai/api/search-image?query=balluff%20BES%20M18%20inductive%20sensor%20metal%20detection%20industrial%20proximity%20sensor%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-balluff-bes&orientation=squarish',
      features: ['M18x1', 'Portée 8mm', '10-30V DC'],
      price: 'Sur devis',
      brand: 'Balluff'
    },
    {
      name: 'Capteur Pepperl+Fuchs NBB4',
      category: 'Automatisme',
      description: 'Capteur inductif carré 40x40mm haute performance',
      image: 'https://readdy.ai/api/search-image?query=pepperl%20fuchs%20NBB4%20square%20inductive%20sensor%2040x40mm%20high%20performance%20industrial%20automation%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-pf-nbb4&orientation=squarish',
      features: ['40x40mm', 'Portée 15mm', 'Factor 1'],
      price: 'Sur devis',
      brand: 'Pepperl+Fuchs'
    },
    {
      name: 'Module E/S Beckhoff EK1100',
      category: 'Automatisme',
      description: 'Coupleur EtherCAT pour bus de terrain',
      image: 'https://readdy.ai/api/search-image?query=beckhoff%20EK1100%20ethercat%20coupler%20fieldbus%20terminal%20industrial%20automation%20module%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-beckhoff-ek1100&orientation=squarish',
      features: ['EtherCAT', '100 Mbit/s', 'Diagnostic LED'],
      price: 'Sur devis',
      brand: 'Beckhoff'
    },
    {
      name: 'Module E/S Wago 750-430',
      category: 'Automatisme',
      description: 'Module entrées analogiques 8 voies 4-20mA',
      image: 'https://readdy.ai/api/search-image?query=wago%20750-430%20analog%20input%20module%208%20channels%204-20mA%20industrial%20automation%20fieldbus%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-wago-750&orientation=squarish',
      features: ['8 entrées', '4-20mA', 'Résolution 16 bits'],
      price: 'Sur devis',
      brand: 'Wago'
    },
    {
      name: 'Servo-moteur Siemens 1FK7',
      category: 'Automatisme',
      description: 'Moteur synchrone servo haute dynamique',
      image: 'https://readdy.ai/api/search-image?query=siemens%201FK7%20servo%20motor%20synchronous%20high%20dynamic%20industrial%20motion%20control%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-siemens-servo&orientation=squarish',
      features: ['0.1-45 Nm', 'Encodeur absolu', 'Frein intégré'],
      price: 'Sur devis',
      brand: 'Siemens'
    },
    {
      name: 'Servo-variateur Schneider LXM32',
      category: 'Automatisme',
      description: 'Variateur servo Lexium 32 haute performance',
      image: 'https://readdy.ai/api/search-image?query=schneider%20electric%20LXM32%20servo%20drive%20lexium%2032%20high%20performance%20motion%20control%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-schneider-lxm32&orientation=squarish',
      features: ['0.1-7.5 kW', 'EtherCAT', 'STO intégré'],
      price: 'Sur devis',
      brand: 'Schneider Electric'
    },
    {
      name: 'Moteur-réducteur SEW R17',
      category: 'Automatisme',
      description: 'Motoréducteur hélicoïdal industriel robuste',
      image: 'https://readdy.ai/api/search-image?query=sew%20eurodrive%20R17%20helical%20gearmotor%20industrial%20robust%20motor%20reducer%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-sew-r17&orientation=squarish',
      features: ['0.12-4 kW', 'i=1.31-131', 'Classe IE3'],
      price: 'Sur devis',
      brand: 'SEW Eurodrive'
    },
    {
      name: 'Encodeur Heidenhain ROD 426',
      category: 'Automatisme',
      description: 'Encodeur rotatif incrémental haute résolution',
      image: 'https://readdy.ai/api/search-image?query=heidenhain%20ROD%20426%20rotary%20encoder%20incremental%20high%20resolution%20industrial%20measurement%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-heidenhain-rod&orientation=squarish',
      features: ['1024-5000 pts/tr', 'Arbre 6mm', 'IP64'],
      price: 'Sur devis',
      brand: 'Heidenhain'
    },
    {
      name: 'Barrière Sick C4000',
      category: 'Automatisme',
      description: 'Rideau lumineux de sécurité certifié SIL3',
      image: 'https://readdy.ai/api/search-image?query=sick%20C4000%20safety%20light%20curtain%20certified%20SIL3%20industrial%20safety%20barrier%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-sick-c4000&orientation=squarish',
      features: ['Hauteur 300-1800mm', 'Résolution 14mm', 'Cat 4'],
      price: 'Sur devis',
      brand: 'Sick'
    },
    {
      name: 'Relais Pilz PNOZ s30',
      category: 'Automatisme',
      description: 'Relais de sécurité configurable modulaire',
      image: 'https://readdy.ai/api/search-image?query=pilz%20PNOZ%20s30%20safety%20relay%20configurable%20modular%20industrial%20safety%20control%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-pilz-pnoz&orientation=squarish',
      features: ['Configurable', '30 fonctions', 'SIL 3'],
      price: 'Sur devis',
      brand: 'Pilz'
    },
    {
      name: 'Switch Hirschmann RS20',
      category: 'Automatisme',
      description: 'Commutateur Ethernet industriel manageable',
      image: 'https://readdy.ai/api/search-image?query=hirschmann%20RS20%20industrial%20ethernet%20switch%20manageable%20network%20infrastructure%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-hirschmann-rs20&orientation=squarish',
      features: ['20 ports', 'Gigabit', 'Redondance'],
      price: 'Sur devis',
      brand: 'Hirschmann'
    },
    {
      name: 'Passerelle Phoenix Contact FL MGUARD',
      category: 'Automatisme',
      description: 'Firewall industriel pour sécurité réseau',
      image: 'https://readdy.ai/api/search-image?query=phoenix%20contact%20FL%20mguard%20industrial%20firewall%20network%20security%20gateway%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-phoenix-mguard&orientation=squarish',
      features: ['Firewall VPN', '5 ports', 'IEC 62443'],
      price: 'Sur devis',
      brand: 'Phoenix Contact'
    },
    {
      name: 'Onduleur Schneider Smart-UPS',
      category: 'Automatisme',
      description: 'Alimentation sans interruption pour automatisme',
      image: 'https://readdy.ai/api/search-image?query=schneider%20electric%20smart%20UPS%20uninterruptible%20power%20supply%20automation%20backup%20power%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-schneider-ups&orientation=squarish',
      features: ['1-10 kVA', 'LCD display', 'SNMP'],
      price: 'Sur devis',
      brand: 'Schneider Electric'
    },
    {
      name: 'Automate Omron CJ2M',
      category: 'Automatisme',
      description: 'CPU modulaire haute vitesse Ethernet intégré',
      image: 'https://readdy.ai/api/search-image?query=omron%20CJ2M%20PLC%20CPU%20modular%20high%20speed%20ethernet%20integrated%20industrial%20automation%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-omron-cj2m&orientation=squarish',
      features: ['CPU haute vitesse', 'Ethernet/IP', 'CX-Programmer'],
      price: 'Sur devis',
      brand: 'Omron'
    },
    {
      name: 'Variateur Mitsubishi FR-E800',
      category: 'Automatisme',
      description: 'Convertisseur économique pour applications simples',
      image: 'https://readdy.ai/api/search-image?query=mitsubishi%20FR-E800%20frequency%20converter%20economical%20simple%20applications%20compact%20motor%20drive%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-mitsubishi-fre800&orientation=squarish',
      features: ['0.1-7.5 kW', 'Contrôle V/f', 'RS-485'],
      price: 'Sur devis',
      brand: 'Mitsubishi Electric'
    },

    // Électricité (25+ produits)
    {
      name: 'Disjoncteur Legrand DPX³ 250',
      category: 'Électricité',
      description: 'Disjoncteur de puissance 250A pour armoires électriques',
      image: 'https://readdy.ai/api/search-image?query=legrand%20DPX3%20250%20circuit%20breaker%20industrial%20electrical%20protection%20compact%20molded%20case%20breaker%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-legrand-dpx&orientation=squarish',
      features: ['250A', 'Débrochable', 'Seuil magnétothermique'],
      price: 'Sur devis',
      brand: 'Legrand'
    },
    {
      name: 'Disjoncteur Schneider NSX630',
      category: 'Électricité',
      description: 'Disjoncteur compact NSX 630A haute performance',
      image: 'https://readdy.ai/api/search-image?query=schneider%20electric%20NSX630%20compact%20circuit%20breaker%20630A%20high%20performance%20industrial%20electrical%20protection%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-schneider-nsx630&orientation=squarish',
      features: ['630A', 'Micrologic', 'Communication'],
      price: 'Sur devis',
      brand: 'Schneider Electric'
    },
    {
      name: 'Disjoncteur ABB Tmax XT4',
      category: 'Électricité',
      description: 'Disjoncteur boîtier moulé 400A technologie avancée',
      image: 'https://readdy.ai/api/search-image?query=ABB%20Tmax%20XT4%20molded%20case%20circuit%20breaker%20400A%20advanced%20technology%20industrial%20protection%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-abb-tmax&orientation=squarish',
      features: ['400A', 'Ekip Touch', 'Modularité'],
      price: 'Sur devis',
      brand: 'ABB'
    },
    {
      name: 'Contacteur Schneider LC1D32',
      category: 'Électricité',
      description: 'Contacteur tripolaire 32A pour commande moteur',
      image: 'https://readdy.ai/api/search-image?query=schneider%20electric%20LC1D32%20contactor%20three%20pole%20motor%20control%20electrical%20component%20industrial%20grade%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-schneider-contactor&orientation=squarish',
      features: ['32A', 'Tripolaire', 'Bobine 24V DC'],
      price: 'Sur devis',
      brand: 'Schneider Electric'
    },
    {
      name: 'Contacteur ABB AF95',
      category: 'Électricité',
      description: 'Contacteur haute performance 95A AF-Line',
      image: 'https://readdy.ai/api/search-image?query=ABB%20AF95%20high%20performance%20contactor%2095A%20AF-line%20industrial%20motor%20control%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-abb-af95&orientation=squarish',
      features: ['95A', '4 pôles', 'Durabilité élevée'],
      price: 'Sur devis',
      brand: 'ABB'
    },
    {
      name: 'Contacteur Siemens 3RT2',
      category: 'Électricité',
      description: 'Contacteur de puissance SIRIUS 3RT2 robuste',
      image: 'https://readdy.ai/api/search-image?query=siemens%203RT2%20power%20contactor%20SIRIUS%20robust%20industrial%20motor%20control%20electrical%20component%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-siemens-3rt2&orientation=squarish',
      features: ['25-170A', 'Haute fiabilité', 'Maintenance réduite'],
      price: 'Sur devis',
      brand: 'Siemens'
    },
    {
      name: 'Relais de Protection ABB REF615',
      category: 'Électricité',
      description: 'Relais numérique de protection et contrôle réseau',
      image: 'https://readdy.ai/api/search-image?query=ABB%20REF615%20protection%20relay%20digital%20numerical%20relay%20electrical%20protection%20industrial%20control%20device%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-abb-relay&orientation=squarish',
      features: ['Protection 87/50/51', 'Ethernet', 'IEC 61850'],
      price: 'Sur devis',
      brand: 'ABB'
    },
    {
      name: 'Relais Schneider Sepam 1000+',
      category: 'Électricité',
      description: 'Relais de protection numérique multifonction',
      image: 'https://readdy.ai/api/search-image?query=schneider%20electric%20sepam%201000%20plus%20digital%20protection%20relay%20multifunction%20industrial%20electrical%20protection%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-schneider-sepam&orientation=squarish',
      features: ['Protection complète', 'Mesure', 'Communication IEC'],
      price: 'Sur devis',
      brand: 'Schneider Electric'
    },
    {
      name: 'Transformateur Legrand 400VA',
      category: 'Électricité',
      description: 'Transformateur de sécurité monophasé 230/24V',
      image: 'https://readdy.ai/api/search-image?query=legrand%20400VA%20safety%20transformer%20single%20phase%20230V%2024V%20industrial%20electrical%20component%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-legrand-transfo&orientation=squarish',
      features: ['400VA', '230/24V', 'IP20'],
      price: 'Sur devis',
      brand: 'Legrand'
    },
    {
      name: 'Fusible Mersen A50P',
      category: 'Électricité',
      description: 'Fusible aM 50A protection moteur cylindrique',
      image: 'https://readdy.ai/api/search-image?query=mersen%20A50P%20fuseaM%2050A%20motor%20protection%20cylindrical%20industrial%20electrical%20protection%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-mersen-fusible&orientation=squarish',
      features: ['50A aM', '14x51mm', 'Indicateur fusion'],
      price: 'Sur devis',
      brand: 'Mersen'
    },
    {
      name: 'Parafoudre Schneider iPRD',
      category: 'Électricité',
      description: 'Dispositif protection foudre modulaire DIN',
      image: 'https://readdy.ai/api/search-image?query=schneider%20electric%20iPRD%20surge%20protector%20lightning%20protection%20modular%20DIN%20rail%20industrial%20electrical%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-schneider-iprd&orientation=squarish',
      features: ['Type 1+2', '40 kA', 'Déconnecteur'],
      price: 'Sur devis',
      brand: 'Schneider Electric'
    },
    {
      name: 'Différentiel Legrand DX³',
      category: 'Électricité',
      description: 'Interrupteur différentiel 40A 30mA type A',
      image: 'https://readdy.ai/api/search-image?query=legrand%20DX3%20differential%20switch%2040A%2030mA%20type%20A%20electrical%20safety%20protection%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-legrand-dx3&orientation=squarish',
      features: ['40A', '30mA', 'Type A'],
      price: 'Sur devis',
      brand: 'Legrand'
    },
    {
      name: 'Armoire Rittal TS8',
      category: 'Électricité',
      description: 'Armoire électrique modulaire acier 800x2000mm',
      image: 'https://readdy.ai/api/search-image?query=rittal%20TS8%20modular%20steel%20electrical%20enclosure%20800x2000mm%20industrial%20cabinet%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-rittal-ts8&orientation=squarish',
      features: ['800x2000mm', 'IP55', 'Modulaire'],
      price: 'Sur devis',
      brand: 'Rittal'
    },
    {
      name: 'Coffret Schneider Spacial S3D',
      category: 'Électricité',
      description: 'Coffret polyester 300x400x200 étanche IP66',
      image: 'https://readdy.ai/api/search-image?query=schneider%20electric%20spacial%20S3D%20polyester%20enclosure%20300x400x200%20waterproof%20IP66%20industrial%20electrical%20box%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-schneider-s3d&orientation=squarish',
      features: ['300x400x200', 'IP66', 'Polyester'],
      price: 'Sur devis',
      brand: 'Schneider Electric'
    },
    {
      name: 'Borniers Phoenix Contact PTFIX',
      category: 'Électricité',
      description: 'Borniers à vis 4mm² rail DIN gris',
      image: 'https://readdy.ai/api/search-image?query=phoenix%20contact%20PTFIX%20screw%20terminal%20blocks%204mm2%20DIN%20rail%20grey%20electrical%20connection%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-phoenix-ptfix&orientation=squarish',
      features: ['4mm²', 'Rail DIN', 'Vis'],
      price: 'Sur devis',
      brand: 'Phoenix Contact'
    },
    {
      name: 'Câble Nexans U-1000 R2V',
      category: 'Électricité',
      description: 'Câble électrique rigide 3G2.5mm² isolation PRC',
      image: 'https://readdy.ai/api/search-image?query=nexans%20U-1000%20R2V%20rigid%20electrical%20cable%203G2.5mm2%20PRC%20insulation%20industrial%20wiring%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-nexans-r2v&orientation=squarish',
      features: ['3G2.5mm²', 'Rigide', 'PRC'],
      price: 'Sur devis',
      brand: 'Nexans'
    },
    {
      name: 'Goulotte Legrand DLP',
      category: 'Électricité',
      description: 'Goulotte PVC blanche 80x60mm avec couvercle',
      image: 'https://readdy.ai/api/search-image?query=legrand%20DLP%20PVC%20cable%20trunking%20white%2080x60mm%20with%20cover%20electrical%20cable%20management%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-legrand-dlp&orientation=squarish',
      features: ['80x60mm', 'PVC blanc', 'Couvercle'],
      price: 'Sur devis',
      brand: 'Legrand'
    },
    {
      name: 'Prise Legrand Hypra IP44',
      category: 'Électricité',
      description: 'Prise industrielle 32A 3P+T 400V étanche',
      image: 'https://readdy.ai/api/search-image?query=legrand%20hypra%20IP44%20industrial%20socket%2032A%203P%20T%20400V%20waterproof%20electrical%20connector%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-legrand-hypra&orientation=squarish',
      features: ['32A', '3P+T', 'IP44'],
      price: 'Sur devis',
      brand: 'Legrand'
    },
    {
      name: 'Éclairage Zumtobel TECTON',
      category: 'Électricité',
      description: 'Luminaire LED industriel 150W 4000K IP65',
      image: 'https://readdy.ai/api/search-image?query=zumtobel%20tecton%20LED%20industrial%20luminaire%20150W%204000K%20IP65%20professional%20lighting%20fixture%20clean%20background&width=300&height=300&seq=prod-zumtobel-tecton&orientation=squarish',
      features: ['150W LED', '4000K', 'IP65'],
      price: 'Sur devis',
      brand: 'Zumtobel'
    },
    {
      name: 'Compteur Schneider PM8000',
      category: 'Électricité',
      description: 'Analyseur réseau multifonction classe 0.2S',
      image: 'https://readdy.ai/api/search-image?query=schneider%20electric%20PM8000%20network%20analyzer%20multifunction%20class%200.2S%20power%20meter%20industrial%20measurement%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-schneider-pm8000&orientation=squarish',
      features: ['Classe 0.2S', 'Ethernet', 'Modbus TCP'],
      price: 'Sur devis',
      brand: 'Schneider Electric'
    },
    {
      name: 'Onduleur APC Smart-UPS RT',
      category: 'Électricité',
      description: 'UPS online double conversion 10kVA rack',
      image: 'https://readdy.ai/api/search-image?query=apc%20smart%20UPS%20RT%20online%20double%20conversion%2010kVA%20rack%20mount%20uninterruptible%20power%20supply%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-apc-smart-rt&orientation=squarish',
      features: ['10kVA', 'Online', 'Rack 6U'],
      price: 'Sur devis',
      brand: 'APC'
    },
    {
      name: 'Démarreur Siemens 3RW30',
      category: 'Électricité',
      description: 'Démarreur progressif électronique 22kW',
      image: 'https://readdy.ai/api/search-image?query=siemens%203RW30%20soft%20starter%20electronic%20progressive%2022kW%20motor%20control%20industrial%20electrical%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-siemens-3rw30&orientation=squarish',
      features: ['22kW', 'Soft start', 'Bypass intégré'],
      price: 'Sur devis',
      brand: 'Siemens'
    },
    {
      name: 'Sectionneur Schneider Vario',
      category: 'Électricité',
      description: 'Interrupteur sectionneur rotatif 32A 3P',
      image: 'https://readdy.ai/api/search-image?query=schneider%20electric%20vario%20rotary%20disconnect%20switch%2032A%203P%20electrical%20isolation%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-schneider-vario&orientation=squarish',
      features: ['32A', '3P', 'Cadenassable'],
      price: 'Sur devis',
      brand: 'Schneider Electric'
    },
    {
      name: 'Moteur ABB M3BP',
      category: 'Électricité',
      description: 'Moteur asynchrone triphasé 7.5kW 1500 tr/min',
      image: 'https://readdy.ai/api/search-image?query=ABB%20M3BP%20three%20phase%20asynchronous%20motor%207.5kW%201500%20rpm%20industrial%20electric%20motor%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-abb-m3bp&orientation=squarish',
      features: ['7.5kW', '1500 tr/min', 'IE3'],
      price: 'Sur devis',
      brand: 'ABB'
    },
    {
      name: 'Relais temporisé Finder 80.91',
      category: 'Électricité',
      description: 'Relais multifonction temporisé 16A 2 contacts',
      image: 'https://readdy.ai/api/search-image?query=finder%2080.91%20multifunction%20timer%20relay%2016A%202%20contacts%20industrial%20control%20relay%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-finder-8091&orientation=squarish',
      features: ['16A', '2 NO/NC', 'Multifonction'],
      price: 'Sur devis',
      brand: 'Finder'
    },

    // Instrumentation (25+ produits)
    {
      name: 'Capteur WIKA P-30',
      category: 'Instrumentation',
      description: 'Transmetteur de pression haute précision pour applications industrielles',
      image: 'https://readdy.ai/api/search-image?query=WIKA%20P-30%20pressure%20transmitter%20industrial%20sensor%20stainless%20steel%20construction%20precision%20measurement%20instrument%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-wika-p30&orientation=squarish',
      features: ['0-10 bar', '4-20mA', 'IP67', 'Acier inoxydable'],
      price: 'Sur devis',
      brand: 'WIKA'
    },
    {
      name: 'Transmetteur Endress+Hauser PMC71',
      category: 'Instrumentation',
      description: 'Transmetteur pression absolue haute stabilité',
      image: 'https://readdy.ai/api/search-image?query=endress%20hauser%20PMC71%20absolute%20pressure%20transmitter%20high%20stability%20industrial%20measurement%20sensor%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-eh-pmc71&orientation=squarish',
      features: ['0-100 bar abs', 'HART/PROFIBUS', 'Précision 0.075%'],
      price: 'Sur devis',
      brand: 'Endress+Hauser'
    },
    {
      name: 'Manomètre WIKA 232.53',
      category: 'Instrumentation',
      description: 'Manomètre à membrane acier inox process',
      image: 'https://readdy.ai/api/search-image?query=wika%20232.53%20diaphragm%20pressure%20gauge%20stainless%20steel%20process%20industrial%20measurement%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-wika-23253&orientation=squarish',
      features: ['0-25 bar', 'Ø160mm', 'Membrane inox'],
      price: 'Sur devis',
      brand: 'WIKA'
    },
    {
      name: 'Débitmètre Krohne OPTIFLUX 4300',
      category: 'Instrumentation',
      description: 'Débitmètre électromagnétique pour liquides conducteurs',
      image: 'https://readdy.ai/api/search-image?query=krohne%20OPTIFLUX%204300%20electromagnetic%20flow%20meter%20industrial%20measurement%20device%20stainless%20steel%20flanged%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-krohne-flow&orientation=squarish',
      features: ['DN15-2000', 'HART/PROFIBUS', 'Précision ±0.2%'],
      price: 'Sur devis',
      brand: 'Krohne'
    },
    {
      name: 'Débitmètre Endress+Hauser Proline t-mass 65F',
      category: 'Instrumentation',
      description: 'Débitmètre massique Coriolis haute performance',
      image: 'https://readdy.ai/api/search-image?query=endress%20hauser%20proline%20t-mass%2065F%20coriolis%20mass%20flowmeter%20high%20performance%20industrial%20measurement%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-eh-tmass65f&orientation=squarish',
      features: ['DN8-DN150', 'Précision ±0.1%', 'Heartbeat Technology'],
      price: 'Sur devis',
      brand: 'Endress+Hauser'
    },
    {
      name: 'Débitmètre Sick FLOWSIC100',
      category: 'Instrumentation',
      description: 'Débitmètre à ultrasons pour gaz et vapeurs',
      image: 'https://readdy.ai/api/search-image?query=sick%20flowsic100%20ultrasonic%20flowmeter%20gas%20vapor%20measurement%20industrial%20flow%20sensor%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-sick-flowsic&orientation=squarish',
      features: ['0-100 m/s', 'Sans pièce mobile', 'Haute température'],
      price: 'Sur devis',
      brand: 'Sick'
    },
    {
      name: 'Analyseur Endress+Hauser CPM253',
      category: 'Instrumentation',
      description: 'Capteur de pH/ORP pour process industriels',
      image: 'https://readdy.ai/api/search-image?query=endress%20hauser%20CPM253%20pH%20ORP%20analyzer%20industrial%20process%20measurement%20sensor%20stainless%20steel%20construction%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-endress-ph&orientation=squarish',
      features: ['pH 0-14', 'Température compensée', 'Memosens'],
      price: 'Sur devis',
      brand: 'Endress+Hauser'
    },
    {
      name: 'Analyseur ABB AX460',
      category: 'Instrumentation',
      description: 'Analyseur d\'oxygène dissous process',
      image: 'https://readdy.ai/api/search-image?query=abb%20AX460%20dissolved%20oxygen%20analyzer%20process%20measurement%20industrial%20water%20treatment%20sensor%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-abb-ax460&orientation=squarish',
      features: ['0-20 ppm O2', 'Auto-calibration', 'Memosens'],
      price: 'Sur devis',
      brand: 'ABB'
    },
    {
      name: 'Thermomètre Jumo Pt100',
      category: 'Instrumentation',
      description: 'Sonde température résistance platine classe A',
      image: 'https://readdy.ai/api/search-image?query=jumo%20pt100%20temperature%20probe%20platinum%20resistance%20class%20A%20industrial%20sensor%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-jumo-pt100&orientation=squarish',
      features: ['-200/+850°C', 'Classe A', 'Ø6mm'],
      price: 'Sur devis',
      brand: 'Jumo'
    },
    {
      name: 'Thermocouple Omega K-Type',
      category: 'Instrumentation',
      description: 'Thermocouple type K gaine inox haute température',
      image: 'https://readdy.ai/api/search-image?query=omega%20K-type%20thermocouple%20stainless%20steel%20sheath%20high%20temperature%20industrial%20sensor%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-omega-ktype&orientation=squarish',
      features: ['-200/+1200°C', 'Type K', 'Gaine inox'],
      price: 'Sur devis',
      brand: 'Omega'
    },
    {
      name: 'Régulateur Jumo IMAGO 500',
      category: 'Instrumentation',
      description: 'Régulateur PID universel multivoies',
      image: 'https://readdy.ai/api/search-image?query=jumo%20imago%20500%20PID%20controller%20universal%20multi-channel%20process%20controller%20industrial%20automation%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-jumo-imago500&orientation=squarish',
      features: ['4 voies', 'Écran couleur', 'Modbus RTU'],
      price: 'Sur devis',
      brand: 'Jumo'
    },
    {
      name: 'Enregistreur Yokogawa DX2000',
      category: 'Instrumentation',
      description: 'Enregistreur paperless 12 voies universelles',
      image: 'https://readdy.ai/api/search-image?query=yokogawa%20DX2000%20paperless%20recorder%2012%20channels%20universal%20data%20logger%20industrial%20monitoring%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-yokogawa-dx2000&orientation=squarish',
      features: ['12 voies', 'Écran 5.7"', 'Ethernet'],
      price: 'Sur devis',
      brand: 'Yokogawa'
    },
    {
      name: 'Pesage HBM C16A',
      category: 'Instrumentation',
      description: 'Capteur de force compression 50kN aluminium',
      image: 'https://readdy.ai/api/search-image?query=hbm%20C16A%20force%20sensor%20compression%2050kN%20aluminum%20load%20cell%20industrial%20weighing%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-hbm-c16a&orientation=squarish',
      features: ['50kN', 'Classe C3', 'IP67'],
      price: 'Sur devis',
      brand: 'HBM'
    },
    {
      name: 'Radar Vega VEGAPULS 64',
      category: 'Instrumentation',
      description: 'Radar 80GHz mesure niveau liquides solides',
      image: 'https://readdy.ai/api/search-image?query=vega%20vegapuls%2064%20radar%20level%20sensor%2080GHz%20liquids%20solids%20measurement%20industrial%20tank%20gauging%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-vega-vegapuls64&orientation=squarish',
      features: ['80GHz', 'Portée 120m', 'Précision ±2mm'],
      price: 'Sur devis',
      brand: 'Vega'
    },
    {
      name: 'Ultrasons Pepperl+Fuchs UC2000',
      category: 'Instrumentation',
      description: 'Capteur niveau ultrasons longue portée',
      image: 'https://readdy.ai/api/search-image?query=pepperl%20fuchs%20UC2000%20ultrasonic%20level%20sensor%20long%20range%20tank%20measurement%20industrial%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-pf-uc2000&orientation=squarish',
      features: ['Portée 8m', '4-20mA', 'IP67'],
      price: 'Sur devis',
      brand: 'Pepperl+Fuchs'
    },
    {
      name: 'Spectromètre ABB MB3600',
      category: 'Instrumentation',
      description: 'Analyseur FTIR multi-composants process',
      image: 'https://readdy.ai/api/search-image?query=abb%20MB3600%20FTIR%20analyzer%20multi-component%20process%20spectroscopy%20industrial%20measurement%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-abb-mb3600&orientation=squarish',
      features: ['FTIR', 'Multi-composants', 'Ex d'],
      price: 'Sur devis',
      brand: 'ABB'
    },
    {
      name: 'Chromatographe Siemens MAXUM',
      category: 'Instrumentation',
      description: 'Chromatographe en phase gazeuse process',
      image: 'https://readdy.ai/api/search-image?query=siemens%20maxum%20gas%20chromatograph%20process%20analysis%20industrial%20laboratory%20equipment%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-siemens-maxum&orientation=squarish',
      features: ['GC process', 'Multi-stream', 'Auto-calibration'],
      price: 'Sur devis',
      brand: 'Siemens'
    },
    {
      name: 'Turbidimètre Hach 2100AN',
      category: 'Instrumentation',
      description: 'Turbidimètre process ISO 7027 eau potable',
      image: 'https://readdy.ai/api/search-image?query=hach%202100AN%20turbidimeter%20process%20ISO%207027%20drinking%20water%20quality%20measurement%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-hach-2100an&orientation=squarish',
      features: ['0-1000 NTU', 'ISO 7027', '4-20mA'],
      price: 'Sur devis',
      brand: 'Hach'
    },
    {
      name: 'Conductimètre Endress+Hauser CLS21D',
      category: 'Instrumentation',
      description: 'Capteur conductivité 2 électrodes Pt/Pt',
      image: 'https://readdy.ai/api/search-image?query=endress%20hauser%20CLS21D%20conductivity%20sensor%202%20electrodes%20platinum%20process%20measurement%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-eh-cls21d&orientation=squarish',
      features: ['0-2000 µS/cm', 'Électrodes Pt', 'Memosens'],
      price: 'Sur devis',
      brand: 'Endress+Hauser'
    },
    {
      name: 'Hygromètre Vaisala HMT330',
      category: 'Instrumentation',
      description: 'Transmetteur humidité température process',
      image: 'https://readdy.ai/api/search-image?query=vaisala%20HMT330%20humidity%20temperature%20transmitter%20process%20measurement%20industrial%20sensor%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-vaisala-hmt330&orientation=squarish',
      features: ['0-100% HR', '-70/+180°C', 'Écran LCD'],
      price: 'Sur devis',
      brand: 'Vaisala'
    },
    {
      name: 'Baromètre Druck DPharp',
      category: 'Instrumentation',
      description: 'Transmetteur pression barométrique référence',
      image: 'https://readdy.ai/api/search-image?query=druck%20dpharp%20barometric%20pressure%20transmitter%20reference%20standard%20industrial%20measurement%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-druck-dpharp&orientation=squarish',
      features: ['700-1100 mbar', 'Précision ±0.01%', 'Référence'],
      price: 'Sur devis',
      brand: 'Druck'
    },
    {
      name: 'Viscosimètre Anton Paar SVM',
      category: 'Instrumentation',
      description: 'Viscosimètre process vibrant haute précision',
      image: 'https://readdy.ai/api/search-image?query=anton%20paar%20SVM%20process%20viscometer%20vibrating%20high%20precision%20industrial%20measurement%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-antonpaar-svm&orientation=squarish',
      features: ['0.2-10000 cP', 'Vibrant', '±0.35%'],
      price: 'Sur devis',
      brand: 'Anton Paar'
    },
    {
      name: 'Densimètre Krohne OPTIMASS 6400',
      category: 'Instrumentation',
      description: 'Densimètre Coriolis process haute performance',
      image: 'https://readdy.ai/api/search-image?query=krohne%20optimass%206400%20coriolis%20density%20meter%20high%20performance%20process%20measurement%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-krohne-optimass&orientation=squarish',
      features: ['DN8-DN150', 'Précision ±0.0005 g/cm³', 'HART/FF'],
      price: 'Sur devis',
      brand: 'Krohne'
    },
    {
      name: 'Calibrateur Beamex MC6',
      category: 'Instrumentation',
      description: 'Calibrateur multifonction portable documenté',
      image: 'https://readdy.ai/api/search-image?query=beamex%20MC6%20multifunction%20portable%20calibrator%20documented%20precision%20measurement%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-beamex-mc6&orientation=squarish',
      features: ['Multifonction', 'Documentation auto', 'HART'],
      price: 'Sur devis',
      brand: 'Beamex'
    },
    {
      name: 'Étalon Fluke 754',
      category: 'Instrumentation',
      description: 'Calibrateur process HART communicant portable',
      image: 'https://readdy.ai/api/search-image?query=fluke%20754%20process%20calibrator%20hart%20communicator%20portable%20precision%20instrument%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-fluke-754&orientation=squarish',
      features: ['HART', 'mA/V/Ω/T', 'Portable'],
      price: 'Sur devis',
      brand: 'Fluke'
    },

    // Hydraulique (25+ produits)  
    {
      name: 'Pompe Grundfos CR',
      category: 'Hydraulique',
      description: 'Pompe centrifuge multicellulaire verticale haute performance',
      image: 'https://readdy.ai/api/search-image?query=grundfos%20CR%20centrifugal%20pump%20vertical%20multistage%20high%20performance%20industrial%20pump%20stainless%20steel%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-grundfos-cr&orientation=squarish',
      features: ['Débit 1-40 m³/h', 'Hauteur 150m', 'Rendement élevé'],
      price: 'Sur devis',
      brand: 'Grundfos'
    },
    {
      name: 'Pompe Wilo MHI',
      category: 'Hydraulique',
      description: 'Pompe multicellulaire horizontale haute pression',
      image: 'https://readdy.ai/api/search-image?query=wilo%20MHI%20horizontal%20multistage%20pump%20high%20pressure%20industrial%20water%20pump%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-wilo-mhi&orientation=squarish',
      features: ['Débit 5-500 m³/h', 'Pression 40 bar', 'Inox 316'],
      price: 'Sur devis',
      brand: 'Wilo'
    },
    {
      name: 'Pompe KSB Etanorm',
      category: 'Hydraulique',
      description: 'Pompe centrifuge normalisée process industriel',
      image: 'https://readdy.ai/api/search-image?query=ksb%20etanorm%20centrifugal%20pump%20normalized%20process%20industrial%20standard%20pump%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-ksb-etanorm&orientation=squarish',
      features: ['DN32-DN500', 'DIN EN 733', 'Fonte/Inox'],
      price: 'Sur devis',
      brand: 'KSB'
    },
    {
      name: 'Pompe Sulzer CPT',
      category: 'Hydraulique',
      description: 'Pompe process chimique ANSI/ISO résistante',
      image: 'https://readdy.ai/api/search-image?query=sulzer%20CPT%20chemical%20process%20pump%20ANSI%20ISO%20resistant%20industrial%20pump%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-sulzer-cpt&orientation=squarish',
      features: ['ANSI/ISO', 'Chimique', 'Plan API 682'],
      price: 'Sur devis',
      brand: 'Sulzer'
    },
    {
      name: 'Filtre Parker 926169',
      category: 'Hydraulique',
      description: 'Filtre hydraulique haute performance pour circuits industriels',
      image: 'https://readdy.ai/api/search-image?query=parker%20hydraulic%20filter%20926169%20industrial%20filtration%20system%20high%20performance%20metal%20construction%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-parker-filter&orientation=squarish',
      features: ['10 microns', 'Débit 100 L/min', 'Pression 350 bar'],
      price: 'Sur devis',
      brand: 'Parker'
    },
    {
      name: 'Filtre Hydac 0160D',
      category: 'Hydraulique',
      description: 'Élément filtrant return filter 10µm',
      image: 'https://readdy.ai/api/search-image?query=hydac%200160D%20filter%20element%20return%20filter%2010%20micron%20hydraulic%20filtration%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-hydac-0160d&orientation=squarish',
      features: ['10µm', 'Débit 160 L/min', 'βx≥200'],
      price: 'Sur devis',
      brand: 'Hydac'
    },
    {
      name: 'Vérin Bosch Rexroth CDT3',
      category: 'Hydraulique',
      description: 'Vérin hydraulique double effet haute pression',
      image: 'https://readdy.ai/api/search-image?query=bosch%20rexroth%20CDT3%20hydraulic%20cylinder%20double%20acting%20high%20pressure%20industrial%20actuator%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-bosch-cylinder&orientation=squarish',
      features: ['Ø32-320mm', 'Pression 350 bar', 'Course 2000mm'],
      price: 'Sur devis',
      brand: 'Bosch Rexroth'
    },
    {
      name: 'Vérin Parker HTR',
      category: 'Hydraulique',
      description: 'Vérin hydraulique tie-rod standard ISO',
      image: 'https://readdy.ai/api/search-image?query=parker%20HTR%20hydraulic%20cylinder%20tie-rod%20standard%20ISO%20industrial%20actuator%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-parker-htr&orientation=squarish',
      features: ['ISO 6020-2', 'Ø32-250mm', 'Pression 250 bar'],
      price: 'Sur devis',
      brand: 'Parker'
    },
    {
      name: 'Distributeur Parker D1VW',
      category: 'Hydraulique',
      description: 'Électrodistributeur 4/3 proportionnel servo',
      image: 'https://readdy.ai/api/search-image?query=parker%20D1VW%20servo%20valve%204%2F3%20proportional%20electrohydraulic%20directional%20valve%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-parker-d1vw&orientation=squarish',
      features: ['4/3 voies', 'Proportionnel', 'Débit 40 L/min'],
      price: 'Sur devis',
      brand: 'Parker'
    },
    {
      name: 'Distributeur Bosch 4WE6',
      category: 'Hydraulique',
      description: 'Électrodistributeur 4/2 NG6 24V DC',
      image: 'https://readdy.ai/api/search-image?query=bosch%20rexroth%204WE6%20directional%20valve%204%2F2%20NG6%2024V%20DC%20hydraulic%20control%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-bosch-4we6&orientation=squarish',
      features: ['4/2 voies', 'NG6', '24V DC'],
      price: 'Sur devis',
      brand: 'Bosch Rexroth'
    },
    {
      name: 'Pompe à piston Bosch A10V',
      category: 'Hydraulique',
      description: 'Pompe à cylindrée variable axiale 71cc/tr',
      image: 'https://readdy.ai/api/search-image?query=bosch%20rexroth%20A10V%20axial%20piston%20pump%20variable%20displacement%2071cc%20hydraulic%20pump%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-bosch-a10v&orientation=squarish',
      features: ['71cc/tr', 'Variable', 'Pression 350 bar'],
      price: 'Sur devis',
      brand: 'Bosch Rexroth'
    },
    {
      name: 'Moteur hydraulique Parker TG',
      category: 'Hydraulique',
      description: 'Moteur à engrenages externe robuste',
      image: 'https://readdy.ai/api/search-image?query=parker%20TG%20hydraulic%20motor%20external%20gear%20robust%20industrial%20motor%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-parker-tg&orientation=squarish',
      features: ['16-125 cm³/tr', 'Pression 250 bar', '3000 tr/min'],
      price: 'Sur devis',
      brand: 'Parker'
    },
    {
      name: 'Réducteur de pression Bosch ZDR',
      category: 'Hydraulique',
      description: 'Réducteur pression pilotée NG10 0-315 bar',
      image: 'https://readdy.ai/api/search-image?query=bosch%20rexroth%20ZDR%20pressure%20reducing%20valve%20pilot%20operated%20NG10%20hydraulic%20control%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-bosch-zdr&orientation=squarish',
      features: ['NG10', '0-315 bar', 'Pilotée'],
      price: 'Sur devis',
      brand: 'Bosch Rexroth'
    },
    {
      name: 'Limiteur Parker RDM',
      category: 'Hydraulique',
      description: 'Soupape de sécurité tarée directe NG6',
      image: 'https://readdy.ai/api/search-image?query=parker%20RDM%20relief%20valve%20direct%20acting%20NG6%20hydraulic%20safety%20valve%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-parker-rdm&orientation=squarish',
      features: ['NG6', '30-350 bar', 'Directe'],
      price: 'Sur devis',
      brand: 'Parker'
    },
    {
      name: 'Accumulateur Hydac SB',
      category: 'Hydraulique',
      description: 'Accumulateur à vessie 1L 350 bar',
      image: 'https://readdy.ai/api/search-image?query=hydac%20SB%20bladder%20accumulator%201L%20350%20bar%20hydraulic%20energy%20storage%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-hydac-sb&orientation=squarish',
      features: ['1L', 'Vessie', 'Pression 350 bar'],
      price: 'Sur devis',
      brand: 'Hydac'
    },
    {
      name: 'Refroidisseur Hydac OK-EL',
      category: 'Hydraulique',
      description: 'Échangeur huile/air aluminium 15kW',
      image: 'https://readdy.ai/api/search-image?query=hydac%20OK-EL%20oil%20air%20heat%20exchanger%20aluminum%2015kW%20hydraulic%20cooling%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-hydac-okel&orientation=squarish',
      features: ['15kW', 'Huile/air', 'Aluminium'],
      price: 'Sur devis',
      brand: 'Hydac'
    },
    {
      name: 'Pressostat Danfoss KP',
      category: 'Hydraulique',
      description: 'Pressostat différentiel réglable 0.5-8 bar',
      image: 'https://readdy.ai/api/search-image?query=danfoss%20KP%20differential%20pressure%20switch%20adjustable%200.5-8%20bar%20hydraulic%20control%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-danfoss-kp&orientation=squarish',
      features: ['0.5-8 bar', 'Différentiel', '2 contacts'],
      price: 'Sur devis',
      brand: 'Danfoss'
    },
    {
      name: 'Débit-mètre Hydac EVS',
      category: 'Hydraulique',
      description: 'Transmetteur débit turbine 5-100 L/min',
      image: 'https://readdy.ai/api/search-image?query=hydac%20EVS%20flow%20transmitter%20turbine%205-100%20L%2Fmin%20hydraulic%20flow%20measurement%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-hydac-evs&orientation=squarish',
      features: ['5-100 L/min', 'Turbine', '4-20mA'],
      price: 'Sur devis',
      brand: 'Hydac'
    },
    {
      name: 'Raccord Parker Parflex',
      category: 'Hydraulique',
      description: 'Raccord coudé 90° JIC 3/8" mâle/femelle',
      image: 'https://readdy.ai/api/search-image?query=parker%20parflex%2090%20degree%20elbow%20fitting%20JIC%203%2F8%20male%20female%20hydraulic%20connection%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-parker-parflex&orientation=squarish',
      features: ['90°', 'JIC 3/8"', 'Acier'],
      price: 'Sur devis',
      brand: 'Parker'
    },
    {
      name: 'Flexible Manuli 4SH',
      category: 'Hydraulique',
      description: 'Flexible hydraulique 4 spirales DN20 400 bar',
      image: 'https://readdy.ai/api/search-image?query=manuli%204SH%20hydraulic%20hose%204%20spiral%20DN20%20400%20bar%20high%20pressure%20rubber%20hose%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-manuli-4sh&orientation=squarish',
      features: ['DN20', '400 bar', '4 spirales'],
      price: 'Sur devis',
      brand: 'Manuli'
    },
    {
      name: 'Groupe hydraulique Bosch Rexroth',
      category: 'Hydraulique',
      description: 'Centrale hydraulique compacte 5.5kW 210 bar',
      image: 'https://readdy.ai/api/search-image?query=bosch%20rexroth%20compact%20hydraulic%20power%20unit%205.5kW%20210%20bar%20industrial%20hydraulic%20system%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-bosch-cpu&orientation=squarish',
      features: ['5.5kW', '210 bar', 'Réservoir 60L'],
      price: 'Sur devis',
      brand: 'Bosch Rexroth'
    },
    {
      name: 'Plaque de base Parker P31',
      category: 'Hydraulique',
      description: 'Plaque collectrice NG6 4 éléments aluminium',
      image: 'https://readdy.ai/api/search-image?query=parker%20P31%20manifold%20plate%20NG6%204%20elements%20aluminum%20hydraulic%20valve%20block%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-parker-p31&orientation=squarish',
      features: ['NG6', '4 éléments', 'Aluminium'],
      price: 'Sur devis',
      brand: 'Parker'
    },
    {
      name: 'Servovalve Moog D663',
      category: 'Hydraulique',
      description: 'Servovalve directionnelle 2 étages 19 L/min',
      image: 'https://readdy.ai/api/search-image?query=moog%20D663%20directional%20servo%20valve%202%20stage%2019%20L%2Fmin%20precision%20hydraulic%20control%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-moog-d663&orientation=squarish',
      features: ['2 étages', '19 L/min', '±10V'],
      price: 'Sur devis',
      brand: 'Moog'
    },
    {
      name: 'Pompe doseuse Grundfos DDA',
      category: 'Hydraulique',
      description: 'Pompe doseuse à membrane 7.5 L/h 10 bar',
      image: 'https://readdy.ai/api/search-image?query=grundfos%20DDA%20diaphragm%20dosing%20pump%207.5%20L%2Fh%2010%20bar%20chemical%20dosing%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-grundfos-dda&orientation=squarish',
      features: ['7.5 L/h', '10 bar', 'Membrane PTFE'],
      price: 'Sur devis',
      brand: 'Grundfos'
    },
    {
      name: 'Surpresseur Grundfos Hydro MPC',
      category: 'Hydraulique',
      description: 'Système surpression intelligent 3 pompes',
      image: 'https://readdy.ai/api/search-image?query=grundfos%20hydro%20MPC%20intelligent%20booster%20system%203%20pumps%20water%20pressure%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-grundfos-mpc&orientation=squarish',
      features: ['3 pompes', 'Variateurs intégrés', 'CU301'],
      price: 'Sur devis',
      brand: 'Grundfos'
    },

    // Pneumatique (25+ produits)
    {
      name: 'Vérin Festo DSBC-32',
      category: 'Pneumatique',
      description: 'Vérin pneumatique compact double effet ISO 21287',
      image: 'https://readdy.ai/api/search-image?query=festo%20DSBC-32%20pneumatic%20cylinder%20compact%20double%20acting%20ISO%2021287%20industrial%20automation%20component%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-festo-cylinder&orientation=squarish',
      features: ['Ø32mm', 'Course 25-500mm', 'Pression 12 bar'],
      price: 'Sur devis',
      brand: 'Festo'
    },
    {
      name: 'Vérin SMC CP95SDB40',
      category: 'Pneumatique',
      description: 'Vérin tie-rod double effet Ø40mm ISO 15552',
      image: 'https://readdy.ai/api/search-image?query=smc%20CP95SDB40%20tie-rod%20pneumatic%20cylinder%20double%20acting%2040mm%20ISO%2015552%20industrial%20automation%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-smc-cp95&orientation=squarish',
      features: ['Ø40mm', 'ISO 15552', 'Course 1000mm'],
      price: 'Sur devis',
      brand: 'SMC'
    },
    {
      name: 'Vérin Parker P1M-S',
      category: 'Pneumatique',
      description: 'Vérin compact série P1M acier inoxydable',
      image: 'https://readdy.ai/api/search-image?query=parker%20P1M-S%20compact%20pneumatic%20cylinder%20stainless%20steel%20series%20industrial%20actuator%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-parker-p1m&orientation=squarish',
      features: ['Ø16-100mm', 'Inox 316L', 'Étanchéité PU'],
      price: 'Sur devis',
      brand: 'Parker'
    },
    {
      name: 'Vérin Aventics CCL-IC',
      category: 'Pneumatique',
      description: 'Vérin compact sans tige course longue',
      image: 'https://readdy.ai/api/search-image?query=aventics%20CCL-IC%20compact%20rodless%20pneumatic%20cylinder%20long%20stroke%20industrial%20automation%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-aventics-ccl&orientation=squarish',
      features: ['Sans tige', 'Course 2500mm', 'Guidage précis'],
      price: 'Sur devis',
      brand: 'Aventics'
    },
    {
      name: 'Distributeur SMC VQC1000',
      category: 'Pneumatique',
      description: 'Électrovanne 5/2 monostable pour commande pneumatique',
      image: 'https://readdy.ai/api/search-image?query=SMC%20VQC1000%20solenoid%20valve%205%2F2%20monostable%20pneumatic%20control%20industrial%20valve%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-smc-valve&orientation=squarish',
      features: ['5/2 voies', '24V DC', 'Raccord G1/8'],
      price: 'Sur devis',
      brand: 'SMC'
    },
    {
      name: 'Distributeur Festo CPE14',
      category: 'Pneumatique',
      description: 'Électrovanne 5/3 centre fermé bistable',
      image: 'https://readdy.ai/api/search-image?query=festo%20CPE14%20solenoid%20valve%205%2F3%20center%20closed%20bistable%20pneumatic%20control%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-festo-cpe14&orientation=squarish',
      features: ['5/3 voies', 'Centre fermé', 'Bistable'],
      price: 'Sur devis',
      brand: 'Festo'
    },
    {
      name: 'Distributeur Parker P31EA92',
      category: 'Pneumatique',
      description: 'Électropilote 3/2 NF membrane PTFE',
      image: 'https://readdy.ai/api/search-image?query=parker%20P31EA92%20pilot%20valve%203%2F2%20NC%20PTFE%20membrane%20pneumatic%20control%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-parker-p31ea&orientation=squarish',
      features: ['3/2 NF', 'Membrane PTFE', 'Miniature'],
      price: 'Sur devis',
      brand: 'Parker'
    },
    {
      name: 'Distributeur Aventics R412',
      category: 'Pneumatique',
      description: 'Électrodistributeur 5/2 monostable G1/4',
      image: 'https://readdy.ai/api/search-image?query=aventics%20R412%20directional%20valve%205%2F2%20monostable%20G1%2F4%20pneumatic%20control%20industrial%20valve%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-aventics-r412&orientation=squarish',
      features: ['5/2 voies', 'G1/4', 'Monostable'],
      price: 'Sur devis',
      brand: 'Aventics'
    },
    {
      name: 'FRL Aventics AS3',
      category: 'Pneumatique',
      description: 'Groupe de conditionnement air comprimé 3 éléments',
      image: 'https://readdy.ai/api/search-image?query=aventics%20AS3%20FRL%20filter%20regulator%20lubricator%20compressed%20air%20treatment%20industrial%20pneumatic%20component%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-aventics-frl&orientation=squarish',
      features: ['Débit 1800 l/min', 'Pression 16 bar', 'Filtration 5μm'],
      price: 'Sur devis',
      brand: 'Aventics'
    },
    {
      name: 'FRL Festo LFR-D',
      category: 'Pneumatique',
      description: 'Unité maintenance combinée filtre/régulateur',
      image: 'https://readdy.ai/api/search-image?query=festo%20LFR-D%20service%20unit%20filter%20regulator%20maintenance%20pneumatic%20air%20treatment%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-festo-lfr&orientation=squarish',
      features: ['G1/4-G1/2', 'Filtration 5μm', 'Régulation précise'],
      price: 'Sur devis',
      brand: 'Festo'
    },
    {
      name: 'Régulateur SMC AR20',
      category: 'Pneumatique',
      description: 'Régulateur pression modulaire 0.05-0.85 MPa',
      image: 'https://readdy.ai/api/search-image?query=smc%20AR20%20pressure%20regulator%20modular%200.05-0.85%20MPa%20pneumatic%20control%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-smc-ar20&orientation=squarish',
      features: ['0.05-0.85 MPa', 'Modulaire', 'Débit 1600 L/min'],
      price: 'Sur devis',
      brand: 'SMC'
    },
    {
      name: 'Filtre Parker P3N',
      category: 'Pneumatique',
      description: 'Filtre coalescent 0.01µm série P3N',
      image: 'https://readdy.ai/api/search-image?query=parker%20P3N%20coalescent%20filter%200.01%20micron%20pneumatic%20air%20filtration%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-parker-p3n&orientation=squarish',
      features: ['0.01µm', 'Coalescent', 'Débit 510 L/min'],
      price: 'Sur devis',
      brand: 'Parker'
    },
    {
      name: 'Raccord rapide Festo QS',
      category: 'Pneumatique',
      description: 'Raccord instantané droit tube 8mm',
      image: 'https://readdy.ai/api/search-image?query=festo%20QS%20quick%20coupling%20straight%20tube%208mm%20pneumatic%20connection%20industrial%20fitting%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-festo-qs&orientation=squarish',
      features: ['Tube 8mm', 'Instantané', 'Laiton nickelé'],
      price: 'Sur devis',
      brand: 'Festo'
    },
    {
      name: 'Limiteur débit SMC AS1201F',
      category: 'Pneumatique',
      description: 'Limiteur débit unidirectionnel réglable G1/8',
      image: 'https://readdy.ai/api/search-image?query=smc%20AS1201F%20flow%20control%20valve%20unidirectional%20adjustable%20G1%2F8%20pneumatic%20control%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-smc-as1201f&orientation=squarish',
      features: ['Unidirectionnel', 'G1/8', 'Réglable'],
      price: 'Sur devis',
      brand: 'SMC'
    },
    {
      name: 'Silencieux Festo U-1/4',
      category: 'Pneumatique',
      description: 'Silencieux d\'échappement fritté bronze G1/4',
      image: 'https://readdy.ai/api/search-image?query=festo%20U-1%2F4%20exhaust%20silencer%20sintered%20bronze%20G1%2F4%20pneumatic%20noise%20reduction%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-festo-u14&orientation=squarish',
      features: ['G1/4', 'Fritté bronze', 'Réduction 25 dB'],
      price: 'Sur devis',
      brand: 'Festo'
    },
    {
      name: 'Pressostat SMC PSE560',
      category: 'Pneumatique',
      description: 'Pressostat électronique digital 3 couleurs LED',
      image: 'https://readdy.ai/api/search-image?query=smc%20PSE560%20electronic%20pressure%20switch%20digital%203%20colors%20LED%20pneumatic%20control%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-smc-pse560&orientation=squarish',
      features: ['Digital', '3 couleurs LED', 'IO-Link'],
      price: 'Sur devis',
      brand: 'SMC'
    },
    {
      name: 'Capteur proximité Festo SIEN',
      category: 'Pneumatique',
      description: 'Capteur inductif M8 détection position vérin',
      image: 'https://readdy.ai/api/search-image?query=festo%20sien%20inductive%20sensor%20M8%20cylinder%20position%20detection%20pneumatic%20automation%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-festo-sien&orientation=squarish',
      features: ['M8x1', 'Inductif', 'LED indication'],
      price: 'Sur devis',
      brand: 'Festo'
    },
    {
      name: 'Ventouse SMC ZP3',
      category: 'Pneumatique',
      description: 'Ventouse plate Ø30mm nitrile manipulation',
      image: 'https://readdy.ai/api/search-image?query=smc%20ZP3%20vacuum%20suction%20cup%20flat%2030mm%20nitrile%20handling%20pneumatic%20gripper%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-smc-zp3&orientation=squarish',
      features: ['Ø30mm', 'Nitrile', 'Manipulation légère'],
      price: 'Sur devis',
      brand: 'SMC'
    },
    {
      name: 'Générateur vide SMC ZH07',
      category: 'Pneumatique',
      description: 'Éjecteur mono-étagé débit aspiration 7 L/min',
      image: 'https://readdy.ai/api/search-image?query=smc%20ZH07%20vacuum%20ejector%20single%20stage%20suction%20flow%207%20L%2Fmin%20pneumatic%20vacuum%20generator%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-smc-zh07&orientation=squarish',
      features: ['Mono-étagé', '7 L/min', 'Compact'],
      price: 'Sur devis',
      brand: 'SMC'
    },
    {
      name: 'Pince Festo DHPS',
      category: 'Pneumatique',
      description: 'Pince parallèle pneumatique force 340N',
      image: 'https://readdy.ai/api/search-image?query=festo%20dhps%20parallel%20pneumatic%20gripper%20force%20340N%20industrial%20automation%20handling%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-festo-dhps&orientation=squarish',
      features: ['Force 340N', 'Parallèle', 'Course 8mm'],
      price: 'Sur devis',
      brand: 'Festo'
    },
    {
      name: 'Actionneur rotatif SMC CRB2',
      category: 'Pneumatique',
      description: 'Actionneur rotatif compact angle 90° Ø40mm',
      image: 'https://readdy.ai/api/search-image?query=smc%20CRB2%20rotary%20actuator%20compact%2090%20degrees%2040mm%20pneumatic%20automation%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-smc-crb2&orientation=squarish',
      features: ['90°', 'Ø40mm', 'Couple 0.8 Nm'],
      price: 'Sur devis',
      brand: 'SMC'
    },
    {
      name: 'Vérin sans tige Parker OSP-P25',
      category: 'Pneumatique',
      description: 'Vérin sans tige magnétique Ø25mm course 500mm',
      image: 'https://readdy.ai/api/search-image?query=parker%20OSP-P25%20rodless%20magnetic%20cylinder%2025mm%20stroke%20500mm%20pneumatic%20automation%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-parker-osp&orientation=squarish',
      features: ['Ø25mm', 'Magnétique', 'Course 500mm'],
      price: 'Sur devis',
      brand: 'Parker'
    },
    {
      name: 'Tube polyuréthane SMC TU0604',
      category: 'Pneumatique',
      description: 'Tube pneumatique PU Ø ext 6mm int 4mm',
      image: 'https://readdy.ai/api/search-image?query=smc%20TU0604%20polyurethane%20pneumatic%20tube%206mm%20external%204mm%20internal%20flexible%20tubing%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-smc-tu0604&orientation=squarish',
      features: ['Ø6x4mm', 'Polyuréthane', 'Pression 12 bar'],
      price: 'Sur devis',
      brand: 'SMC'
    },
    {
      name: 'Compresseur Atlas Copco GA11',
      category: 'Pneumatique',
      description: 'Compresseur à vis lubrifié 11kW 1.6 m³/min',
      image: 'https://readdy.ai/api/search-image?query=atlas%20copco%20GA11%20screw%20air%20compressor%20lubricated%2011kW%201.6%20m3%2Fmin%20industrial%20compressed%20air%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-atlascopco-ga11&orientation=squarish',
      features: ['11kW', '1.6 m³/min', '8 bar'],
      price: 'Sur devis',
      brand: 'Atlas Copco'
    },
    {
      name: 'Sécheur Atlas Copco FD25',
      category: 'Pneumatique',
      description: 'Sécheur frigorifique point de rosée +3°C',
      image: 'https://readdy.ai/api/search-image?query=atlas%20copco%20FD25%20refrigerated%20air%20dryer%20dew%20point%20%203%C2%B0C%20compressed%20air%20treatment%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-atlascopco-fd25&orientation=squarish',
      features: ['2.5 m³/min', 'Point rosée +3°C', 'Eco-mode'],
      price: 'Sur devis',
      brand: 'Atlas Copco'
    },

    // Robinetterie (25+ produits)
    {
      name: 'Vanne Danfoss AB-QM',
      category: 'Robinetterie',
      description: 'Vanne d\'équilibrage automatique pour circuits hydrauliques',
      image: 'https://readdy.ai/api/search-image?query=danfoss%20AB-QM%20automatic%20balancing%20valve%20hydraulic%20circuit%20brass%20construction%20industrial%20valve%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-danfoss-abqm&orientation=squarish',
      features: ['DN15-DN300', 'Pression 25 bar', 'Équilibrage automatique'],
      price: 'Sur devis',
      brand: 'Danfoss'
    },
    {
      name: 'Vanne KSB BOA-H',
      category: 'Robinetterie',
      description: 'Vanne à boisseau sphérique haute pression acier inoxydable',
      image: 'https://readdy.ai/api/search-image?query=KSB%20BOA-H%20ball%20valve%20high%20pressure%20stainless%20steel%20industrial%20valve%20flanged%20construction%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-ksb-ball&orientation=squarish',
      features: ['DN25-DN300', 'Pression 100 bar', 'Inox 316L'],
      price: 'Sur devis',
      brand: 'KSB'
    },
    {
      name: 'Vanne Pentair Keystone F79U',
      category: 'Robinetterie',
      description: 'Vanne papillon triple excentrique haute performance',
      image: 'https://readdy.ai/api/search-image?query=pentair%20keystone%20F79U%20triple%20eccentric%20butterfly%20valve%20high%20performance%20industrial%20valve%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-pentair-f79u&orientation=squarish',
      features: ['DN50-DN600', 'Triple excentrique', 'ANSI 150-600'],
      price: 'Sur devis',
      brand: 'Pentair'
    },
    {
      name: 'Vanne AVK 06/30',
      category: 'Robinetterie',
      description: 'Vanne à opercule à bride fonte ductile',
      image: 'https://readdy.ai/api/search-image?query=avk%2006%2F30%20gate%20valve%20flanged%20ductile%20iron%20industrial%20water%20valve%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-avk-0630&orientation=squarish',
      features: ['DN80-DN600', 'Corps laiton', 'PN16'],
      price: 'Sur devis',
      brand: 'AVK'
    },
    {
      name: 'Régulateur Spirax Sarco DP163',
      category: 'Robinetterie',
      description: 'Régulateur de pression différentielle pour vapeur',
      image: 'https://readdy.ai/api/search-image?query=spirax%20sarco%20DP163%20pressure%20regulator%20differential%20steam%20control%20valve%20industrial%20steam%20system%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-spirax-regulator&orientation=squarish',
      features: ['Pression 25 bar', 'Température 220°C', 'Corps fonte'],
      price: 'Sur devis',
      brand: 'Spirax Sarco'
    },
    {
      name: 'Régulateur Honeywell V5011N',
      category: 'Robinetterie',
      description: 'Vanne régulatrice 2 voies corps laiton',
      image: 'https://readdy.ai/api/search-image?query=honeywell%20V5011N%202-way%20control%20valve%20brass%20body%20regulating%20valve%20industrial%20automation%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-honeywell-v5011n&orientation=squarish',
      features: ['DN15-DN50', 'Corps laiton', 'Kvs 0.25-16'],
      price: 'Sur devis',
      brand: 'Honeywell'
    },
    {
      name: 'Soupape Leser 441',
      category: 'Robinetterie',
      description: 'Soupape sécurité ressort acier inox API 526',
      image: 'https://readdy.ai/api/search-image?query=leser%20441%20spring%20safety%20valve%20stainless%20steel%20API%20526%20pressure%20relief%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-leser-441&orientation=squarish',
      features: ['API 526', 'Inox 316L', 'Pression 40 bar'],
      price: 'Sur devis',
      brand: 'Leser'
    },
    {
      name: 'Soupape Consolidated 1900',
      category: 'Robinetterie',
      description: 'Soupape sécurité vapeur ASME VIII Div.1',
      image: 'https://readdy.ai/api/search-image?query=consolidated%201900%20steam%20safety%20valve%20ASME%20VIII%20Div.1%20pressure%20relief%20industrial%20steam%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-consolidated-1900&orientation=squarish',
      features: ['ASME VIII', 'Vapeur 440°C', 'Bronze/Inox'],
      price: 'Sur devis',
      brand: 'Consolidated'
    },
    {
      name: 'Clapet Gestra RK86',
      category: 'Robinetterie',
      description: 'Clapet anti-retour à battant acier moulé',
      image: 'https://readdy.ai/api/search-image?query=gestra%20RK86%20swing%20check%20valve%20cast%20steel%20non-return%20valve%20industrial%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-gestra-rk86&orientation=squarish',
      features: ['DN25-DN300', 'Acier moulé', 'PN40'],
      price: 'Sur devis',
      brand: 'Gestra'
    },
    {
      name: 'Clapet Flowserve Durco',
      category: 'Robinetterie',
      description: 'Clapet à disque duplex 2205 résistant corrosion',
      image: 'https://readdy.ai/api/search-image?query=flowserve%20durco%20disc%20check%20valve%20duplex%202205%20corrosion%20resistant%20industrial%20valve%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-flowserve-durco&orientation=squarish',
      features: ['Duplex 2205', 'API 6D', 'Résistant corrosion'],
      price: 'Sur devis',
      brand: 'Flowserve'
    },
    {
      name: 'Vanne Samson 241-1',
      category: 'Robinetterie',
      description: 'Vanne de régulation pneumatique corps Inox',
      image: 'https://readdy.ai/api/search-image?query=samson%20241-1%20pneumatic%20control%20valve%20stainless%20steel%20body%20process%20valve%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-samson-2411&orientation=squarish',
      features: ['Pneumatique', 'Corps Inox', 'Classe IV'],
      price: 'Sur devis',
      brand: 'Samson'
    },
    {
      name: 'Vanne Fisher ED',
      category: 'Robinetterie',
      description: 'Vanne régulatrice Easy Drive électrique',
      image: 'https://readdy.ai/api/search-image?query=fisher%20ED%20easy%20drive%20electric%20control%20valve%20regulating%20valve%20industrial%20automation%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-fisher-ed&orientation=squarish',
      features: ['Électrique', 'Easy Drive', 'Haute résolution'],
      price: 'Sur devis',
      brand: 'Fisher'
    },
    {
      name: 'Actionneur Rotork IQ',
      category: 'Robinetterie',
      description: 'Actionneur électrique intelligent multi-tours',
      image: 'https://readdy.ai/api/search-image?query=rotork%20IQ%20electric%20actuator%20intelligent%20multi-turn%20valve%20automation%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-rotork-iq&orientation=squarish',
      features: ['Multi-tours', 'Couple 2000 Nm', 'Bluetooth'],
      price: 'Sur devis',
      brand: 'Rotork'
    },
    {
      name: 'Actionneur Auma SA',
      category: 'Robinetterie',
      description: 'Actionneur électrique multi-tours IP68',
      image: 'https://readdy.ai/api/search-image?query=auma%20SA%20electric%20actuator%20multi-turn%20IP68%20valve%20automation%20industrial%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-auma-sa&orientation=squarish',
      features: ['Multi-tours', 'IP68', 'Couple 4000 Nm'],
      price: 'Sur devis',
      brand: 'Auma'
    },
    {
      name: 'Raccord Victaulic 77',
      category: 'Robinetterie',
      description: 'Raccord rigide rainuré acier peint rouge',
      image: 'https://readdy.ai/api/search-image?query=victaulic%2077%20rigid%20grooved%20coupling%20painted%20steel%20red%20fire%20protection%20piping%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-victaulic-77&orientation=squarish',
      features: ['DN25-DN600', 'Acier peint', 'Rainuré'],
      price: 'Sur devis',
      brand: 'Victaulic'
    },
    {
      name: 'Raccord Straub GRIP',
      category: 'Robinetterie',
      description: 'Raccord de réparation universel EPDM',
      image: 'https://readdy.ai/api/search-image?query=straub%20grip%20universal%20repair%20coupling%20EPDM%20pipe%20repair%20fitting%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-straub-grip&orientation=squarish',
      features: ['Universel', 'EPDM', 'Pression 25 bar'],
      price: 'Sur devis',
      brand: 'Straub'
    },
    {
      name: 'Joint Garlock 3000',
      category: 'Robinetterie',
      description: 'Joint spiral wound graphite Inox 316L',
      image: 'https://readdy.ai/api/search-image?query=garlock%203000%20spiral%20wound%20gasket%20graphite%20stainless%20steel%20316L%20industrial%20sealing%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-garlock-3000&orientation=squarish',
      features: ['Spiral wound', 'Graphite', 'Inox 316L'],
      price: 'Sur devis',
      brand: 'Garlock'
    },
    {
      name: 'Compensateur Witzenmann',
      category: 'Robinetterie',
      description: 'Compensateur dilatation ondes Inox 321',
      image: 'https://readdy.ai/api/search-image?query=witzenmann%20expansion%20joint%20bellows%20stainless%20steel%20321%20thermal%20compensation%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-witzenmann-comp&orientation=squarish',
      features: ['Ondes Inox 321', 'DN25-DN2000', 'Haute température'],
      price: 'Sur devis',
      brand: 'Witzenmann'
    },
    {
      name: 'Détendeur Tescom 26-1000',
      category: 'Robinetterie',
      description: 'Détendeur haute pression 0-700 bar',
      image: 'https://readdy.ai/api/search-image?query=tescom%2026-1000%20high%20pressure%20regulator%200-700%20bar%20precision%20pressure%20control%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-tescom-261000&orientation=squarish',
      features: ['0-700 bar', 'Haute précision', 'Inox 316'],
      price: 'Sur devis',
      brand: 'Tescom'
    },
    {
      name: 'Filtre Eaton 53BTX',
      category: 'Robinetterie',
      description: 'Crépine panier Y fonte ductile DN100',
      image: 'https://readdy.ai/api/search-image?query=eaton%2053btx%20Y-strainer%20basket%20filter%20ductile%20iron%20DN100%20industrial%20filtration%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-eaton-53btx&orientation=squarish',
      features: ['Panier Y', 'Fonte ductile', 'DN100'],
      price: 'Sur devis',
      brand: 'Eaton'
    },
    {
      name: 'Robinet Watts 2000M3',
      category: 'Robinetterie',
      description: 'Robinet à tournant sphérique gaz 1/2"',
      image: 'https://readdy.ai/api/search-image?query=watts%202000m3%20gas%20ball%20valve%201%2F2%20inch%20brass%20gas%20fitting%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-watts-2000m3&orientation=squarish',
      features: ['Gaz 1/2"', 'Laiton', 'Levier aluminium'],
      price: 'Sur devis',
      brand: 'Watts'
    },
    {
      name: 'Électrovanne Asco 8210',
      category: 'Robinetterie',
      description: 'Électrovanne 2/2 NF corps laiton 24V DC',
      image: 'https://readdy.ai/api/search-image?query=asco%208210%20solenoid%20valve%202%2F2%20NC%20brass%20body%2024V%20DC%20industrial%20control%20valve%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-asco-8210&orientation=squarish',
      features: ['2/2 NF', 'Corps laiton', '24V DC'],
      price: 'Sur devis',
      brand: 'Asco'
    },
    {
      name: 'Électrovanne Bürkert 6281',
      category: 'Robinetterie',
      description: 'Électrovanne process 2/2 corps Inox membrane PTFE',
      image: 'https://readdy.ai/api/search-image?query=burkert%206281%20process%20solenoid%20valve%202%2F2%20stainless%20steel%20body%20PTFE%20diaphragm%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-burkert-6281&orientation=squarish',
      features: ['Corps Inox', 'Membrane PTFE', 'Process'],
      price: 'Sur devis',
      brand: 'Bürkert'
    },
    {
      name: 'Vanne motorisée Belimo LR24A',
      category: 'Robinetterie',
      description: 'Actionneur électrique rotatif 24V AC 20 Nm',
      image: 'https://readdy.ai/api/search-image?query=belimo%20LR24A%20rotary%20electric%20actuator%2024V%20AC%2020%20Nm%20valve%20automation%20HVAC%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-belimo-lr24a&orientation=squarish',
      features: ['Rotatif 90°', '24V AC', 'Couple 20 Nm'],
      price: 'Sur devis',
      brand: 'Belimo'
    },
    {
      name: 'Purgeur Spirax Sarco TD42',
      category: 'Robinetterie',
      description: 'Purgeur thermodynamique vapeur filetage BSP',
      image: 'https://readdy.ai/api/search-image?query=spirax%20sarco%20TD42%20thermodynamic%20steam%20trap%20BSP%20threaded%20industrial%20steam%20system%20professional%20product%20photography%20clean%20background&width=300&height=300&seq=prod-spirax-td42&orientation=squarish',
      features: ['Thermodynamique', 'BSP 1/2"-2"', 'Pression 42 bar'],
      price: 'Sur devis',
      brand: 'Spirax Sarco'
    }
  ];

  const filteredProducts = allProducts.filter(product => {
    const matchesCategory = selectedCategory === 'Tous' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="text-lg">Chargement...</div></div>}>
        <Navigation />
      </Suspense>
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-black text-gray-900 mb-6">
              Tous nos Produits Industriels
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Découvrez notre gamme complète de plus de 100 000 références industrielles. 
              Solutions techniques de qualité pour tous vos projets.
            </p>
            
            {/* Search */}
            <div className="max-w-2xl mx-auto relative">
              <input
                type="text"
                placeholder="Rechercher par produit, marque ou référence..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-6 py-4 pl-12 text-lg border-2 border-amber-200 rounded-full focus:border-amber-500 focus:outline-none"
              />
              <i className="ri-search-line absolute left-4 top-1/2 transform -translate-y-1/2 text-xl text-gray-400"></i>
            </div>
          </div>
        </div>
      </section>

      {/* Notice de commande sur mesure */}
      <section className="py-8 bg-gradient-to-r from-green-50 to-emerald-50 border-y border-green-200">
        <div className="max-w-7xl mx-auto px-8">
          <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-green-500">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                <i className="ri-truck-line text-2xl text-green-600"></i>
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-black text-gray-900 mb-3">
                  🔍 Vous ne trouvez pas votre référence ?
                </h3>
                <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                  <strong>Aucun problème !</strong> SOFIPAC dispose d'un réseau de plus de 500 fournisseurs partenaires. 
                  Nous pouvons commander et vous livrer <strong>n'importe quelle référence industrielle</strong> 
                  même si elle n'apparaît pas dans notre catalogue en ligne.
                </p>
                <div className="flex flex-wrap items-center gap-6 text-gray-600">
                  <div className="flex items-center gap-2">
                    <i className="ri-time-line text-green-600"></i>
                    <span className="font-medium">Délai de livraison : 7 à 15 jours</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="ri-shield-check-line text-green-600"></i>
                    <span className="font-medium">Garantie fabricant incluse</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="ri-customer-service-2-line text-green-600"></i>
                    <span className="font-medium">Support technique gratuit</span>
                  </div>
                </div>
                <div className="mt-6 flex flex-col sm:flex-row gap-4">
                  <button className="inline-flex items-center bg-green-600 text-white font-bold px-6 py-3 rounded-full hover:bg-green-700 transition-colors duration-300 whitespace-nowrap">
                    <i className="ri-phone-line mr-2"></i>
                    Nous contacter : +237 233 43 35 18
                  </button>
                  <button className="inline-flex items-center border-2 border-green-600 text-green-600 font-bold px-6 py-3 rounded-full hover:bg-green-600 hover:text-white transition-all duration-300 whitespace-nowrap">
                    <i className="ri-mail-line mr-2"></i>
                    info@sofipacsarl.com
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories Filter */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 whitespace-nowrap ${
                  selectedCategory === category
                    ? 'bg-amber-900 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          
          <div className="text-center mt-6">
            <p className="text-gray-600">
              <strong>{filteredProducts.length}</strong> produit{filteredProducts.length > 1 ? 's' : ''} trouvé{filteredProducts.length > 1 ? 's' : ''}
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8" data-product-shop>
            {filteredProducts.map((product, index) => (
              <div 
                key={index}
                className="bg-white rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300 group"
              >
                {/* Product Image */}
                <div className="aspect-square bg-gray-50 m-4 rounded-2xl overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Product Info */}
                <div className="p-6 pt-0">
                  <div className="space-y-3">
                    {/* Category & Brand */}
                    <div className="flex items-center justify-between">
                      <span className="inline-block bg-amber-100 text-amber-800 text-xs font-bold px-2 py-1 rounded-full">
                        {product.category}
                      </span>
                      <span className="text-xs text-gray-500 font-medium">
                        {product.brand}
                      </span>
                    </div>

                    {/* Product Name */}
                    <h3 className="text-lg font-bold text-gray-900 leading-tight">
                      {product.name}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {product.description}
                    </p>

                    {/* Features */}
                    <div>
                      <ul className="space-y-1">
                        {product.features.slice(0, 2).map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                            <div className="w-1 h-1 bg-amber-900 rounded-full mr-2 flex-shrink-0"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Price & CTA */}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                      <div className="text-sm font-bold text-amber-900">
                        {product.price}
                      </div>
                      <button className="bg-amber-900 text-white font-semibold px-3 py-1.5 rounded-full text-xs hover:bg-amber-800 transition-colors duration-300 whitespace-nowrap">
                        <i className="ri-information-line mr-1"></i>
                        Détails
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          {filteredProducts.length >= 20 && (
            <div className="text-center mt-16">
              <button className="bg-amber-900 text-white font-bold px-8 py-4 rounded-full hover:bg-amber-800 transition-colors duration-300 whitespace-nowrap">
                <i className="ri-refresh-line mr-2"></i>
                Charger plus de produits
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}