
import React, { useState } from 'react';
import { Button } from '../../../components/base/Button';

export const CTASection: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    nom: '',
    entreprise: '',
    telephone: '',
    email: '',
    projet: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const formDataToSend = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        formDataToSend.append(key, value);
      });

      const response = await fetch('https://readdy.ai/api/form/d4tav1qtj9hepa8fj110', {
        method: 'POST',
        body: new URLSearchParams(formDataToSend as any)
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          nom: '',
          entreprise: '',
          telephone: '',
          email: '',
          projet: '',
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

  const productImages = [
    'https://readdy.ai/api/search-image?query=industrial%20electrical%20control%20panel%20cabinet%20with%20modern%20automation%20equipment%20clean%20professional%20lighting%20sophisticated%20wiring%20organized%20components%20high-tech%20industrial%20design&width=200&height=200&seq=product-001&orientation=squarish',
    'https://readdy.ai/api/search-image?query=precision%20industrial%20pressure%20sensor%20measurement%20instrument%20stainless%20steel%20construction%20professional%20product%20photography%20clean%20white%20background%20technical%20equipment&width=200&height=200&seq=product-002&orientation=squarish',
    'https://readdy.ai/api/search-image?query=industrial%20valve%20pneumatic%20actuator%20control%20system%20metallic%20finish%20professional%20product%20photography%20clean%20background%20automation%20component&width=200&height=200&seq=product-003&orientation=squarish',
    'https://readdy.ai/api/search-image?query=hydraulic%20pump%20industrial%20equipment%20motor%20drive%20system%20professional%20product%20photography%20metallic%20construction%20clean%20background&width=200&height=200&seq=product-004&orientation=squarish',
    'https://readdy.ai/api/search-image?query=industrial%20automation%20relay%20control%20module%20electrical%20component%20professional%20product%20photography%20clean%20white%20background%20modern%20design&width=200&height=200&seq=product-005&orientation=squarish'
  ];

  return (
    <section className="py-32 bg-stone-50">
      <div className="max-w-5xl mx-auto px-8 text-center">
        {/* Title */}
        <h2 className="text-5xl lg:text-6xl font-black text-gray-900 leading-tight mb-6 max-w-4xl mx-auto">
          Démarrez Votre Projet Industriel Aujourd'hui
        </h2>
        
        {/* Subtitle */}
        <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
          Notre équipe d'ingénieurs est prête à vous accompagner dans tous vos défis industriels
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
          <Button 
            variant="primary" 
            size="lg"
            onClick={() => setShowForm(!showForm)}
          >
            <i className="ri-file-text-line mr-3 text-xl"></i>
            Demander un Devis Gratuit
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            href="tel:+237233XXXXXX"
          >
            <i className="ri-phone-line mr-3 text-xl"></i>
            Être Rappelé
          </Button>
        </div>

        {/* Contact Form */}
        {showForm && (
          <div className="max-w-2xl mx-auto mb-16">
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Demande de Devis</h3>
              
              {submitStatus === 'success' && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
                  <div className="flex items-center">
                    <i className="ri-check-line text-green-600 text-xl mr-3"></i>
                    <p className="text-green-800">Votre demande a été envoyée avec succès. Nous vous contacterons rapidement.</p>
                  </div>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
                  <div className="flex items-center">
                    <i className="ri-error-warning-line text-red-600 text-xl mr-3"></i>
                    <p className="text-red-800">Une erreur est survenue. Veuillez réessayer.</p>
                  </div>
                </div>
              )}

              <form id="devis-sofipac" data-readdy-form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      name="nom"
                      value={formData.nom}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-600 focus:border-transparent text-sm"
                      placeholder="Votre nom"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Entreprise *
                    </label>
                    <input
                      type="text"
                      name="entreprise"
                      value={formData.entreprise}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-600 focus:border-transparent text-sm"
                      placeholder="Nom de votre entreprise"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Téléphone *
                    </label>
                    <input
                      type="tel"
                      name="telephone"
                      value={formData.telephone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-600 focus:border-transparent text-sm"
                      placeholder="+237 XXX XXX XXX"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-600 focus:border-transparent text-sm"
                      placeholder="votre.email@exemple.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Type de projet
                  </label>
                  <select
                    name="projet"
                    value={formData.projet}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-600 focus:border-transparent text-sm"
                  >
                    <option value="">Sélectionnez un type de projet</option>
                    <option value="automatisme">Automatisme industriel</option>
                    <option value="electricite">Installation électrique</option>
                    <option value="instrumentation">Instrumentation et mesure</option>
                    <option value="hydraulique">Hydraulique et pneumatique</option>
                    <option value="froid">Froid et climatisation</option>
                    <option value="energie-solaire">Énergie solaire</option>
                    <option value="videosurveillance">Vidéosurveillance</option>
                    <option value="autre">Autre</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Description du projet
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    maxLength={500}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-600 focus:border-transparent text-sm resize-none"
                    placeholder="Décrivez votre projet, vos besoins spécifiques, délais..."
                  />
                  <div className="text-xs text-gray-500 mt-1">
                    {formData.message.length}/500 caractères
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-amber-900 text-white font-bold py-4 px-6 rounded-xl hover:bg-amber-800 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="flex items-center justify-center">
                      <i className="ri-loader-4-line animate-spin mr-2"></i>
                      Envoi en cours...
                    </span>
                  ) : (
                    'Envoyer ma demande'
                  )}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Products Banner */}
        <div className="overflow-hidden">
          <div className="flex space-x-8 animate-pulse">
            {productImages.map((image, index) => (
              <div key={index} className="flex-shrink-0">
                <img
                  src={image}
                  alt={`Produit industriel SOFIPAC ${index + 1}`}
                  className="w-48 h-48 object-cover rounded-2xl shadow-lg"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
