
import React, { useState } from 'react';

export const QuoteFormSection: React.FC = () => {
  const [formData, setFormData] = useState({
    company: '',
    name: '',
    email: '',
    phone: '',
    sector: '',
    project: '',
    equipment: '',
    budget: '',
    timeline: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formDataToSend = new URLSearchParams();
      Object.entries(formData).forEach(([key, value]) => {
        formDataToSend.append(key, value);
      });

      const response = await fetch('https://readdy.ai/api/form/d4tb4oitj9hepa8fj11g', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formDataToSend
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          company: '',
          name: '',
          email: '',
          phone: '',
          sector: '',
          project: '',
          equipment: '',
          budget: '',
          timeline: '',
          message: ''
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const sectors = [
    'Industrie agro-alimentaire',
    'Industrie textile',
    'Industrie chimique',
    'Énergie & utilities',
    'Métallurgie',
    'Cimenterie & BTP',
    'Autre secteur'
  ];

  const equipmentTypes = [
    'Automates programmables',
    'Capteurs industriels',
    'IHM - Interfaces Homme-Machine',
    'Régulateurs de température',
    'Sondes & thermocouples',
    'Solution complète',
    'Autre équipement'
  ];

  const budgetRanges = [
    'Moins de 10 000 FCFA',
    '10 000 - 50 000 FCFA',
    '50 000 - 200 000 FCFA',
    '200 000 - 500 000 FCFA',
    '500 000 - 1 000 000 FCFA',
    'Plus de 1 000 000 FCFA'
  ];

  const timelines = [
    'Urgent (moins d\'1 mois)',
    'Court terme (1-3 mois)',
    'Moyen terme (3-6 mois)',
    'Long terme (6+ mois)',
    'À définir'
  ];

  return (
    <section id="quote" className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4">
            DEMANDE PERSONNALISÉE
          </div>
          <h2 className="text-5xl font-black text-gray-900 leading-tight mb-6">
            Obtenez Votre Devis Automatisme
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Nos ingénieurs étudient votre projet et vous proposent une solution 
            d'automatisme sur mesure sous 24h.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Form */}
          <div className="bg-white rounded-3xl p-10 shadow-xl">
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Formulaire de Demande de Devis
              </h3>
              <p className="text-gray-600">
                Remplissez ce formulaire pour recevoir une proposition technique et commerciale adaptée.
              </p>
            </div>

            <form id="quote-form" data-readdy-form onSubmit={handleSubmit} className="space-y-6">
              {/* Company & Contact Info */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Entreprise *
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    placeholder="Nom de votre entreprise"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Nom & Prénom *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    placeholder="Votre nom complet"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    placeholder="votre.email@entreprise.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    placeholder="+237 6XX XXX XXX"
                  />
                </div>
              </div>

              {/* Project Details */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Secteur d'activité *
                  </label>
                  <select
                    name="sector"
                    value={formData.sector}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="">Sélectionnez votre secteur</option>
                    {sectors.map((sector, index) => (
                      <option key={index} value={sector}>{sector}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Type d'équipement *
                  </label>
                  <select
                    name="equipment"
                    value={formData.equipment}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="">Sélectionnez l'équipement</option>
                    {equipmentTypes.map((equipment, index) => (
                      <option key={index} value={equipment}>{equipment}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Description du projet *
                </label>
                <textarea
                  name="project"
                  value={formData.project}
                  onChange={handleChange}
                  required
                  rows={4}
                  maxLength={500}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
                  placeholder="Décrivez votre projet d'automatisation, vos besoins spécifiques, contraintes techniques..."
                />
                <div className="text-right text-sm text-gray-500 mt-1">
                  {formData.project.length}/500 caractères
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Budget prévisionnel
                  </label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="">Sélectionnez votre budget</option>
                    {budgetRanges.map((budget, index) => (
                      <option key={index} value={budget}>{budget}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Délai souhaité
                  </label>
                  <select
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="">Sélectionnez le délai</option>
                    {timelines.map((timeline, index) => (
                      <option key={index} value={timeline}>{timeline}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Informations complémentaires
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={3}
                  maxLength={500}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
                  placeholder="Questions spécifiques, contraintes particulières, demandes d'accompagnement..."
                />
                <div className="text-right text-sm text-gray-500 mt-1">
                  {formData.message.length}/500 caractères
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-amber-900 text-white font-bold py-4 px-6 rounded-xl hover:bg-amber-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-300 whitespace-nowrap"
                >
                  {isSubmitting ? (
                    <>
                      <i className="ri-loader-4-line animate-spin mr-2"></i>
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <i className="ri-send-plane-line mr-2"></i>
                      Envoyer ma demande de devis
                    </>
                  )}
                </button>
              </div>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <div className="bg-green-100 text-green-900 p-4 rounded-xl border border-green-200">
                  <i className="ri-check-line mr-2"></i>
                  Votre demande a été envoyée avec succès ! Nous vous recontacterons sous 24h.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="bg-red-100 text-red-900 p-4 rounded-xl border border-red-200">
                  <i className="ri-error-warning-line mr-2"></i>
                  Une erreur est survenue. Veuillez réessayer ou nous contacter directement.
                </div>
              )}
            </form>
          </div>

          {/* Benefits & Contact Info */}
          <div className="space-y-8">
            {/* Benefits */}
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Pourquoi Demander un Devis ?
              </h3>
              
              <div className="space-y-6">
                {[
                  {
                    icon: 'ri-user-star-line',
                    title: 'Expertise Technique',
                    description: 'Nos ingénieurs analysent vos besoins et proposent la solution optimale.'
                  },
                  {
                    icon: 'ri-money-dollar-circle-line',
                    title: 'Prix Compétitifs',
                    description: 'Tarifs négociés directement avec les fabricants, sans intermédiaire.'
                  },
                  {
                    icon: 'ri-customer-service-2-line',
                    title: 'Support Complet',
                    description: 'Installation, formation, maintenance et support technique inclus.'
                  },
                  {
                    icon: 'ri-shield-check-line',
                    title: 'Garantie Qualité',
                    description: 'Produits certifiés et garantie constructeur sur tous nos équipements.'
                  }
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <i className={`${benefit.icon} text-xl text-amber-900`}></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-1">{benefit.title}</h4>
                      <p className="text-gray-600 text-sm">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Emergency */}
            <div className="bg-gradient-to-r from-amber-900 to-amber-800 rounded-3xl p-8 text-white">
              <h3 className="text-xl font-bold mb-4">
                <i className="ri-alarm-warning-line mr-2"></i>
                Besoin Urgent ?
              </h3>
              <p className="text-amber-100 mb-6">
                Pour les demandes urgentes, contactez directement nos experts techniques.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <i className="ri-phone-line text-xl"></i>
                  <div>
                    <div className="font-semibold">Douala</div>
                    <div className="text-amber-100">+237 6XX XXX XXX</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <i className="ri-phone-line text-xl"></i>
                  <div>
                    <div className="font-semibold">Garoua</div>
                    <div className="text-amber-100">+237 6XX XXX XXX</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <i className="ri-whatsapp-line text-xl"></i>
                  <div>
                    <div className="font-semibold">WhatsApp Business</div>
                    <div className="text-amber-100">Disponible 24h/24</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
