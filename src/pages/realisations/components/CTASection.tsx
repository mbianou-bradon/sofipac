
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const CTASection = () => {
  const [formData, setFormData] = useState({
    nom: '',
    entreprise: '',
    email: '',
    telephone: '',
    projet_type: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const data = new URLSearchParams();
    Object.entries(formData).forEach(([key, value]) => {
      data.append(key, value);
    });

    try {
      await fetch('https://readdy.ai/api/form/d4tcm9capcs36ntc0d30', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: data.toString()
      });
      
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          nom: '',
          entreprise: '',
          email: '',
          telephone: '',
          projet_type: '',
          message: ''
        });
      }, 3000);
    } catch (error) {
      console.error('Erreur envoi formulaire:', error);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 relative overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{
          backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20industrial%20control%20room%20with%20engineering%20team%20working%20on%20technical%20projects%2C%20professional%20industrial%20facility%20with%20advanced%20automation%20systems%2C%20collaborative%20engineering%20environment%20with%20multiple%20monitors&width=1920&height=600&seq=cta-engineering-team&orientation=landscape')`
        }}
      ></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 text-white">
          <h2 className="text-5xl font-black mb-6">
            Lancez votre <span className="text-orange-400">Projet Industriel</span>
          </h2>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-3xl mx-auto">
            Confiez-nous votre projet d'automatisme, électricité, hydraulique, pneumatique ou instrumentation. 
            Nos experts vous accompagnent de l'étude à la mise en service.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Formulaire de contact */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <h3 className="text-2xl font-black text-white mb-6">
              <i className="ri-file-text-line mr-3 text-orange-400"></i>
              Demande de Devis Personnalisé
            </h3>

            {isSubmitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-check-line text-2xl text-white"></i>
                </div>
                <h4 className="text-xl font-bold text-white mb-2">Demande envoyée !</h4>
                <p className="text-gray-300">Nous vous contacterons sous 24h pour étudier votre projet.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} data-readdy-form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="nom" className="block text-white font-medium mb-2">Nom complet *</label>
                    <input
                      type="text"
                      id="nom"
                      name="nom"
                      value={formData.nom}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="Votre nom"
                    />
                  </div>
                  <div>
                    <label htmlFor="entreprise" className="block text-white font-medium mb-2">Entreprise *</label>
                    <input
                      type="text"
                      id="entreprise"
                      name="entreprise"
                      value={formData.entreprise}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="Nom de l'entreprise"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-white font-medium mb-2">Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="votre@email.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="telephone" className="block text-white font-medium mb-2">Téléphone</label>
                    <input
                      type="tel"
                      id="telephone"
                      name="telephone"
                      value={formData.telephone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
                      placeholder="+237 6XX XX XX XX"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="projet_type" className="block text-white font-medium mb-2">Type de projet *</label>
                  <select
                    id="projet_type"
                    name="projet_type"
                    value={formData.projet_type}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-orange-500"
                  >
                    <option value="">Sélectionner le type de projet</option>
                    <option value="automatisme">Automatisme Industriel</option>
                    <option value="electricite">Électricité Industrielle</option>
                    <option value="hydraulique">Hydraulique</option>
                    <option value="pneumatique">Pneumatique</option>
                    <option value="instrumentation">Instrumentation</option>
                    <option value="multi-disciplinaire">Projet Multi-disciplinaire</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-white font-medium mb-2">Description du projet *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    maxLength={500}
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 resize-none"
                    placeholder="Décrivez votre projet, vos besoins techniques et vos contraintes..."
                  ></textarea>
                  <div className="text-right text-gray-400 text-sm mt-1">
                    {formData.message.length}/500 caractères
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg font-bold text-lg transition-all duration-300 hover:scale-105 whitespace-nowrap"
                >
                  <i className="ri-send-plane-line mr-2"></i>
                  Envoyer la Demande
                </button>
              </form>
            )}
          </div>

          {/* Informations et garanties */}
          <div className="space-y-8">
            <div className="text-white">
              <h3 className="text-2xl font-black mb-6">
                <i className="ri-shield-check-line mr-3 text-orange-400"></i>
                Pourquoi Choisir SOFIPAC ?
              </h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-time-line text-xl text-white"></i>
                  </div>
                  <div>
                    <h4 className="font-black text-lg mb-2">Réactivité Garantie</h4>
                    <p className="text-gray-300">Étude technique sous 48h, devis détaillé sous 5 jours ouvrés</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-award-line text-xl text-white"></i>
                  </div>
                  <div>
                    <h4 className="font-black text-lg mb-2">Excellence Technique</h4>
                    <p className="text-gray-300">15 ans d'expertise, certifications internationales, équipe qualifiée</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-tools-line text-xl text-white"></i>
                  </div>
                  <div>
                    <h4 className="font-black text-lg mb-2">Support Complet</h4>
                    <p className="text-gray-300">Formation, maintenance, support technique 24/7 inclus</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-shield-check-line text-xl text-white"></i>
                  </div>
                  <div>
                    <h4 className="font-black text-lg mb-2">Garantie 2 Ans</h4>
                    <p className="text-gray-300">Garantie complète sur tous nos équipements et installations</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
              <h4 className="font-black text-white text-lg mb-4">Coordonnées Directes</h4>
              <div className="space-y-3 text-gray-300">
                <div className="flex items-center gap-3">
                  <i className="ri-phone-line text-orange-400"></i>
                  <span>+237 6XX XX XX XX</span>
                </div>
                <div className="flex items-center gap-3">
                  <i className="ri-mail-line text-orange-400"></i>
                  <span>contact@sofipac.cm</span>
                </div>
                <div className="flex items-center gap-3">
                  <i className="ri-map-pin-line text-orange-400"></i>
                  <span>Douala, Cameroun</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/catalogue" 
                className="flex-1 bg-transparent border-2 border-orange-500 text-orange-400 hover:bg-orange-500 hover:text-white px-6 py-3 rounded-lg font-bold transition-all duration-300 text-center whitespace-nowrap"
              >
                <i className="ri-download-line mr-2"></i>
                Catalogue Produits
              </Link>
              <Link 
                to="/about" 
                className="flex-1 bg-transparent border-2 border-white text-white hover:bg-white hover:text-gray-900 px-6 py-3 rounded-lg font-bold transition-all duration-300 text-center whitespace-nowrap"
              >
                <i className="ri-building-line mr-2"></i>
                Notre Entreprise
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
