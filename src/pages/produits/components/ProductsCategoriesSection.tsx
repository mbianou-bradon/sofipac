import React, { useState } from 'react';

export const ProductsCategoriesSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'Tous les produits', icon: 'ri-grid-line' },
    { id: 'automatisme', name: 'Automatisme', icon: 'ri-cpu-line' },
    { id: 'electricite', name: 'Électricité', icon: 'ri-flashlight-line' },
    { id: 'instrumentation', name: 'Instrumentation', icon: 'ri-dashboard-line' },
    { id: 'hydraulique', name: 'Hydraulique', icon: 'ri-drop-line' },
    { id: 'pneumatique', name: 'Pneumatique', icon: 'ri-wind-line' },
    { id: 'robinetterie', name: 'Robinetterie', icon: 'ri-settings-4-line' }
  ];

  return (
    <section className="py-16 bg-stone-50">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-gray-900 mb-4">
            Filtrer par Catégorie
          </h2>
          <p className="text-lg text-gray-600">
            Trouvez rapidement les produits dont vous avez besoin
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 whitespace-nowrap ${
                selectedCategory === category.id
                  ? 'bg-amber-900 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50 shadow-sm'
              }`}
            >
              <i className={`${category.icon} mr-2`}></i>
              {category.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};