import React, { Suspense } from 'react';
import { Navigation } from '../../components/feature/Navigation';
import { Footer } from '../../components/feature/Footer';
import { Link } from 'react-router-dom';

export default function VentePiecesPage() {
  const categories = [
    {
      name: 'Automatisme',
      icon: 'ri-settings-3-line',
      description: 'Automates, variateurs, IHM, capteurs industriels',
      products: ['Automates programmables', 'Variateurs de vitesse', 'Interfaces HMI', 'Capteurs et détecteurs', 'Modules E/S', 'Encodeurs rotatifs']
    },
    {
      name: 'Électricité',
      icon: 'ri-flashlight-line',
      description: 'Disjoncteurs, contacteurs, armoires électriques',
      products: ['Disjoncteurs industriels', 'Contacteurs de puissance', 'Relais de protection', 'Transformateurs', 'Parafoudres', 'Coffrets électriques']
    },
    {
      name: 'Instrumentation',
      icon: 'ri-dashboard-line',
      description: 'Capteurs de pression, débitmètres, analyseurs',
      products: ['Transmetteurs de pression', 'Débitmètres', 'Analyseurs pH/ORP', 'Thermocouples', 'Régulateurs PID', 'Enregistreurs']
    },
    {
      name: 'Hydraulique',
      icon: 'ri-drop-line',
      description: 'Pompes, vérins, distributeurs hydrauliques',
      products: ['Pompes hydrauliques', 'Vérins hydrauliques', 'Distributeurs', 'Filtres hydrauliques', 'Accumulateurs', 'Flexibles haute pression']
    },
    {
      name: 'Pneumatique',
      icon: 'ri-gas-station-line',
      description: 'Vérins, électrovannes, FRL pneumatiques',
      products: ['Vérins pneumatiques', 'Électrovannes', 'Groupes FRL', 'Raccords rapides', 'Compresseurs', 'Sécheurs d\'air']
    },
    {
      name: 'Robinetterie',
      icon: 'ri-water-flash-line',
      description: 'Vannes, régulateurs, soupapes industrielles',
      products: ['Vannes à boisseau', 'Vannes papillon', 'Régulateurs de pression', 'Soupapes de sécurité', 'Clapets anti-retour', 'Actionneurs']
    }
  ];

  const brands = [
    { name: 'Schneider Electric', logo: 'https://readdy.ai/api/search-image?query=schneider%20electric%20logo%20brand%20industrial%20automation%20white%20background&width=200&height=100&seq=brand-schneider&orientation=landscape' },
    { name: 'Siemens', logo: 'https://readdy.ai/api/search-image?query=siemens%20logo%20brand%20industrial%20automation%20white%20background&width=200&height=100&seq=brand-siemens&orientation=landscape' },
    { name: 'ABB', logo: 'https://readdy.ai/api/search-image?query=abb%20logo%20brand%20industrial%20automation%20white%20background&width=200&height=100&seq=brand-abb&orientation=landscape' },
    { name: 'Festo', logo: 'https://readdy.ai/api/search-image?query=festo%20logo%20brand%20pneumatic%20automation%20white%20background&width=200&height=100&seq=brand-festo&orientation=landscape' },
    { name: 'SMC', logo: 'https://readdy.ai/api/search-image?query=smc%20logo%20brand%20pneumatic%20automation%20white%20background&width=200&height=100&seq=brand-smc&orientation=landscape' },
    { name: 'Parker', logo: 'https://readdy.ai/api/search-image?query=parker%20hannifin%20logo%20brand%20hydraulic%20automation%20white%20background&width=200&height=100&seq=brand-parker&orientation=landscape' },
    { name: 'Endress+Hauser', logo: 'https://readdy.ai/api/search-image?query=endress%20hauser%20logo%20brand%20instrumentation%20measurement%20white%20background&width=200&height=100&seq=brand-endress&orientation=landscape' },
    { name: 'WIKA', logo: 'https://readdy.ai/api/search-image?query=wika%20logo%20brand%20pressure%20measurement%20instrumentation%20white%20background&width=200&height=100&seq=brand-wika&orientation=landscape' }
  ];

  return (
    <>
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="text-lg">Chargement...</div></div>}>
        <Navigation />
      </Suspense>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900 via-orange-800 to-amber-950"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url("https://readdy.ai/api/search-image?query=industrial%20spare%20parts%20warehouse%20shelves%20organized%20inventory%20mechanical%20components%20electrical%20parts%20automation%20equipment%20professional%20industrial%20storage%20facility&width=1920&height=1080&seq=vente-pieces-hero&orientation=landscape")',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-8">
          <div className="text-center text-white">
            <div className="inline-block bg-white/20 backdrop-blur-sm px-6 py-2 rounded-full mb-6">
              <span className="text-sm font-bold">🛒 Vente de Pièces de Rechange</span>
            </div>
            <h1 className="text-6xl font-black mb-6 leading-tight">
              Plus de 120 000 Références<br />en Stock
            </h1>
            <p className="text-xl mb-8 max-w-3xl mx-auto leading-relaxed">
              Pièces détachées industrielles de qualité pour tous vos équipements. 
              Livraison rapide partout au Cameroun et en Afrique Centrale.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contact">
                <button className="bg-white text-amber-900 font-bold px-8 py-4 rounded-full hover:bg-gray-100 transition-all duration-300 shadow-lg whitespace-nowrap">
                  <i className="ri-shopping-cart-line mr-2"></i>
                  Commander maintenant
                </button>
              </Link>
              <Link to="/catalogue">
                <button className="bg-transparent border-2 border-white text-white font-bold px-8 py-4 rounded-full hover:bg-white/10 transition-all duration-300 whitespace-nowrap">
                  <i className="ri-book-line mr-2"></i>
                  Voir le catalogue
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Official Representatives Section */}
      <section className="py-16 bg-gradient-to-r from-green-50 to-emerald-50 border-y-4 border-green-500">
        <div className="max-w-7xl mx-auto px-8">
          <div className="bg-white rounded-3xl p-12 shadow-2xl">
            <div className="text-center mb-12">
              <div className="inline-block bg-green-100 px-6 py-2 rounded-full mb-4">
                <span className="text-green-800 font-bold text-sm">🏆 REPRÉSENTANTS OFFICIELS</span>
              </div>
              <h2 className="text-5xl font-black text-gray-900 mb-4">
                Partenaires Exclusifs
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                SOFIPAC est fier d'être le <strong>représentant officiel</strong> des marques de renommée mondiale
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              {/* EFL */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border-2 border-blue-200 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-center mb-6">
                  <div className="w-32 h-32 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                    <img 
                      src="https://readdy.ai/api/search-image?query=EFL%20brand%20logo%20industrial%20equipment%20manufacturer%20professional%20company%20logo%20white%20background&width=300&height=300&seq=efl-logo&orientation=squarish"
                      alt="EFL Logo"
                      className="w-24 h-24 object-contain"
                    />
                  </div>
                </div>
                <h3 className="text-3xl font-black text-gray-900 text-center mb-4">EFL</h3>
                <p className="text-gray-700 text-center mb-6 leading-relaxed">
                  Leader mondial en équipements industriels de haute qualité. 
                  Solutions innovantes pour l'automatisation et le contrôle industriel.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center text-gray-700">
                    <i className="ri-check-line text-green-600 text-xl mr-3"></i>
                    <span>Garantie fabricant officielle</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <i className="ri-check-line text-green-600 text-xl mr-3"></i>
                    <span>Support technique direct</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <i className="ri-check-line text-green-600 text-xl mr-3"></i>
                    <span>Pièces d'origine certifiées</span>
                  </div>
                </div>
              </div>

              {/* SOPRA */}
              <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-8 border-2 border-orange-200 hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-center mb-6">
                  <div className="w-32 h-32 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                    <img 
                      src="https://readdy.ai/api/search-image?query=SOPRA%20brand%20logo%20industrial%20equipment%20manufacturer%20professional%20company%20logo%20white%20background&width=300&height=300&seq=sopra-logo&orientation=squarish"
                      alt="SOPRA Logo"
                      className="w-24 h-24 object-contain"
                    />
                  </div>
                </div>
                <h3 className="text-3xl font-black text-gray-900 text-center mb-4">SOPRA</h3>
                <p className="text-gray-700 text-center mb-6 leading-relaxed">
                  Spécialiste reconnu en composants hydrauliques et pneumatiques. 
                  Excellence et fiabilité pour vos systèmes industriels.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center text-gray-700">
                    <i className="ri-check-line text-green-600 text-xl mr-3"></i>
                    <span>Distributeur agréé exclusif</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <i className="ri-check-line text-green-600 text-xl mr-3"></i>
                    <span>Formation technique incluse</span>
                  </div>
                  <div className="flex items-center text-gray-700">
                    <i className="ri-check-line text-green-600 text-xl mr-3"></i>
                    <span>Stock permanent disponible</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 text-center">
              <Link to="/contact">
                <button className="bg-green-600 text-white font-bold px-10 py-4 rounded-full hover:bg-green-700 transition-all duration-300 shadow-lg whitespace-nowrap">
                  <i className="ri-phone-line mr-2"></i>
                  Contactez-nous pour plus d'informations
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-6">
              Nos Catégories de Pièces
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Large gamme de pièces détachées pour tous types d'équipements industriels
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <div 
                key={index}
                className="bg-white rounded-3xl p-8 hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="w-16 h-16 bg-amber-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-900 transition-colors duration-300">
                  <i className={`${category.icon} text-3xl text-amber-900 group-hover:text-white transition-colors duration-300`}></i>
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-3">
                  {category.name}
                </h3>
                <p className="text-gray-600 mb-6">
                  {category.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {category.products.map((product, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 bg-amber-900 rounded-full mr-2 flex-shrink-0"></div>
                      {product}
                    </li>
                  ))}
                </ul>
                <Link to="/contact">
                  <button className="w-full bg-amber-900 text-white font-semibold px-6 py-3 rounded-full hover:bg-amber-800 transition-colors duration-300 whitespace-nowrap">
                    <i className="ri-shopping-cart-line mr-2"></i>
                    Commander
                  </button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Brands Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-6">
              Marques Distribuées
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nous travaillons avec les plus grandes marques mondiales pour vous garantir qualité et fiabilité
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {brands.map((brand, index) => (
              <div 
                key={index}
                className="bg-gray-50 rounded-2xl p-6 flex items-center justify-center hover:shadow-lg transition-all duration-300 aspect-video"
              >
                <img 
                  src={brand.logo}
                  alt={`${brand.name} Logo`}
                  className="w-full h-full object-contain opacity-70 hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-6">
              Pourquoi Commander chez SOFIPAC ?
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-3xl p-8 text-center hover:shadow-xl transition-all duration-300">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-check-double-line text-4xl text-green-600"></i>
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-3">
                Pièces d'Origine
              </h3>
              <p className="text-gray-600">
                Garantie fabricant sur toutes nos pièces détachées
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 text-center hover:shadow-xl transition-all duration-300">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-truck-line text-4xl text-blue-600"></i>
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-3">
                Livraison Rapide
              </h3>
              <p className="text-gray-600">
                Expédition sous 24-48h partout au Cameroun
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 text-center hover:shadow-xl transition-all duration-300">
              <div className="w-20 h-20 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-customer-service-2-line text-4xl text-purple-600"></i>
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-3">
                Support Technique
              </h3>
              <p className="text-gray-600">
                Assistance gratuite pour le choix de vos pièces
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 text-center hover:shadow-xl transition-all duration-300">
              <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-price-tag-3-line text-4xl text-orange-600"></i>
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-3">
                Prix Compétitifs
              </h3>
              <p className="text-gray-600">
                Meilleurs tarifs du marché avec devis gratuit
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-amber-900 to-orange-800">
        <div className="max-w-5xl mx-auto px-8 text-center">
          <h2 className="text-5xl font-black text-white mb-6">
            Besoin d'une Pièce Spécifique ?
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Notre équipe d'experts est à votre disposition pour vous aider à trouver 
            la pièce exacte dont vous avez besoin. Contactez-nous dès maintenant !
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/contact">
              <button className="bg-white text-amber-900 font-bold px-10 py-4 rounded-full hover:bg-gray-100 transition-all duration-300 shadow-lg whitespace-nowrap">
                <i className="ri-phone-line mr-2"></i>
                +237 684 09 22 77
              </button>
            </Link>
            <a href="mailto:info@sofipacsarl.com">
              <button className="bg-transparent border-2 border-white text-white font-bold px-10 py-4 rounded-full hover:bg-white/10 transition-all duration-300 whitespace-nowrap">
                <i className="ri-mail-line mr-2"></i>
                info@sofipacsarl.com
              </button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
