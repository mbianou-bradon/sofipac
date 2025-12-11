
import React, { useState } from 'react';

export const TestimonialsSection: React.FC = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      quote: "SOFIPAC nous accompagne depuis 3 ans sur nos projets d'automatisation. Leur réactivité et expertise technique sont remarquables. L'équipe comprend parfaitement nos besoins industriels.",
      author: "Jean Mbarga",
      position: "Directeur Technique",
      company: "Olam Cameroun",
      image: "https://readdy.ai/api/search-image?query=modern%20industrial%20electrical%20control%20room%20with%20sophisticated%20automation%20panels%20african%20technicians%20monitoring%20systems%20clean%20organized%20workspace%20professional%20environment%20advanced%20technology%20displays&width=400&height=500&seq=sofipac-client-001&orientation=portrait"
    },
    {
      quote: "Grâce à SOFIPAC, nous avons modernisé toute notre ligne de production. Leurs solutions d'instrumentation ont considérablement amélioré notre productivité et la qualité de nos produits.",
      author: "Marie Kouam",
      position: "Responsable Production",
      company: "Guinness Cameroun",
      image: "https://readdy.ai/api/search-image?query=industrial%20production%20line%20with%20advanced%20automation%20equipment%20modern%20manufacturing%20facility%20african%20engineers%20supervising%20operations%20high-tech%20machinery%20clean%20professional%20environment&width=400&height=500&seq=sofipac-client-002&orientation=portrait"
    },
    {
      quote: "Le professionnalisme de l'équipe SOFIPAC et la qualité de leurs équipements nous ont convaincus. Ils sont devenus notre partenaire privilégié pour tous nos besoins en fournitures industrielles.",
      author: "Paul Essono",
      position: "Chef de Maintenance",
      company: "Bröli Industries",
      image: "https://readdy.ai/api/search-image?query=industrial%20maintenance%20workshop%20with%20professional%20technicians%20working%20on%20sophisticated%20machinery%20organized%20tool%20setup%20modern%20equipment%20repair%20facility%20clean%20workspace%20quality%20control&width=400&height=500&seq=sofipac-client-003&orientation=portrait"
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid lg:grid-cols-5 gap-16 items-center">
          {/* Image - 40% */}
          <div className="lg:col-span-2">
            <div className="relative">
              <div className="w-full h-[500px] rounded-3xl overflow-hidden shadow-xl">
                <img 
                  src={testimonials[currentTestimonial].image}
                  alt={`Projet ${testimonials[currentTestimonial].company}`}
                  className="w-full h-full object-cover object-top transition-opacity duration-500"
                />
              </div>
            </div>
          </div>

          {/* Content - 60% */}
          <div className="lg:col-span-3 space-y-12">
            {/* Label */}
            <div className="text-sm font-medium text-gray-500 uppercase tracking-wider">
              (TÉMOIGNAGE CLIENT)
            </div>

            {/* Title */}
            <h2 className="space-y-2">
              <div className="text-5xl font-black text-gray-900">Ils Nous Font</div>
              <div className="text-5xl font-black text-gray-500">Confiance</div>
            </h2>

            {/* Quote */}
            <blockquote className="text-xl text-gray-700 leading-relaxed max-w-2xl">
              "{testimonials[currentTestimonial].quote}"
            </blockquote>

            {/* Author */}
            <div className="space-y-1">
              <div className="text-lg font-bold text-gray-900">
                — {testimonials[currentTestimonial].author}
              </div>
              <div className="text-gray-600">
                {testimonials[currentTestimonial].position}, {testimonials[currentTestimonial].company}
              </div>
            </div>

            {/* Navigation Controls */}
            <div className="flex space-x-4 pt-4">
              <button
                onClick={prevTestimonial}
                className="w-12 h-12 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors duration-300"
              >
                <i className="ri-arrow-left-line text-gray-600"></i>
              </button>
              <button
                onClick={nextTestimonial}
                className="w-12 h-12 rounded-full bg-gray-900 hover:bg-gray-800 flex items-center justify-center transition-colors duration-300"
              >
                <i className="ri-arrow-right-line text-white"></i>
              </button>
            </div>

            {/* Indicators */}
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                    index === currentTestimonial ? 'bg-gray-900' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
