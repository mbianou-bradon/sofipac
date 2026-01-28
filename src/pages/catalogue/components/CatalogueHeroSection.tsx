import React from 'react';
import { Link } from 'react-router-dom';

export const CatalogueHeroSection: React.FC = () => {

  const downloadCatalogue = () => {
    const link = document.createElement('a');
    link.href = '/catalogue-2025.pdf';
    link.download = 'SOFIPAC-Catalogue-2025.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-amber-50 to-orange-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 bg-amber-900 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-orange-600 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Content */}
          <div>
            <div className="text-sm font-bold uppercase tracking-widest text-amber-600 mb-4">
              CATALOGUE PRODUITS
            </div>

            <h1 className="text-5xl font-black text-gray-900 leading-tight mb-6">
              Plus de 100 000 Références Industrielles
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed mb-8">
              Découvrez notre catalogue complet de produits industriels : automatisme, 
              électricité, instrumentation, hydraulique, pneumatique et robinetterie. 
              Des solutions techniques de qualité pour tous vos projets.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/produits"
                className="inline-flex items-center bg-amber-900 text-white font-bold px-8 py-4 rounded-full hover:bg-amber-800 transition-colors duration-300 whitespace-nowrap"
              >
                <i className="ri-grid-line mr-2 text-lg"></i>
                Voir tous nos produits
              </Link>

              <button
                onClick={downloadCatalogue}
                className="inline-flex items-center border-2 border-amber-900 text-amber-900 font-bold px-8 py-4 rounded-full hover:bg-amber-900 hover:text-white transition-all duration-300 whitespace-nowrap"
              >
                <i className="ri-download-line mr-2 text-lg"></i>
                Télécharger le catalogue
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-amber-200">
              <div className="text-center">
                <div className="text-2xl font-black text-amber-900">100K+</div>
                <div className="text-sm text-gray-600 font-medium">Références</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-black text-amber-900">500+</div>
                <div className="text-sm text-gray-600 font-medium">Marques</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-black text-amber-900">6</div>
                <div className="text-sm text-gray-600 font-medium">Expertises</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden bg-white shadow-2xl">
              <img
                src="https://readdy.ai/api/search-image?query=industrial%20catalog%20warehouse%20shelves%20with%20electronic%20components%20automation%20parts%20electrical%20equipment%20hydraulic%20pneumatic%20products%20organized%20professional%20lighting%20modern%20facility&width=600&height=600&seq=catalogue-hero&orientation=squarish"
                alt="Catalogue produits industriels SOFIPAC"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Floating elements */}
            <div className="absolute -top-6 -right-6 bg-white rounded-2xl p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                  <i className="ri-verified-badge-line text-xl text-amber-900"></i>
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-900">Qualité</div>
                  <div className="text-xs text-gray-500">Certifiée ISO</div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <i className="ri-truck-line text-xl text-green-700"></i>
                </div>
                <div>
                  <div className="text-sm font-bold text-gray-900">Livraison</div>
                  <div className="text-xs text-gray-500">24h-48h</div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
