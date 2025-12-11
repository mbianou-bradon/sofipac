
import { useState } from 'react';

export default function QuoteFormSection() {
  const [formData, setFormData] = useState({
    company: '',
    contact: '',
    email: '',
    phone: '',
    project: '',
    parameters: [] as string[],
    environment: '',
    precision: '',
    installation: '',
    protocols: [] as string[],
    certifications: [] as string[],
    services: [] as string[],
    constraints: '',
    timeline: '',
    budget: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const parameterOptions = [
    'Pression', 'Température', 'Débit', 'Niveau', 'pH/ORP', 'Conductivité',
    'Turbidité', 'Oxygène dissous', 'Gaz (O2, CO2, NOx)', 'Humidité',
    'Vibrations', 'Position/Déplacement', 'Force/Couple', 'Composition chimique'
  ];

  const protocolOptions = [
    'Modbus RTU/TCP', 'HART', 'Profibus DP', 'Profinet', 'Ethernet/IP',
    'Foundation Fieldbus', 'DeviceNet', 'AS-Interface', '4-20mA', 'IO-Link'
  ];

  const certificationOptions = [
    'ATEX Zone 1/2', 'IECEx', 'SIL 2/3', 'FM/CSA', 'COFRAC',
    '3A Sanitary', 'EHEDG', 'FDA/GMP', 'CE Marking', 'NACE MR0175'
  ];

  const serviceOptions = [
    'Étude technique', 'Installation commissioning', 'Étalonnage COFRAC',
    'Formation opérateurs', 'Maintenance préventive', 'Support 24/7',
    'Mise à jour logicielle', 'Extension de garantie', 'Pièces de rechange'
  ];

  const handleInputChange = (field: string, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleArrayChange = (field: string, option: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: checked 
        ? [...(prev[field as keyof typeof prev] as string[]), option]
        : (prev[field as keyof typeof prev] as string[]).filter(item => item !== option)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formDataToSend = new FormData();
      
      // Données de contact
      formDataToSend.append('company', formData.company);
      formDataToSend.append('contact', formData.contact);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('phone', formData.phone);
      
      // Spécifications techniques
      formDataToSend.append('project', formData.project);
      formDataToSend.append('parameters', formData.parameters.join(', '));
      formDataToSend.append('environment', formData.environment);
      formDataToSend.append('precision', formData.precision);
      formDataToSend.append('installation', formData.installation);
      formDataToSend.append('protocols', formData.protocols.join(', '));
      formDataToSend.append('certifications', formData.certifications.join(', '));
      formDataToSend.append('services', formData.services.join(', '));
      formDataToSend.append('constraints', formData.constraints);
      formDataToSend.append('timeline', formData.timeline);
      formDataToSend.append('budget', formData.budget);
      formDataToSend.append('message', formData.message);

      const response = await fetch('https://readdy.ai/api/submit-form/b0cb9191-e4d1-40eb-b981-0b6e88549c2d', {
        method: 'POST',
        body: formDataToSend,
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({
          company: '', contact: '', email: '', phone: '', project: '',
          parameters: [], environment: '', precision: '', installation: '',
          protocols: [], certifications: [], services: [], constraints: '',
          timeline: '', budget: '', message: ''
        });
      } else {
        throw new Error('Erreur lors de l\'envoi');
      }
    } catch (error) {
      setSubmitStatus('error');
      console.error('Erreur:', error);
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setSubmitStatus('idle'), 5000);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">
            Demande de Devis Instrumentation
          </h2>
          <p className="text-xl text-gray-300">
            Décrivez vos besoins en instrumentation et recevez une proposition technique détaillée sous 48h
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-500 to-teal-500 px-8 py-6">
            <h3 className="text-2xl font-bold text-white flex items-center">
              <i className="ri-file-text-line mr-3"></i>
              Spécifications Techniques Détaillées
            </h3>
          </div>

          <form onSubmit={handleSubmit} className="p-8 space-y-8" data-readdy-form id="devis-instrumentation">
            {/* Informations Contact */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Société *
                </label>
                <input
                  type="text"
                  name="company"
                  required
                  value={formData.company}
                  onChange={(e) => handleInputChange('company', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                  placeholder="Nom de votre société"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Contact *
                </label>
                <input
                  type="text"
                  name="contact"
                  required
                  value={formData.contact}
                  onChange={(e) => handleInputChange('contact', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                  placeholder="Votre nom et prénom"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                  placeholder="votre.email@entreprise.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Téléphone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                  placeholder="+33 X XX XX XX XX"
                />
              </div>
            </div>

            {/* Description Projet */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Description du Projet *
              </label>
              <textarea
                name="project"
                required
                maxLength={500}
                value={formData.project}
                onChange={(e) => handleInputChange('project', e.target.value)}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                placeholder="Décrivez votre projet d'instrumentation, les objectifs et contraintes..."
              />
              <div className="text-xs text-gray-500 mt-1">
                {formData.project.length}/500 caractères
              </div>
            </div>

            {/* Paramètres à Mesurer */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Paramètres à Mesurer
              </label>
              <div className="grid md:grid-cols-3 gap-3">
                {parameterOptions.map((option) => (
                  <label key={option} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="parameters"
                      checked={formData.parameters.includes(option)}
                      onChange={(e) => handleArrayChange('parameters', option, e.target.checked)}
                      className="w-4 h-4 text-emerald-500 border-gray-300 rounded focus:ring-emerald-500"
                    />
                    <span className="text-sm text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Spécifications Techniques */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Environnement d'Installation
                </label>
                <select
                  name="environment"
                  value={formData.environment}
                  onChange={(e) => handleInputChange('environment', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                >
                  <option value="">Sélectionnez l'environnement</option>
                  <option value="standard">Standard (bureau, atelier)</option>
                  <option value="industriel">Industriel (IP54/65)</option>
                  <option value="severes">Conditions sévères (IP67/68)</option>
                  <option value="atex">Zone ATEX (1, 2, 21, 22)</option>
                  <option value="alimentaire">Agroalimentaire (3A/EHEDG)</option>
                  <option value="pharmaceutique">Pharmaceutique (FDA/GMP)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Précision Requise
                </label>
                <select
                  name="precision"
                  value={formData.precision}
                  onChange={(e) => handleInputChange('precision', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                >
                  <option value="">Sélectionnez la précision</option>
                  <option value="standard">Standard (±1%)</option>
                  <option value="elevee">Élevée (±0.5%)</option>
                  <option value="haute">Haute (±0.1%)</option>
                  <option value="tres-haute">Très haute (&lt;±0.1%)</option>
                  <option value="metrologique">Métrologique (références)</option>
                </select>
              </div>
            </div>

            {/* Type d'Installation */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Type d'Installation
              </label>
              <select
                name="installation"
                value={formData.installation}
                onChange={(e) => handleInputChange('installation', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
              >
                <option value="">Sélectionnez le type</option>
                <option value="neuve">Installation neuve</option>
                <option value="retrofit">Retrofit installation existante</option>
                <option value="remplacement">Remplacement instruments</option>
                <option value="extension">Extension système existant</option>
                <option value="migration">Migration technologique</option>
              </select>
            </div>

            {/* Protocoles de Communication */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Protocoles de Communication Requis
              </label>
              <div className="grid md:grid-cols-3 gap-3">
                {protocolOptions.map((option) => (
                  <label key={option} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="protocols"
                      checked={formData.protocols.includes(option)}
                      onChange={(e) => handleArrayChange('protocols', option, e.target.checked)}
                      className="w-4 h-4 text-emerald-500 border-gray-300 rounded focus:ring-emerald-500"
                    />
                    <span className="text-sm text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Certifications Requises */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Certifications Requises
              </label>
              <div className="grid md:grid-cols-3 gap-3">
                {certificationOptions.map((option) => (
                  <label key={option} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="certifications"
                      checked={formData.certifications.includes(option)}
                      onChange={(e) => handleArrayChange('certifications', option, e.target.checked)}
                      className="w-4 h-4 text-emerald-500 border-gray-300 rounded focus:ring-emerald-500"
                    />
                    <span className="text-sm text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Services Additionnels */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Services Additionnels Souhaités
              </label>
              <div className="grid md:grid-cols-3 gap-3">
                {serviceOptions.map((option) => (
                  <label key={option} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="services"
                      checked={formData.services.includes(option)}
                      onChange={(e) => handleArrayChange('services', option, e.target.checked)}
                      className="w-4 h-4 text-emerald-500 border-gray-300 rounded focus:ring-emerald-500"
                    />
                    <span className="text-sm text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Contraintes et Délais */}
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Délais Souhaités
                </label>
                <select
                  name="timeline"
                  value={formData.timeline}
                  onChange={(e) => handleInputChange('timeline', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                >
                  <option value="">Sélectionnez les délais</option>
                  <option value="urgent">&lt; 4 semaines (urgent)</option>
                  <option value="court">1-3 mois (court terme)</option>
                  <option value="moyen">3-6 mois (moyen terme)</option>
                  <option value="long">&gt; 6 mois (long terme)</option>
                  <option value="flexible">Flexible</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Budget Prévisionnel
                </label>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={(e) => handleInputChange('budget', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                >
                  <option value="">Sélectionnez la fourchette</option>
                  <option value="5k">&lt; 5K€</option>
                  <option value="5-20k">5K€ - 20K€</option>
                  <option value="20-50k">20K€ - 50K€</option>
                  <option value="50-100k">50K€ - 100K€</option>
                  <option value="100k">&gt; 100K€</option>
                  <option value="non-defini">Non défini</option>
                </select>
              </div>
            </div>

            {/* Contraintes Spéciales */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Contraintes Particulières
              </label>
              <textarea
                name="constraints"
                maxLength={500}
                value={formData.constraints}
                onChange={(e) => handleInputChange('constraints', e.target.value)}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                placeholder="Contraintes d'installation, réglementaires, techniques spécifiques..."
              />
              <div className="text-xs text-gray-500 mt-1">
                {formData.constraints.length}/500 caractères
              </div>
            </div>

            {/* Message Libre */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Informations Complémentaires
              </label>
              <textarea
                name="message"
                maxLength={500}
                value={formData.message}
                onChange={(e) => handleInputChange('message', e.target.value)}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 text-sm"
                placeholder="Ajoutez toute information utile pour votre projet d'instrumentation..."
              />
              <div className="text-xs text-gray-500 mt-1">
                {formData.message.length}/500 caractères
              </div>
            </div>

            {/* Status Messages */}
            {submitStatus === 'success' && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center">
                  <i className="ri-check-line text-green-600 text-xl mr-3"></i>
                  <div>
                    <p className="text-green-800 font-medium">Demande envoyée avec succès !</p>
                    <p className="text-green-600 text-sm mt-1">
                      Nos experts instrumentation vous recontacteront sous 24h avec une proposition technique détaillée.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {submitStatus === 'error' && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center">
                  <i className="ri-error-warning-line text-red-600 text-xl mr-3"></i>
                  <div>
                    <p className="text-red-800 font-medium">Erreur lors de l'envoi</p>
                    <p className="text-red-600 text-sm mt-1">
                      Veuillez réessayer ou nous contacter directement par téléphone.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <div className="text-center pt-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-12 py-4 rounded-lg font-bold text-lg transition-all duration-200 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none whitespace-nowrap"
              >
                {isSubmitting ? (
                  <>
                    <i className="ri-loader-4-line mr-2 animate-spin"></i>
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <i className="ri-send-plane-line mr-2"></i>
                    Envoyer la Demande de Devis
                  </>
                )}
              </button>
              
              <p className="text-sm text-gray-500 mt-4">
                <i className="ri-shield-check-line mr-1"></i>
                Vos données sont protégées et ne seront utilisées que pour traiter votre demande.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
