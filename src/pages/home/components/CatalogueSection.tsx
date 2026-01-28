
import React from 'react';
import { Button } from '../../../components/base/Button';

export const CatalogueSection: React.FC = () => {
  const downloadCatalogue = () => {
    const link = document.createElement('a');
    link.href = '/catalogue-2025.pdf';
    link.download = 'SOFIPAC-Catalogue-2025.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="catalogue" className="py-24 bg-gradient-to-b from-amber-900 to-amber-950">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid lg:grid-cols-5 gap-16 items-center">
          {/* Content - 60% */}
          <div className="lg:col-span-3 space-y-8">
            {/* Label */}
            <div className="inline-block">
              <span className="bg-purple-100 text-purple-800 px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider">
                / CATALOGUE 2025
              </span>
            </div>

            {/* Title */}
            <h2 className="text-5xl lg:text-6xl font-black text-white leading-tight max-w-xl">
              Accédez à Plus de 120 000 Références Techniques
            </h2>

            {/* Description */}
            <p className="text-lg text-stone-200 leading-relaxed max-w-lg">
              Notre catalogue 2025 regroupe l'ensemble de nos produits industriels :
              automatisme, électricité, instrumentation, hydraulique, pneumatique et bien plus encore.
              Des solutions techniques adaptées à vos besoins spécifiques.
            </p>

            {/* CTA Button */}
            <div className="pt-4">
              <Button
                variant="secondary"
                size="lg"
                className="bg-white text-amber-900 hover:bg-gray-50"
                onClick={downloadCatalogue}
              >
                <i className="ri-download-line mr-3 text-xl"></i>
                Télécharger le Catalogue PDF
              </Button>

            </div>
          </div>

          {/* Visual - 40% */}
          <div className="lg:col-span-2 flex justify-center">
            <div className="relative">
              <div className="w-80 h-80 bg-white rounded-3xl shadow-2xl p-8 flex items-center justify-center transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-amber-900 rounded-xl mx-auto flex items-center justify-center">
                    <i className="ri-book-open-line text-2xl text-white"></i>
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-amber-900">SOFIPAC</h3>
                    <p className="text-sm text-gray-600 font-medium">CATALOGUE 2025</p>
                  </div>
                  <div className="text-xs text-gray-500">
                    120 000+ références<br />
                    Solutions industrielles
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
