
import React, { useState } from 'react';

export const QuoteFormSection: React.FC = () => {
  const [formData, setFormData] = useState({
    company: '',
    contact_name: '',
    email: '',
    phone: '',
    project_type: '',
    voltage_level: '',
    power_required: '',
    installation_type: '',
    environment: '',
    timeline: '',
    certifications: [],
    current_installation: '',
    budget_range: '',
    additional_services: [],
    project_description: '',
    location: '',
    urgency: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: checked 
        ? [...(prev[name as keyof typeof prev] as string[]), value]
        : (prev[name as keyof typeof prev] as string[]).filter(item => item !== value)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    // Validate required fields
    if (!formData.company || !formData.contact_name || !formData.email || !formData.phone) {
      setSubmitStatus('Veuillez remplir tous les champs obligatoires');
      setIsSubmitting(false);
      return;
    }

    // Validate textarea length
    if (formData.project_description.length > 500) {
      setSubmitStatus('La description du projet ne peut pas dépasser 500 caractères');
      setIsSubmitting(false);
      return;
    }

    try {
      const formDataToSubmit = new FormData();
      
      // Add all form fields
      Object.entries(formData).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          formDataToSubmit.append(key, value.join(', '));
        } else {
          formDataToSubmit.append(key, value);
        }
      });

      const response = await fetch('https://readdy.ai/api/form/d3i8h1bef0msdmqg1oc0', {
        method: 'POST',
        body: formDataToSubmit
      });

      if (response.ok) {
        setSubmitStatus('Votre demande de devis a été envoyée avec succès ! Nous vous contacterons sous 24h.');
        setFormData({
          company: '', contact_name: '', email: '', phone: '', project_type: '',
          voltage_level: '', power_required: '', installation_type: '', environment: '',
          timeline: '', certifications: [], current_installation: '', budget_range: '',
          additional_services: [], project_description: '', location: '', urgency: ''
        });
      } else {
        setSubmitStatus('Erreur lors de l\'envoi. Veuillez réessayer.');
      }
    } catch (error) {
      setSubmitStatus('Erreur de connexion. Veuillez réessayer.');
    }

    setIsSubmitting(false);
  };

  return (
    <section className="py-20 bg-white" id="devis">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Partie gauche - Informations */}
          <div>
            <div className="inline-flex items-center px-4 py-2 bg-yellow-100 rounded-full mb-6">
              <i className="ri-calculator-line text-yellow-600 mr-2"></i>
              <span className="text-yellow-800 font-medium">Devis Gratuit</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Votre Projet
              <span className="text-yellow-600"> Électrique</span>
            </h2>
            
            <p className="text-xl text-gray-600 mb-8">
              Confiez-nous votre projet électrique industriel. Nos experts analysent vos besoins 
              et vous proposent une solution sur mesure adaptée à vos contraintes techniques et budgétaires.
            </p>

            {/* Avantages du service */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center">
                <div className="w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center mr-3">
                  <i className="ri-check-line text-yellow-600 text-sm"></i>
                </div>
                <span className="text-gray-700">Étude technique gratuite et sans engagement</span>
              </div>
              <div className="flex items-center">
                <div className="w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center mr-3">
                  <i className="ri-check-line text-yellow-600 text-sm"></i>
                </div>
                <span className="text-gray-700">Réponse sous 24h par nos ingénieurs</span>
              </div>
              <div className="flex items-center">
                <div className="w-6 h-6 bg-yellow-100 rounded-full flex items-center justify-center mr-3">
                  <i className="ri-check-line text-yellow-600 text-sm"></i>
                </div>
                <span className="text-gray-700">Accompagnement de A à Z jusqu'à la mise en service</span>
              </div>
            </div>

            {/* Informations de contact */}
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="font-bold text-gray-900 mb-4">Contact Direct</h3>
              <div className="space-y-3">
                <div className="flex items-center">
                  <i className="ri-phone-line text-yellow-600 mr-3"></i>
                  <span className="text-gray-700">+33 4 76 25 85 85</span>
                </div>
                <div className="flex items-center">
                  <i className="ri-mail-line text-yellow-600 mr-3"></i>
                  <span className="text-gray-700">electricite@sofipac.fr</span>
                </div>
                <div className="flex items-center">
                  <i className="ri-map-pin-line text-yellow-600 mr-3"></i>
                  <span className="text-gray-700">Zone Industrielle de Centr'Alp, Voreppe</span>
                </div>
              </div>
            </div>
          </div>

          {/* Partie droite - Formulaire */}
          <div className="bg-gray-50 rounded-2xl p-8">
            <form onSubmit={handleSubmit} data-readdy-form id="devis-electricite-form">
              <div className="space-y-6">
                {/* Informations entreprise */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Entreprise *
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Contact *
                    </label>
                    <input
                      type="text"
                      name="contact_name"
                      value={formData.contact_name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Téléphone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm"
                      required
                    />
                  </div>
                </div>

                {/* Caractéristiques du projet */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Type de projet
                    </label>
                    <select
                      name="project_type"
                      value={formData.project_type}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm"
                    >
                      <option value="">Sélectionner</option>
                      <option value="nouvelle-installation">Nouvelle installation</option>
                      <option value="renovation">Rénovation</option>
                      <option value="extension">Extension</option>
                      <option value="mise-conformite">Mise en conformité</option>
                      <option value="maintenance">Maintenance</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Niveau de tension
                    </label>
                    <select
                      name="voltage_level"
                      value={formData.voltage_level}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm"
                    >
                      <option value="">Sélectionner</option>
                      <option value="bt-230-400v">BT 230/400V</option>
                      <option value="bt-690v">BT 690V</option>
                      <option value="mt-5-15kv">MT 5-15kV</option>
                      <option value="mt-20-36kv">MT 20-36kV</option>
                      <option value="ht">HT &gt; 50kV</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Puissance requise
                    </label>
                    <select
                      name="power_required"
                      value={formData.power_required}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm"
                    >
                      <option value="">Sélectionner</option>
                      <option value="0-50kw">0 à 50kW</option>
                      <option value="50-250kw">50 à 250kW</option>
                      <option value="250kw-1mw">250kW à 1MW</option>
                      <option value="1-5mw">1 à 5MW</option>
                      <option value="plus-5mw">Plus de 5MW</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Type d'installation
                    </label>
                    <select
                      name="installation_type"
                      value={formData.installation_type}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm"
                    >
                      <option value="">Sélectionner</option>
                      <option value="armoires-tgbt">Armoires TGBT</option>
                      <option value="distribution">Distribution électrique</option>
                      <option value="commande-moteur">Commande moteur</option>
                      <option value="variation-vitesse">Variation de vitesse</option>
                      <option value="eclairage">Éclairage industriel</option>
                      <option value="instrumentation">Instrumentation</option>
                    </select>
                  </div>
                </div>

                {/* Environnement et contraintes */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Environnement
                    </label>
                    <select
                      name="environment"
                      value={formData.environment}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm"
                    >
                      <option value="">Sélectionner</option>
                      <option value="interieur-sec">Intérieur sec</option>
                      <option value="interieur-humide">Intérieur humide</option>
                      <option value="exterieur-abrite">Extérieur abrité</option>
                      <option value="exterieur-expose">Extérieur exposé</option>
                      <option value="atex-zone1">ATEX Zone 1</option>
                      <option value="atex-zone2">ATEX Zone 2</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Délai souhaité
                    </label>
                    <select
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm"
                    >
                      <option value="">Sélectionner</option>
                      <option value="urgent-1-mois">Urgent (1 mois)</option>
                      <option value="court-2-3-mois">Court terme (2-3 mois)</option>
                      <option value="moyen-6-mois">Moyen terme (6 mois)</option>
                      <option value="long-plus-6-mois">Long terme (+ 6 mois)</option>
                    </select>
                  </div>
                </div>

                {/* Certifications requises */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Certifications requises
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {['CE', 'ATEX', 'IEC 61439', 'NFC 15-100', 'DESP', 'SIL'].map((cert) => (
                      <label key={cert} className="flex items-center">
                        <input
                          type="checkbox"
                          name="certifications"
                          value={cert}
                          onChange={handleCheckboxChange}
                          className="mr-2 text-yellow-500 focus:ring-yellow-500"
                        />
                        <span className="text-sm text-gray-700">{cert}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Services additionnels */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Services additionnels
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {[
                      'Étude technique', 
                      'Installation sur site', 
                      'Mise en service', 
                      'Formation utilisateurs',
                      'Maintenance préventive',
                      'SAV 24/7'
                    ].map((service) => (
                      <label key={service} className="flex items-center">
                        <input
                          type="checkbox"
                          name="additional_services"
                          value={service}
                          onChange={handleCheckboxChange}
                          className="mr-2 text-yellow-500 focus:ring-yellow-500"
                        />
                        <span className="text-sm text-gray-700">{service}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Description du projet */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description détaillée du projet (max 500 caractères)
                  </label>
                  <textarea
                    name="project_description"
                    value={formData.project_description}
                    onChange={handleInputChange}
                    maxLength={500}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm"
                    placeholder="Décrivez votre projet, vos contraintes spécifiques, équipements existants..."
                  />
                  <div className="text-xs text-gray-500 mt-1">
                    {formData.project_description.length}/500 caractères
                  </div>
                </div>

                {/* Localisation */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Localisation du projet
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent text-sm"
                    placeholder="Ville, région..."
                  />
                </div>

                {/* Message de statut */}
                {submitStatus && (
                  <div className={`p-4 rounded-lg ${
                    submitStatus.includes('succès') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {submitStatus}
                  </div>
                )}

                {/* Bouton de soumission */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-4 bg-yellow-500 text-white font-semibold rounded-lg hover:bg-yellow-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-300 whitespace-nowrap"
                >
                  {isSubmitting ? (
                    <>
                      <i className="ri-loader-4-line animate-spin mr-2"></i>
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <i className="ri-send-plane-line mr-2"></i>
                      Demander un devis gratuit
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
