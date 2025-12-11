
import React from 'react';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Jean-Baptiste Kouam',
      position: 'Directeur Technique',
      company: 'OLAM International',
      avatar: 'https://readdy.ai/api/search-image?query=Professional%20African%20technical%20director%20in%20industrial%20setting%2C%20confident%20manager%20in%20food%20processing%20facility%2C%20experienced%20engineering%20executive%20portrait%20with%20modern%20industrial%20background&width=150&height=150&seq=testimonial-kouam&orientation=squarish',
      quote: 'SOFIPAC a transformé notre ligne de production avec une automatisation Siemens remarquable. L\'efficacité a augmenté de 40% et la maintenance est simplifiée. Une équipe vraiment professionnelle !',
      rating: 5,
      project: 'Automatisation OLAM - Siemens S7-1500'
    },
    {
      name: 'Marie-Claire Essono',
      position: 'Responsable Maintenance',
      company: 'Guinness Cameroun',
      avatar: 'https://readdy.ai/api/search-image?query=Professional%20African%20woman%20engineer%20in%20brewery%20environment%2C%20maintenance%20manager%20in%20beverage%20production%20facility%2C%20confident%20female%20executive%20portrait%20with%20industrial%20brewing%20background&width=150&height=150&seq=testimonial-essono&orientation=squarish',
      quote: 'Le système de contrôle des cuves installé par SOFIPAC nous permet une qualité de brassage constante. L\'instrumentation est précise et fiable. Excellente réalisation technique !',
      rating: 5,
      project: 'Pilotage cuves - Instrumentation avancée'
    },
    {
      name: 'Paul Nguema',
      position: 'Chef de Projet',
      company: 'CIMAF',
      avatar: 'https://readdy.ai/api/search-image?query=Professional%20African%20project%20manager%20in%20cement%20manufacturing%20plant%2C%20industrial%20engineer%20in%20construction%20materials%20facility%2C%20confident%20executive%20portrait%20with%20cement%20factory%20background&width=150&height=150&seq=testimonial-nguema&orientation=squarish',
      quote: 'L\'automatisation de nos convoyeurs par SOFIPAC a dépassé nos attentes. Le débit a augmenté de 50% et la sécurité est renforcée. Un partenaire de confiance pour l\'industrie.',
      rating: 5,
      project: 'Automatisation convoyeurs - Allen-Bradley'
    },
    {
      name: 'Sylvie Mbarga',
      position: 'Directrice Production',
      company: 'Fermencam',
      avatar: 'https://readdy.ai/api/search-image?query=Professional%20African%20woman%20production%20director%20in%20food%20processing%20facility%2C%20manufacturing%20manager%20in%20fermentation%20plant%2C%20confident%20female%20executive%20portrait%20with%20food%20industry%20background&width=150&height=150&seq=testimonial-mbarga&orientation=squarish',
      quote: 'La modernisation hydraulique réalisée par SOFIPAC nous fait économiser 40% d\'énergie. L\'équipe technique est compétente et les délais ont été respectés. Très satisfaite du résultat !',
      rating: 5,
      project: 'Modernisation hydraulique - Grundfos'
    },
    {
      name: 'Emmanuel Fouda',
      position: 'Ingénieur Process',
      company: 'Boissons du Cameroun',
      avatar: 'https://readdy.ai/api/search-image?query=Professional%20African%20process%20engineer%20in%20beverage%20manufacturing%20facility%2C%20technical%20specialist%20in%20bottling%20plant%2C%20experienced%20industrial%20engineer%20portrait%20with%20production%20line%20background&width=150&height=150&seq=testimonial-fouda&orientation=squarish',
      quote: 'SOFIPAC a optimisé notre réseau pneumatique avec des résultats impressionnants. Consommation d\'air réduite de 35% et maintenance facilitée. Une expertise technique remarquable.',
      rating: 5,
      project: 'Optimisation pneumatique - Atlas Copco'
    },
    {
      name: 'Berthe Owona',
      position: 'Responsable Qualité',
      company: 'Chococam',
      avatar: 'https://readdy.ai/api/search-image?query=Professional%20African%20woman%20quality%20manager%20in%20chocolate%20manufacturing%20facility%2C%20food%20safety%20specialist%20in%20confectionery%20plant%2C%20confident%20female%20executive%20portrait%20with%20food%20production%20background&width=150&height=150&seq=testimonial-owona&orientation=squarish',
      quote: 'Le système de contrôle qualité installé garantit une traçabilité parfaite de nos produits chocolatés. L\'instrumentation SOFIPAC respecte toutes les normes HACCP. Excellent travail !',
      rating: 5,
      project: 'Contrôle qualité - Analyseurs NIR'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-gray-900 mb-6">
            Témoignages <span className="text-orange-500">Clients</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            La satisfaction de nos clients industriels confirme la qualité de nos réalisations techniques. 
            Découvrez leurs retours d'expérience sur nos projets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 group">
              <div className="flex items-center gap-4 mb-6">
                <div 
                  className="w-16 h-16 rounded-full bg-cover bg-center border-4 border-orange-100"
                  style={{ backgroundImage: `url('${testimonial.avatar}')` }}
                ></div>
                <div className="flex-1">
                  <h4 className="font-black text-gray-900">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.position}</p>
                  <p className="text-orange-500 font-medium text-sm">{testimonial.company}</p>
                </div>
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <i key={i} className="ri-star-fill text-yellow-400 text-sm"></i>
                  ))}
                </div>
              </div>

              <blockquote className="text-gray-700 leading-relaxed mb-6 italic">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              <div className="border-t pt-4">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <i className="ri-settings-line text-orange-500"></i>
                  <span className="font-medium">{testimonial.project}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Statistiques de satisfaction */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 text-white">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-black mb-4">Excellence Technique Reconnue</h3>
            <p className="text-orange-100 text-lg">
              Des résultats concrets qui témoignent de notre savoir-faire industriel
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-black mb-2">520+</div>
              <div className="text-orange-100">Projets réalisés</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black mb-2">98%</div>
              <div className="text-orange-100">Clients satisfaits</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black mb-2">15 ans</div>
              <div className="text-orange-100">D'expérience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-black mb-2">24/7</div>
              <div className="text-orange-100">Support technique</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
