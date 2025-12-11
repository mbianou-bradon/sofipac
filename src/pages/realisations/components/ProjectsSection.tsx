
import React, { useState } from 'react';

const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState('automatisme');

  const categories = [
    { id: 'automatisme', name: 'Automatisme Industriel', icon: 'ri-settings-3-line', color: 'orange' },
    { id: 'electricite', name: 'Électricité Industrielle', icon: 'ri-flashlight-line', color: 'yellow' },
    { id: 'hydraulique', name: 'Hydraulique', icon: 'ri-drop-line', color: 'blue' },
    { id: 'pneumatique', name: 'Pneumatique', icon: 'ri-air-balloon-line', color: 'green' },
    { id: 'instrumentation', name: 'Instrumentation', icon: 'ri-radar-line', color: 'purple' }
  ];

  const projects = {
    automatisme: [
      {
        title: 'Automatisation OLAM',
        client: 'OLAM International',
        image: 'https://readdy.ai/api/search-image?query=Modern%20industrial%20automation%20system%20with%20Siemens%20PLC%20controllers%20and%20HMI%20displays%20in%20food%20processing%20facility%2C%20advanced%20control%20panels%20with%20touchscreens%2C%20professional%20industrial%20automation%20installation&width=400&height=250&seq=olam-automation&orientation=landscape',
        description: 'Modernisation complète du système d\'automatisation avec automate Siemens S7-1500, interfaces HMI et réseau de capteurs intelligents.',
        technologies: ['Siemens S7-1500', 'WinCC Advanced', 'Profinet', 'Capteurs IO-Link'],
        results: '+40% productivité, -25% temps d\'arrêt, ROI en 18 mois',
        duration: '8 mois',
        budget: '€180,000'
      },
      {
        title: 'Pilotage Cuves Guinness',
        client: 'Guinness Cameroun',
        image: 'https://readdy.ai/api/search-image?query=Industrial%20brewing%20tanks%20control%20system%20with%20automated%20valves%20and%20sensors%2C%20modern%20brewery%20automation%20with%20stainless%20steel%20vessels%2C%20professional%20beverage%20production%20facility%20automation&width=400&height=250&seq=guinness-tanks&orientation=landscape',
        description: 'Système de pilotage automatisé des cuves de brassage avec contrôle température, pression et flux.',
        technologies: ['Schneider M580', 'Vijeo Citect', 'Modbus TCP', 'Vannes motorisées'],
        results: 'Qualité constante, -30% pertes, traçabilité complète',
        duration: '6 mois',
        budget: '€120,000'
      },
      {
        title: 'Automatisation Convoyeurs CIMAF',
        client: 'CIMAF',
        image: 'https://readdy.ai/api/search-image?query=Automated%20conveyor%20belt%20system%20in%20cement%20manufacturing%20plant%2C%20industrial%20material%20handling%20automation%20with%20sensors%20and%20control%20systems%2C%20modern%20cement%20factory%20automation&width=400&height=250&seq=cimaf-conveyors&orientation=landscape',
        description: 'Automatisation complète du système de convoyage avec gestion des flux et traçabilité des matières.',
        technologies: ['Allen-Bradley ControlLogix', 'FactoryTalk View', 'Ethernet/IP', 'Encodeurs rotatifs'],
        results: '+50% débit, -35% maintenance, sécurité renforcée',
        duration: '10 mois',
        budget: '€250,000'
      },
      {
        title: 'Régulation Automatisée Biopharma',
        client: 'Biopharma Industries',
        image: 'https://readdy.ai/api/search-image?query=Pharmaceutical%20automated%20control%20system%20with%20clean%20room%20environment%2C%20sterile%20manufacturing%20process%20automation%2C%20medical%20industry%20automation%20with%20validation%20systems&width=400&height=250&seq=biopharma-regulation&orientation=landscape',
        description: 'Système de régulation automatisée pour production pharmaceutique avec validation FDA.',
        technologies: ['Rockwell PlantPAx', 'DeltaV DCS', 'Foundation Fieldbus', 'Validation 21 CFR Part 11'],
        results: 'Conformité FDA, -20% rebuts, documentation automatique',
        duration: '12 mois',
        budget: '€320,000'
      },
      {
        title: 'Automatisation Pompage Solaire',
        client: 'Énergie Solaire Cameroun',
        image: 'https://readdy.ai/api/search-image?query=Solar%20powered%20water%20pumping%20system%20automation%20with%20control%20panels%20and%20monitoring%20displays%2C%20renewable%20energy%20pumping%20station%20with%20automated%20controls%2C%20modern%20solar%20pump%20automation&width=400&height=250&seq=solar-pumping&orientation=landscape',
        description: 'Station de pompage solaire automatisée avec optimisation énergétique et télésurveillance.',
        technologies: ['Schneider EcoStruxure', 'Onduleurs solaires', 'Télémétrie GSM', 'Variateurs ATV'],
        results: '-60% coûts énergie, autonomie complète, maintenance prédictive',
        duration: '4 mois',
        budget: '€95,000'
      }
    ],
    electricite: [
      {
        title: 'Armoires Électriques OLAM',
        client: 'OLAM International',
        image: 'https://readdy.ai/api/search-image?query=Professional%20electrical%20control%20panels%20and%20switchgear%20installation%20in%20industrial%20facility%2C%20modern%20electrical%20cabinets%20with%20circuit%20breakers%20and%20contactors%2C%20industrial%20electrical%20distribution%20system&width=400&height=250&seq=olam-electrical&orientation=landscape',
        description: 'Conception et installation d\'armoires électriques BT/MT avec protection différentielle et supervision.',
        technologies: ['Schneider Prisma Plus', 'Disjoncteurs Masterpact', 'Protection Sepam', 'Supervision PowerSCADA'],
        results: 'Sécurité maximale, -40% temps intervention, conformité NFC',
        duration: '6 mois',
        budget: '€140,000'
      },
      {
        title: 'Tableaux Électriques Boissons du Cameroun',
        client: 'Boissons du Cameroun',
        image: 'https://readdy.ai/api/search-image?query=Industrial%20electrical%20distribution%20panels%20in%20beverage%20manufacturing%20plant%2C%20modern%20electrical%20switchboards%20with%20digital%20meters%20and%20protection%20relays%2C%20professional%20electrical%20installation&width=400&height=250&seq=boissons-electrical&orientation=landscape',
        description: 'Rénovation complète des tableaux électriques avec mise aux normes et digitalisation.',
        technologies: ['ABB MNS', 'Relais REF615', 'Comptage ION7650', 'Communication IEC 61850'],
        results: '+99.5% disponibilité, -50% pertes réseau, monitoring temps réel',
        duration: '8 mois',
        budget: '€200,000'
      },
      {
        title: 'Réseaux Électriques Azur S.A.',
        client: 'Azur S.A.',
        image: 'https://readdy.ai/api/search-image?query=Industrial%20electrical%20network%20infrastructure%20with%20transformers%20and%20distribution%20lines%2C%20modern%20electrical%20substation%20with%20protection%20systems%2C%20professional%20power%20distribution%20facility&width=400&height=250&seq=azur-network&orientation=landscape',
        description: 'Extension et modernisation du réseau électrique industriel avec poste MT/BT.',
        technologies: ['Transformateur 630 kVA', 'Cellules RM6', 'Compensation réactive', 'Analyse réseau'],
        results: 'Puissance doublée, facteur puissance optimisé, coûts -25%',
        duration: '5 mois',
        budget: '€180,000'
      },
      {
        title: 'Installations Industrielles Multi-Sites',
        client: 'Divers Clients Industriels',
        image: 'https://readdy.ai/api/search-image?query=Multiple%20industrial%20electrical%20installations%20across%20different%20manufacturing%20facilities%2C%20modern%20electrical%20infrastructure%20projects%2C%20professional%20electrical%20engineering%20solutions&width=400&height=250&seq=multi-sites-electrical&orientation=landscape',
        description: 'Projets d\'installation électrique sur sites industriels variés avec contraintes spécifiques.',
        technologies: ['Solutions multi-marques', 'Adaptation terrain', 'Normes internationales', 'Maintenance préventive'],
        results: 'Projets livrés dans les délais, conformité totale, satisfaction client',
        duration: 'Variable',
        budget: '€50k - €300k'
      }
    ],
    hydraulique: [
      {
        title: 'Modernisation Hydraulique Fermencam',
        client: 'Fermencam',
        image: 'https://readdy.ai/api/search-image?query=Modern%20hydraulic%20system%20upgrade%20in%20food%20processing%20facility%20with%20pumps%20valves%20and%20control%20systems%2C%20industrial%20hydraulic%20modernization%20project%2C%20professional%20hydraulic%20equipment%20installation&width=400&height=250&seq=fermencam-hydraulic&orientation=landscape',
        description: 'Modernisation complète du système hydraulique avec pompes haute efficacité et automatisation.',
        technologies: ['Pompes Grundfos', 'Variateurs de vitesse', 'Filtration automatique', 'Supervision hydraulique'],
        results: '-40% consommation énergie, +60% fiabilité, maintenance réduite',
        duration: '7 mois',
        budget: '€160,000'
      },
      {
        title: 'Surveillance Hydraulique Movis',
        client: 'Movis Technologies',
        image: 'https://readdy.ai/api/search-image?query=Hydraulic%20monitoring%20and%20control%20system%20with%20pressure%20sensors%20and%20flow%20meters%2C%20advanced%20hydraulic%20surveillance%20technology%2C%20modern%20industrial%20hydraulic%20monitoring%20station&width=400&height=250&seq=movis-monitoring&orientation=landscape',
        description: 'Système de surveillance hydraulique intelligent avec capteurs IoT et alertes prédictives.',
        technologies: ['Capteurs pression/débit', 'IoT LoRaWAN', 'Analytics prédictif', 'Dashboard temps réel'],
        results: 'Prévention pannes, optimisation performance, coûts -30%',
        duration: '4 mois',
        budget: '€80,000'
      },
      {
        title: 'Systèmes Hydrauliques Socomar',
        client: 'Socomar',
        image: 'https://readdy.ai/api/search-image?query=Industrial%20hydraulic%20systems%20installation%20with%20cylinders%20and%20hydraulic%20power%20units%2C%20modern%20hydraulic%20machinery%20in%20manufacturing%20environment%2C%20professional%20hydraulic%20engineering%20project&width=400&height=250&seq=socomar-hydraulic&orientation=landscape',
        description: 'Installation de systèmes hydrauliques haute pression pour équipements de production.',
        technologies: ['Groupes hydrauliques Parker', 'Vérins haute pression', 'Filtration 3µm', 'Refroidissement adaptatif'],
        results: 'Précision accrue, cycles optimisés, productivité +25%',
        duration: '6 mois',
        budget: '€120,000'
      },
      {
        title: 'Pompage Hydraulique Solaire',
        client: 'Solutions Énergétiques',
        image: 'https://readdy.ai/api/search-image?query=Solar%20powered%20hydraulic%20pumping%20system%20in%20rural%20setting%20with%20renewable%20energy%20integration%2C%20sustainable%20hydraulic%20pumping%20solution%20with%20solar%20panels%2C%20eco-friendly%20water%20pumping%20technology&width=400&height=250&seq=solar-hydraulic&orientation=landscape',
        description: 'Station de pompage hydraulique alimentée par énergie solaire avec stockage intelligent.',
        technologies: ['Pompes solaires Lorentz', 'Batteries lithium', 'Régulateurs MPPT', 'Télémétrie satellite'],
        results: 'Autonomie énergétique, coûts exploitation -80%, impact environnemental minimal',
        duration: '3 mois',
        budget: '€70,000'
      }
    ],
    pneumatique: [
      {
        title: 'Optimisation Pneumatique Boissons du Cameroun',
        client: 'Boissons du Cameroun',
        image: 'https://readdy.ai/api/search-image?query=Industrial%20pneumatic%20system%20optimization%20in%20beverage%20production%20line%20with%20air%20cylinders%20and%20control%20valves%2C%20modern%20pneumatic%20automation%20in%20bottling%20plant%2C%20professional%20pneumatic%20engineering&width=400&height=250&seq=boissons-pneumatic&orientation=landscape',
        description: 'Optimisation du réseau pneumatique avec récupération d\'énergie et maintenance prédictive.',
        technologies: ['Compresseurs Atlas Copco', 'Sécheurs régénération', 'Détection fuites ultrason', 'Récupération chaleur'],
        results: '-35% consommation air, qualité air améliorée, ROI 24 mois',
        duration: '5 mois',
        budget: '€110,000'
      },
      {
        title: 'Presses Pneumatiques PlasticaM',
        client: 'PlasticaM Industries',
        image: 'https://readdy.ai/api/search-image?query=Pneumatic%20press%20systems%20in%20plastic%20manufacturing%20facility%20with%20automated%20cylinders%20and%20control%20systems%2C%20modern%20pneumatic%20machinery%20for%20plastic%20forming%2C%20industrial%20pneumatic%20press%20installation&width=400&height=250&seq=plasticam-press&orientation=landscape',
        description: 'Installation de presses pneumatiques haute précision pour moulage plastique.',
        technologies: ['Vérins Festo DSBC', 'Régulateurs proportionnels', 'Capteurs position', 'Séquenceurs pneumatiques'],
        results: 'Précision µm, cycles rapides, qualité constante',
        duration: '4 mois',
        budget: '€90,000'
      },
      {
        title: 'Réseau Pneumatique Socomar',
        client: 'Socomar',
        image: 'https://readdy.ai/api/search-image?query=Industrial%20pneumatic%20distribution%20network%20with%20compressed%20air%20piping%20and%20control%20stations%2C%20modern%20pneumatic%20infrastructure%20in%20manufacturing%20plant%2C%20professional%20pneumatic%20installation&width=400&height=250&seq=socomar-pneumatic&orientation=landscape',
        description: 'Déploiement d\'un réseau pneumatique centralisé avec distribution modulaire.',
        technologies: ['Réseau aluminium Transair', 'Stations FRL SMC', 'Monitoring pression', 'Purges automatiques'],
        results: 'Distribution optimale, maintenance simplifiée, flexibilité maximale',
        duration: '6 mois',
        budget: '€85,000'
      },
      {
        title: 'Sécurité & Régulation BYF',
        client: 'BYF Engineering',
        image: 'https://readdy.ai/api/search-image?query=Pneumatic%20safety%20and%20regulation%20systems%20with%20pressure%20relief%20valves%20and%20safety%20controls%2C%20industrial%20pneumatic%20safety%20equipment%20installation%2C%20professional%20pneumatic%20safety%20engineering&width=400&height=250&seq=byf-safety&orientation=landscape',
        description: 'Système de sécurité pneumatique avec régulation pression et arrêts d\'urgence.',
        technologies: ['Soupapes sécurité Spirax', 'Régulateurs Norgren', 'Arrêts urgence pilotés', 'Surveillance continue'],
        results: 'Sécurité renforcée, conformité CE, incidents zéro',
        duration: '3 mois',
        budget: '€60,000'
      }
    ],
    instrumentation: [
      {
        title: 'Contrôle Qualité Chococam',
        client: 'Chococam',
        image: 'https://readdy.ai/api/search-image?query=Food%20quality%20control%20instrumentation%20system%20in%20chocolate%20manufacturing%20with%20sensors%20and%20analyzers%2C%20modern%20food%20safety%20monitoring%20equipment%2C%20professional%20food%20industry%20instrumentation&width=400&height=250&seq=chococam-quality&orientation=landscape',
        description: 'Système de contrôle qualité automatisé avec analyses en ligne et traçabilité complète.',
        technologies: ['Analyseurs NIR Buchi', 'Capteurs pH/conductivité', 'Chromatographie HPLC', 'LIMS integration'],
        results: 'Qualité garantie, traçabilité 100%, conformité HACCP',
        duration: '8 mois',
        budget: '€200,000'
      },
      {
        title: 'Instrumentation Cuves Guinness',
        client: 'Guinness Cameroun',
        image: 'https://readdy.ai/api/search-image?query=Advanced%20instrumentation%20system%20for%20brewery%20fermentation%20tanks%20with%20temperature%20and%20pressure%20sensors%2C%20modern%20brewing%20process%20monitoring%2C%20professional%20beverage%20industry%20instrumentation&width=400&height=250&seq=guinness-instrumentation&orientation=landscape',
        description: 'Instrumentation avancée des cuves avec mesure multi-paramètres et contrôle process.',
        technologies: ['Sondes Pt100 Endress', 'Transmetteurs pression Rosemount', 'Débitmètres Coriolis', 'Système DCS'],
        results: 'Précision maximale, répétabilité process, qualité constante',
        duration: '6 mois',
        budget: '€150,000'
      },
      {
        title: 'Mesure Process Olam',
        client: 'OLAM International',
        image: 'https://readdy.ai/api/search-image?query=Industrial%20process%20measurement%20instrumentation%20with%20flow%20meters%20and%20level%20sensors%20in%20food%20processing%20facility%2C%20modern%20process%20control%20instruments%2C%20professional%20industrial%20measurement%20systems&width=400&height=250&seq=olam-measurement&orientation=landscape',
        description: 'Système de mesure process avec instrumentation haute précision et acquisition données.',
        technologies: ['Débitmètres Krohne', 'Niveau radar Vega', 'Analyseurs Yokogawa', 'Historian OSIsoft'],
        results: 'Mesures fiables, optimisation process, efficacité +20%',
        duration: '7 mois',
        budget: '€180,000'
      },
      {
        title: 'Calibration BYF',
        client: 'BYF Engineering',
        image: 'https://readdy.ai/api/search-image?query=Professional%20instrument%20calibration%20laboratory%20with%20precision%20calibrators%20and%20measurement%20standards%2C%20modern%20metrology%20equipment%20for%20industrial%20instrumentation%2C%20calibration%20service%20facility&width=400&height=250&seq=byf-calibration&orientation=landscape',
        description: 'Centre de calibration avec équipements métrologie et traçabilité étalons nationaux.',
        technologies: ['Calibrateurs Fluke', 'Étalons pression DH-Budenberg', 'Bains thermostatés Hart', 'Logiciel métrologie'],
        results: 'Traçabilité assurée, conformité ISO 17025, précision maximale',
        duration: '4 mois',
        budget: '€120,000'
      },
      {
        title: 'Capteurs Movis',
        client: 'Movis Technologies',
        image: 'https://readdy.ai/api/search-image?query=Modern%20industrial%20sensors%20and%20monitoring%20devices%20installation%20with%20wireless%20communication%2C%20IoT%20sensors%20for%20industrial%20monitoring%2C%20advanced%20sensor%20technology%20deployment&width=400&height=250&seq=movis-sensors&orientation=landscape',
        description: 'Déploiement de réseau de capteurs IoT avec communication sans fil et analytics.',
        technologies: ['Capteurs IoT LoRaWAN', 'Passerelles Kerlink', 'Plateforme ThingWorx', 'Analytics edge'],
        results: 'Monitoring temps réel, maintenance prédictive, coûts -25%',
        duration: '5 mois',
        budget: '€100,000'
      }
    ]
  };

  const getColorClasses = (color: string) => {
    const colors = {
      orange: 'bg-orange-500 text-white border-orange-500',
      yellow: 'bg-yellow-500 text-white border-yellow-500',
      blue: 'bg-teal-500 text-white border-teal-500',
      green: 'bg-green-500 text-white border-green-500',
      purple: 'bg-purple-500 text-white border-purple-500'
    };
    return colors[color as keyof typeof colors] || colors.orange;
  };

  const getInactiveColorClasses = (color: string) => {
    const colors = {
      orange: 'bg-orange-50 text-orange-600 border-orange-200 hover:bg-orange-100',
      yellow: 'bg-yellow-50 text-yellow-600 border-yellow-200 hover:bg-yellow-100',
      blue: 'bg-teal-50 text-teal-600 border-teal-200 hover:bg-teal-100',
      green: 'bg-green-50 text-green-600 border-green-200 hover:bg-green-100',
      purple: 'bg-purple-50 text-purple-600 border-purple-200 hover:bg-purple-100'
    };
    return colors[color as keyof typeof colors] || colors.orange;
  };

  return (
    <section id="projets" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-900 mb-6">
            Nos <span className="text-orange-500">Projets</span> par Expertise
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-12">
            Découvrez nos réalisations techniques classées par domaine d'expertise. 
            Chaque projet démontre notre savoir-faire et notre engagement qualité.
          </p>

          {/* Onglets de catégories */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full border-2 font-bold transition-all duration-300 whitespace-nowrap ${
                  activeCategory === category.id
                    ? getColorClasses(category.color)
                    : getInactiveColorClasses(category.color)
                }`}
              >
                <i className={`${category.icon} mr-2`}></i>
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Projets de la catégorie active */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects[activeCategory as keyof typeof projects]?.map((project, index) => (
            <div key={index} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
              <div 
                className="h-48 bg-cover bg-center relative"
                style={{ backgroundImage: `url('${project.image}')` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute top-4 right-4">
                  <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {project.duration}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="text-lg font-black">{project.budget}</div>
                </div>
              </div>

              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-black text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-orange-500 font-medium text-sm">{project.client}</p>
                </div>

                <p className="text-gray-600 mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="font-bold text-gray-900 mb-3">Technologies utilisées :</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Résultats */}
                <div className="mb-6">
                  <h4 className="font-bold text-gray-900 mb-2">Résultats obtenus :</h4>
                  <div className="bg-green-50 border-l-4 border-green-500 p-3 rounded">
                    <p className="text-green-700 text-sm font-medium">{project.results}</p>
                  </div>
                </div>

                {/* Bouton devis */}
                <form 
                  action="https://readdy.ai/api/form/d4tcm9capcs36ntc0d30" 
                  method="POST" 
                  data-readdy-form
                  className="space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const formData = new FormData(e.target as HTMLFormElement);
                    const data = new URLSearchParams();
                    data.append('projet', project.title);
                    data.append('client_reference', project.client);
                    data.append('message', `Demande de devis pour un projet similaire à: ${project.title}`);
                    
                    fetch('https://readdy.ai/api/form/d4tcm9capcs36ntc0d30', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                      body: data.toString()
                    }).then(() => {
                      alert('Demande envoyée ! Nous vous contacterons sous 24h.');
                    });
                  }}
                >
                  <input type="hidden" name="projet" value={project.title} />
                  <input type="hidden" name="client_reference" value={project.client} />
                  <button 
                    type="submit"
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-bold transition-all duration-300 hover:scale-105 whitespace-nowrap"
                  >
                    <i className="ri-file-text-line mr-2"></i>
                    Demander un Devis Similaire
                  </button>
                </form>
              </div>
            </div>
          ))}
        </div>

        {/* Message de disponibilité */}
        <div className="mt-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 text-white text-center">
          <div className="max-w-4xl mx-auto">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="ri-customer-service-line text-2xl"></i>
            </div>
            <h3 className="text-3xl font-black mb-4">Projet Spécifique ?</h3>
            <p className="text-xl text-orange-100 mb-8 leading-relaxed">
              Vous ne trouvez pas exactement votre type de projet ? Pas de problème ! 
              SOFIPAC réalise des <strong>projets sur-mesure</strong> dans tous les domaines industriels.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-2xl font-black mb-2">✓ Étude Gratuite</div>
                <div className="text-orange-100">Analyse de vos besoins</div>
              </div>
              <div>
                <div className="text-2xl font-black mb-2">✓ Devis 48h</div>
                <div className="text-orange-100">Proposition technique détaillée</div>
              </div>
              <div>
                <div className="text-2xl font-black mb-2">✓ Livraison Garantie</div>
                <div className="text-orange-100">Respect des délais convenus</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
