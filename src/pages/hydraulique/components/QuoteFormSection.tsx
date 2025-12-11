import React, { useState, useEffect } from 'react';

export const QuoteFormSection: React.FC = () => {
  const [formData, setFormData] = useState({
    company: '',
    contact: '',
    email: '',
    phone: '',
    project: '',
    application: '',
    pressure: '',
    flow: '',
    power: '',
    environment: '',
    timeline: '',
    budget: '',
    description: '',
    files: null as FileList | null
  });
  const [submitUrl] = useState('https://readdy.ai/api/form/d4tbhscapcs36ntc0cb0');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      files: e.target.files
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const submitData = new URLSearchParams();
      Object.entries(formData).forEach(([key, value]) => {
        if (key !== 'files' && value) {
          submitData.append(key, value as string);
        }
      });

      if (formData.files && formData.files.length > 0) {
        submitData.append('files', 'Uncollectable');
      }

      const response = await fetch(submitUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: submitData
      });

      if (response.ok) {
        setSubmitted(true);
      }
    } catch (error) {
      console.error('Erreur lors de l\'envoi:', error);
    }

    setIsSubmitting(false);
  };

  if (submitted) {
    return (
      <section className="py-24 bg-blue-50">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <div className="bg-white rounded-3xl p-12 shadow-lg">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <i className="ri-check-line text-3xl text-green-600"></i>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Demande de Devis Envoyée !
            </h3>
            <p className="text-xl text-gray-600 mb-8">
              Nos experts hydrauliques vous contacteront dans les 2 heures ouvrables 
              pour étudier votre projet en détail.
            </p>
            <button 
              onClick={() => setSubmitted(false)}
              className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-full hover:bg-blue-700 transition-colors duration-300"
            >
              Nouvelle Demande
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-blue-50">
      <div className="max-w-6xl mx-auto px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-4">
            DEMANDE DE DEVIS
          </div>
          <h2 className="text-5xl font-black text-gray-900 leading-tight">
            Configurez Votre Solution Hydraulique
          </h2>
          <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
            Décrivez votre application et recevez une proposition technique 
            et commerciale personnalisée sous 24h.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Form */}
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-6" data-readdy-form id="hydraulique-quote">
              {/* Company Info */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Société *
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Contact *
                  </label>
                  <input
                    type="text"
                    name="contact"
                    value={formData.contact}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    required
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    required
                  />
                </div>
              </div>

              {/* Project Details */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Type de Projet *
                  </label>
                  <select
                    name="project"
                    value={formData.project}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    required
                  >
                    <option value="">Sélectionnez...</option>
                    <option value="nouvelle-installation">Nouvelle Installation</option>
                    <option value="modernisation">Modernisation</option>
                    <option value="maintenance">Maintenance/SAV</option>
                    <option value="extension">Extension Système</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Application *
                  </label>
                  <select
                    name="application"
                    value={formData.application}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                    required
                  >
                    <option value="">Sélectionnez...</option>
                    <option value="presse-hydraulique">Presse Hydraulique</option>
                    <option value="machine-outil">Machine-Outil</option>
                    <option value="levage-manutention">Levage/Manutention</option>
                    <option value="engin-mobile">Engin Mobile</option>
                    <option value="automation">Automation</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>
              </div>

              {/* Technical Specs */}
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Pression (bar)
                  </label>
                  <input
                    type="number"
                    name="pressure"
                    value={formData.pressure}
                    onChange={handleInputChange}
                    placeholder="Ex: 200"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Débit (L/min)
                  </label>
                  <input
                    type="number"
                    name="flow"
                    value={formData.flow}
                    onChange={handleInputChange}
                    placeholder="Ex: 50"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Puissance (kW)
                  </label>
                  <input
                    type="number"
                    name="power"
                    value={formData.power}
                    onChange={handleInputChange}
                    placeholder="Ex: 15"
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Environnement
                  </label>
                  <select
                    name="environment"
                    value={formData.environment}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  >
                    <option value="">Sélectionnez...</option>
                    <option value="interieur-propre">Intérieur Propre</option>
                    <option value="interieur-industriel">Intérieur Industriel</option>
                    <option value="exterieur-abrite">Extérieur Abrité</option>
                    <option value="exterieur-expose">Extérieur Exposé</option>
                    <option value="environnement-severe">Environnement Sévère</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Délai Souhaité
                  </label>
                  <select
                    name="timeline"
                    value={formData.timeline}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                  >
                    <option value="">Sélectionnez...</option>
                    <option value="urgent">Urgent (&lt; 2 semaines)</option>
                    <option value="court-terme">Court terme (1 mois)</option>
                    <option value="moyen-terme">Moyen terme (2-3 mois)</option>
                    <option value="long-terme">Long terme (&gt; 3 mois)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Budget Estimatif
                </label>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                >
                  <option value="">Sélectionnez...</option>
                  <option value="moins-5M">Moins de 5M FCFA</option>
                  <option value="5M-20M">5M - 20M FCFA</option>
                  <option value="20M-50M">20M - 50M FCFA</option>
                  <option value="plus-50M">Plus de 50M FCFA</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Description du Projet *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  maxLength={500}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm resize-none"
                  placeholder="Décrivez votre application, vos contraintes techniques, vos objectifs..."
                  required
                ></textarea>
                <div className="text-right text-xs text-gray-500 mt-1">
                  {formData.description.length}/500 caractères
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Fichiers Techniques (optionnel)
                </label>
                <input
                  type="file"
                  name="files"
                  onChange={handleFileChange}
                  multiple
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
                <div className="text-xs text-gray-500 mt-1">
                  Formats acceptés : PDF, DOC, JPG, PNG (max 10MB)
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 text-white font-bold py-4 px-6 rounded-xl hover:bg-blue-700 disabled:opacity-50 transition-colors duration-300"
              >
                {isSubmitting ? (
                  <>
                    <i className="ri-loader-4-line animate-spin mr-2"></i>
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <i className="ri-send-plane-line mr-2"></i>
                    Envoyer ma Demande
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Info Panel */}
          <div className="space-y-8">
            {/* Contact Direct */}
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                <i className="ri-customer-service-2-line text-blue-600 mr-3"></i>
                Besoin d'un Conseil Immédiat ?
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <i className="ri-phone-line text-xl text-blue-600"></i>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Hotline Technique</div>
                    <div className="text-blue-600 font-bold">+237 696 91 18 65</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                    <i className="ri-whatsapp-line text-xl text-green-600"></i>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">WhatsApp Business</div>
                    <div className="text-green-600 font-bold">Assistance 24/7</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                    <i className="ri-mail-line text-xl text-amber-600"></i>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">Email Technique</div>
                    <div className="text-amber-600 font-bold">info@sofipacsarl.com</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Process */}
            <div className="bg-gradient-to-br from-blue-600 to-cyan-600 rounded-3xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6">
                Notre Processus d'Étude
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">1</div>
                  <span>Analyse de votre cahier des charges</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">2</div>
                  <span>Dimensionnement technique personnalisé</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">3</div>
                  <span>Proposition technique et commerciale</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">4</div>
                  <span>Support installation et mise en service</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
