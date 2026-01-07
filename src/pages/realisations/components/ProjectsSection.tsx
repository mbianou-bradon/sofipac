import React, { useState } from 'react';

const ProjectsSection = () => {
  const [activeCategory, setActiveCategory] = useState('electricite');

  const categories = [
    { id: 'electricite', name: 'Électricité Industrielle', icon: 'ri-flashlight-line', color: 'orange' },
    { id: 'automatisme', name: 'Automatisme & Contrôle', icon: 'ri-settings-3-line', color: 'yellow' },
    { id: 'maintenance', name: 'Maintenance Industrielle', icon: 'ri-tools-line', color: 'green' }
  ];

  const projects = {
    electricite: [
      {
        title: 'Fosse De Relevation TOD SVT Devis',
        client: 'Boissons du Cameroun',
        image: 'https://readdy.ai/api/search-image?query=Industrial%20wastewater%20pumping%20station%20electrical%20installation%20with%20control%20panels%20and%20motor%20starters%20in%20beverage%20manufacturing%20facility%2C%20modern%20electrical%20pump%20control%20system%20with%20automation%2C%20professional%20industrial%20electrical%20engineering%20project%20in%20African%20factory&width=400&height=250&seq=tod-svt-pumping&orientation=landscape',
        description: 'Installation électrique complète d\'une fosse de relevage avec système de pompage automatisé, tableaux de commande et protection électrique pour la gestion des eaux usées industrielles.',
        technologies: ['Tableaux électriques BT', 'Démarreurs moteurs', 'Protection IP65', 'Automatisme pompage', 'Câblage industriel'],
        results: 'Système fiable, gestion automatique des niveaux, sécurité renforcée',
        duration: '6 semaines',
        budget: '4,498,888 XAF'
      },
      {
        title: 'Optimisation de l\'Éclairage Zone Caustique',
        client: 'Guinness Cameroun',
        image: 'https://readdy.ai/api/search-image?query=Industrial%20LED%20lighting%20upgrade%20in%20chemical%20processing%20area%20with%20explosion-proof%20fixtures%2C%20modern%20industrial%20lighting%20system%20in%20caustic%20solution%20treatment%20zone%2C%20professional%20electrical%20lighting%20installation%20in%20brewery%20facility&width=400&height=250&seq=guinness-lighting-caustic&orientation=landscape',
        description: 'Optimisation complète du système d\'éclairage dans la zone de traitement des solutions caustiques avec luminaires industriels adaptés aux environnements corrosifs et normes de sécurité renforcées.',
        technologies: ['Luminaires LED industriels', 'Protection ATEX', 'Éclairage anti-corrosion', 'Détection présence', 'Conformité NFC'],
        results: 'Visibilité optimale, sécurité accrue, économie énergie -60%',
        duration: '4 semaines',
        budget: '1,850,000 XAF'
      },
      {
        title: 'Assainissement Zone Dissolution Sucre',
        client: 'SodeCoton',
        image: 'https://readdy.ai/api/search-image?query=Industrial%20electrical%20sanitation%20system%20in%20sugar%20dissolution%20area%20with%20stainless%20steel%20equipment%20and%20electrical%20installations%2C%20modern%20food%20processing%20electrical%20infrastructure%2C%20professional%20electrical%20engineering%20in%20African%20industrial%20facility&width=400&height=250&seq=sodecoton-sugar-zone&orientation=landscape',
        description: 'Projet d\'assainissement électrique de la zone de dissolution du sucre incluant mise aux normes, protection électrique et installation de nouveaux équipements conformes aux standards alimentaires.',
        technologies: ['Mise aux normes NFC', 'Protection différentielle', 'Équipements IP67', 'Câblage alimentaire', 'Tableaux inox'],
        results: 'Conformité totale, sécurité alimentaire, fiabilité système',
        duration: '3 semaines',
        budget: '939,000 XAF'
      },
      {
        title: 'Alimentation Containers Frigorifiques',
        client: 'SOCAVER',
        image: 'https://readdy.ai/api/search-image?query=Electrical%20power%20distribution%20system%20for%20refrigerated%20shipping%20containers%20with%20industrial%20electrical%20panels%20and%20cable%20management%2C%20modern%20cold%20storage%20electrical%20infrastructure%2C%20professional%20electrical%20installation%20for%20refrigeration%20units%20in%20African%20port%20facility&width=400&height=250&seq=socaver-containers&orientation=landscape',
        description: 'Installation du système d\'alimentation électrique et mise en marche de containers frigorifiques avec distribution électrique, protection et monitoring de la consommation énergétique.',
        technologies: ['Distribution électrique BT', 'Comptage énergie', 'Protection thermique', 'Câblage containers', 'Supervision consommation'],
        results: 'Alimentation stable, monitoring temps réel, optimisation coûts',
        duration: '5 semaines',
        budget: '2,445,341 XAF'
      },
      {
        title: 'Installation Coffret Électrique Brassage',
        client: 'Boissons du Cameroun',
        image: 'https://readdy.ai/api/search-image?query=Industrial%20electrical%20control%20cabinet%20installation%20for%20brewing%20process%20with%20pre-wiring%20and%20automation%20components%2C%20modern%20brewery%20electrical%20panel%20with%20PLC%20and%20motor%20controls%2C%20professional%20electrical%20engineering%20in%20beverage%20production%20facility&width=400&height=250&seq=bdc-brewing-cabinet&orientation=landscape',
        description: 'Installation et précâblage d\'un coffret électrique dédié au processus de brassage avec intégration des commandes moteurs, protection et interface de contrôle.',
        technologies: ['Coffret électrique IP65', 'Précâblage industriel', 'Contacteurs moteurs', 'Protection process', 'Interface HMI'],
        results: 'Installation rapide, câblage optimisé, maintenance facilitée',
        duration: '7 semaines',
        budget: '4,790,253 XAF'
      },
      {
        title: 'Éclairage Zone Solution Caustique',
        client: 'Guinness Cameroun',
        image: 'https://readdy.ai/api/search-image?query=Specialized%20industrial%20lighting%20installation%20in%20caustic%20chemical%20zone%20with%20corrosion-resistant%20fixtures%20and%20safety%20lighting%2C%20modern%20LED%20lighting%20system%20in%20hazardous%20chemical%20area%2C%20professional%20electrical%20lighting%20engineering%20in%20brewery&width=400&height=250&seq=guinness-caustic-lighting&orientation=landscape',
        description: 'Installation d\'un système d\'éclairage spécialisé pour la zone de solutions caustiques avec luminaires résistants à la corrosion et conformité aux normes de sécurité chimique.',
        technologies: ['Luminaires anti-corrosion', 'LED haute efficacité', 'Protection chimique', 'Éclairage sécurité', 'Normes ATEX'],
        results: 'Sécurité maximale, résistance corrosion, durabilité accrue',
        duration: '3 semaines',
        budget: '1,650,000 XAF'
      },
      {
        title: 'Mise en Conformité Éclairage Ligne 9',
        client: 'Boissons du Cameroun',
        image: 'https://readdy.ai/api/search-image?query=Clean%20room%20lighting%20compliance%20upgrade%20in%20beverage%20bottling%20line%20with%20hygienic%20LED%20fixtures%2C%20modern%20food-grade%20lighting%20installation%20in%20packaging%20area%2C%20professional%20electrical%20compliance%20project%20in%20African%20bottling%20plant&width=400&height=250&seq=bdc-line9-lighting&orientation=landscape',
        description: 'Mise en conformité complète du système d\'éclairage dans la zone propre de conditionnement ligne 9 selon les normes d\'hygiène alimentaire et d\'efficacité énergétique.',
        technologies: ['Luminaires zone propre', 'LED alimentaire', 'Conformité HACCP', 'Éclairage uniforme', 'Économie énergie'],
        results: 'Conformité HACCP, éclairage optimal, économie -55%',
        duration: '4 semaines',
        budget: '2,385,477 XAF'
      },
      {
        title: 'Précâblage Coffret Relevage Koumassi',
        client: 'Boissons du Cameroun',
        image: 'https://readdy.ai/api/search-image?query=Pre-wired%20electrical%20control%20panel%20for%20wastewater%20pumping%20station%20in%20bottling%20facility%2C%20industrial%20electrical%20cabinet%20with%20motor%20starters%20and%20automation%2C%20professional%20electrical%20pre-wiring%20project%20in%20African%20beverage%20plant&width=400&height=250&seq=bdc-koumassi-pumping&orientation=landscape',
        description: 'Précâblage complet du coffret de relevage des eaux usées de la fosse d\'empotage à Koumassi avec système de commande automatique et protection des équipements de pompage.',
        technologies: ['Précâblage industriel', 'Coffret étanche IP65', 'Commande automatique', 'Protection moteurs', 'Sécurité électrique'],
        results: 'Installation plug & play, mise en service rapide, fiabilité',
        duration: '3 semaines',
        budget: '1,580,000 XAF'
      }
    ],
    automatisme: [
      {
        title: 'Fosse De Relevation TOD SVT Devis',
        client: 'Boissons du Cameroun',
        image: 'https://readdy.ai/api/search-image?query=Automated%20pumping%20station%20control%20system%20with%20level%20sensors%20and%20PLC%20automation%20in%20industrial%20wastewater%20facility%2C%20modern%20pump%20automation%20with%20SCADA%20monitoring%2C%20professional%20industrial%20automation%20project%20in%20African%20factory&width=400&height=250&seq=tod-automation&orientation=landscape',
        description: 'Système d\'automatisation complet de la fosse de relevage avec capteurs de niveau, automate programmable et supervision pour une gestion optimale du pompage des eaux industrielles.',
        technologies: ['Automate Schneider', 'Capteurs niveau', 'Supervision SCADA', 'Variateurs pompes', 'Télésurveillance'],
        results: 'Gestion automatique, alertes temps réel, optimisation pompage',
        duration: '6 semaines',
        budget: '4,498,888 XAF'
      },
      {
        title: 'Installation Coffret Électrique Brassage',
        client: 'Boissons du Cameroun',
        image: 'https://readdy.ai/api/search-image?query=Automated%20brewing%20control%20system%20with%20PLC%20and%20HMI%20interface%20in%20beverage%20production%2C%20modern%20brewery%20automation%20with%20temperature%20and%20flow%20control%2C%20professional%20process%20automation%20in%20African%20bottling%20facility&width=400&height=250&seq=brewing-automation&orientation=landscape',
        description: 'Système d\'automatisation du processus de brassage avec contrôle température, pression et flux, intégrant automate et interface opérateur pour un pilotage précis.',
        technologies: ['PLC Siemens', 'Interface HMI', 'Régulation process', 'Capteurs process', 'Traçabilité production'],
        results: 'Qualité constante, traçabilité complète, productivité +30%',
        duration: '7 semaines',
        budget: '4,790,253 XAF'
      }
    ],
    maintenance: [
      {
        title: 'Maintenance Pont Bascule',
        client: 'CIMENCAM',
        image: 'https://readdy.ai/api/search-image?query=Industrial%20weighbridge%20maintenance%20and%20calibration%20in%20cement%20manufacturing%20plant%20with%20electronic%20load%20cells%20and%20control%20systems%2C%20modern%20truck%20scale%20maintenance%20service%2C%20professional%20industrial%20weighing%20equipment%20maintenance%20in%20African%20cement%20factory&width=400&height=250&seq=cimencam-weighbridge&orientation=landscape',
        description: 'Service de maintenance préventive et corrective du pont bascule industriel incluant calibration, vérification des capteurs de pesage et mise à jour du système électronique.',
        technologies: ['Calibration métrologique', 'Capteurs pesage', 'Électronique embarquée', 'Diagnostic système', 'Conformité métrologie'],
        results: 'Précision restaurée, conformité métrologique, fiabilité accrue',
        duration: '2 semaines',
        budget: '1,250,000 XAF'
      },
      {
        title: 'Précâblage Coffret Relevage Koumassi',
        client: 'Boissons du Cameroun',
        image: 'https://readdy.ai/api/search-image?query=Industrial%20electrical%20maintenance%20and%20pre-wiring%20service%20for%20pumping%20control%20panel%2C%20professional%20electrical%20cabinet%20maintenance%20with%20testing%20equipment%2C%20maintenance%20engineering%20service%20in%20African%20beverage%20facility&width=400&height=250&seq=maintenance-koumassi&orientation=landscape',
        description: 'Service de précâblage et maintenance du coffret de relevage avec vérification complète des connexions, test des protections et optimisation du système de commande.',
        technologies: ['Maintenance préventive', 'Test électrique', 'Vérification connexions', 'Optimisation câblage', 'Documentation technique'],
        results: 'Fiabilité maximale, maintenance facilitée, durée de vie prolongée',
        duration: '3 semaines',
        budget: '1,580,000 XAF'
      }
    ]
  };

  const getColorClasses = (color: string) => {
    const colors = {
      orange: 'bg-orange-500 text-white border-orange-500',
      yellow: 'bg-yellow-500 text-white border-yellow-500',
      green: 'bg-green-500 text-white border-green-500'
    };
    return colors[color as keyof typeof colors] || colors.orange;
  };

  const getInactiveColorClasses = (color: string) => {
    const colors = {
      orange: 'bg-orange-50 text-orange-600 border-orange-200 hover:bg-orange-100',
      yellow: 'bg-yellow-50 text-yellow-600 border-yellow-200 hover:bg-yellow-100',
      green: 'bg-green-50 text-green-600 border-green-200 hover:bg-green-100'
    };
    return colors[color as keyof typeof colors] || colors.orange;
  };

  return (
    <section id="projets" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-900 mb-6">
            Nos <span className="text-orange-500">Projets</span> Réalisés
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-12">
            Découvrez nos réalisations concrètes pour les plus grandes entreprises industrielles du Cameroun. 
            Chaque projet démontre notre expertise technique et notre engagement qualité.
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
