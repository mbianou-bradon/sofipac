import React from 'react';

export const ProduitsHeroSection: React.FC = () => {
  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-900 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-indigo-600 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <div className="text-sm font-bold uppercase tracking-widest text-blue-600 mb-4">
              NOS PRODUITS
            </div>
            <h1 className="text-5xl font-black text-gray-900 leading-tight mb-6">
              Plus de 100 000 Produits Industriels
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Explorez notre vaste gamme de produits industriels comprenant l'automatisme, 
              l'électricité, l'instrumentation, l'hydraulique, la pneumatique et bien plus encore. 
              Des marques de qualité comme IFM Electronic et Sopra Pneumatic.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="inline-flex items-center bg-blue-900 text-white font-bold px-8 py-4 rounded-full hover:bg-blue-800 transition-colors duration-300 whitespace-nowrap">
                <i className="ri-search-line mr-2 text-lg"></i>
                Rechercher un produit
              </button>
              <button className="inline-flex items-center border-2 border-blue-900 text-blue-900 font-bold px-8 py-4 rounded-full hover:bg-blue-900 hover:text-white transition-all duration-300 whitespace-nowrap">
                <i className="ri-download-line mr-2 text-lg"></i>
                Catalogue complet
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-blue-200">
              <div className="text-center">
                <div className="text-2xl font-black text-blue-900">100K+</div>
                <div className="text-sm text-gray-600 font-medium">Références</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-black text-blue-900">500+</div>
                <div className="text-sm text-gray-600 font-medium">Marques</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-black text-blue-900">6</div>
                <div className="text-sm text-gray-600 font-medium">Domaines</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden bg-white shadow-2xl">
              <img
                src="https://readdy.ai/api/search-image?query=extensive%20industrial%20products%20warehouse%20with%20thousands%20of%20technical%20components%20automation%20electrical%20hydraulic%20pneumatic%20products%20IFM%20Electronic%20Sopra%20Pneumatic%20branded%20equipment%20organized%20shelving%20modern%20facility&width=600&height=600&seq=produits-hero&orientation=squarish"
                alt="Gamme complète de produits industriels SOFIPAC"
                className="w-full h-full object-cover object-center"
              />
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-6 -right-6 bg-white rounded-2xl p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <i className="ri-shield-check-line text-xl text-green-700"></i>
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-900">Garantie</div>
                  <div className="text-xs text-gray-500">Fabricant</div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                  <i className="ri-time-line text-xl text-orange-700"></i>
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-900">Stock</div>
                  <div className="text-xs text-gray-500">Disponible</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};