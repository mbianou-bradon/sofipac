
import React from 'react';

export const PartnersSection: React.FC = () => {
  const partners = [
    { 
      name: 'Schneider Electric', 
      logo: 'https://readdy.ai/api/search-image?query=schneider%20electric%20logo%20industrial%20automation%20company%20brand%20identity%20clean%20white%20background%20professional%20corporate%20logo%20design%20electrical%20equipment%20manufacturer&width=180&height=180&seq=partner-schneider&orientation=squarish'
    },
    { 
      name: 'Siemens', 
      logo: 'https://readdy.ai/api/search-image?query=siemens%20logo%20industrial%20technology%20company%20brand%20identity%20clean%20white%20background%20professional%20corporate%20logo%20design%20automation%20equipment%20manufacturer&width=180&height=180&seq=partner-siemens&orientation=squarish'
    },
    { 
      name: 'ABB', 
      logo: 'https://readdy.ai/api/search-image?query=ABB%20logo%20industrial%20automation%20robotics%20company%20brand%20identity%20clean%20white%20background%20professional%20corporate%20logo%20design%20electrical%20equipment%20manufacturer&width=180&height=180&seq=partner-abb&orientation=squarish'
    },
    { 
      name: 'Danfoss', 
      logo: 'https://readdy.ai/api/search-image?query=danfoss%20logo%20industrial%20cooling%20heating%20company%20brand%20identity%20clean%20white%20background%20professional%20corporate%20logo%20design%20climate%20solutions%20manufacturer&width=180&height=180&seq=partner-danfoss&orientation=squarish'
    },
    { 
      name: 'Endress+Hauser', 
      logo: 'https://readdy.ai/api/search-image?query=endress%20hauser%20logo%20industrial%20instrumentation%20measurement%20company%20brand%20identity%20clean%20white%20background%20professional%20corporate%20logo%20design%20process%20automation&width=180&height=180&seq=partner-endress&orientation=squarish'
    },
    { 
      name: 'WIKA', 
      logo: 'https://readdy.ai/api/search-image?query=wika%20logo%20industrial%20pressure%20measurement%20company%20brand%20identity%20clean%20white%20background%20professional%20corporate%20logo%20design%20instrumentation%20equipment&width=180&height=180&seq=partner-wika&orientation=squarish'
    },
    { 
      name: 'Festo', 
      logo: 'https://readdy.ai/api/search-image?query=festo%20logo%20industrial%20pneumatic%20automation%20company%20brand%20identity%20clean%20white%20background%20professional%20corporate%20logo%20design%20factory%20automation&width=180&height=180&seq=partner-festo&orientation=squarish'
    },
    { 
      name: 'Parker', 
      logo: 'https://readdy.ai/api/search-image?query=parker%20hannifin%20logo%20industrial%20motion%20control%20hydraulic%20company%20brand%20identity%20clean%20white%20background%20professional%20corporate%20logo%20design&width=180&height=180&seq=partner-parker&orientation=squarish'
    },
    { 
      name: 'Grundfos', 
      logo: 'https://readdy.ai/api/search-image?query=grundfos%20logo%20industrial%20pump%20water%20technology%20company%20brand%20identity%20clean%20white%20background%20professional%20corporate%20logo%20design%20water%20solutions&width=180&height=180&seq=partner-grundfos&orientation=squarish'
    },
    { 
      name: 'Legrand', 
      logo: 'https://readdy.ai/api/search-image?query=legrand%20logo%20electrical%20installation%20company%20brand%20identity%20clean%20white%20background%20professional%20corporate%20logo%20design%20electrical%20equipment%20manufacturer&width=180&height=180&seq=partner-legrand&orientation=squarish'
    },
    { 
      name: 'IFM', 
      logo: 'https://readdy.ai/api/search-image?query=ifm%20electronic%20logo%20industrial%20sensor%20automation%20company%20brand%20identity%20clean%20white%20background%20professional%20corporate%20logo%20design%20sensor%20technology%20manufacturer&width=180&height=180&seq=partner-ifm&orientation=squarish'
    },
    { 
      name: 'SOPRA', 
      logo: 'https://readdy.ai/api/search-image?query=sopra%20industrial%20equipment%20company%20brand%20identity%20clean%20white%20background%20professional%20corporate%20logo%20design%20industrial%20solutions%20manufacturer&width=180&height=180&seq=partner-sopra&orientation=squarish'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-8">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900">
            Nos Partenaires de Confiance
          </h2>
          <p className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto">
            Nous collaborons avec les plus grandes marques mondiales pour vous offrir 
            des solutions industrielles de qualité supérieure.
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {partners.map((partner, index) => (
            <div 
              key={index}
              className="group"
            >
              <div className="bg-gray-50 rounded-xl h-36 flex items-center justify-center p-6 hover:bg-white hover:shadow-lg transition-all duration-300">
                <img
                  src={partner.logo}
                  alt={`${partner.name} logo`}
                  className="max-w-full max-h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300 opacity-70 group-hover:opacity-100"
                />
              </div>
              <p className="text-center mt-3 text-sm font-medium text-gray-600 group-hover:text-gray-900 transition-colors duration-300">
                {partner.name}
              </p>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
            <strong className="text-gray-900">Distributeur officiel IFM et SOPRA</strong> - 
            Nous sommes fiers d'être les partenaires privilégiés des plus grandes marques industrielles 
            pour vous garantir des équipements de qualité supérieure et un service technique d'excellence.
          </p>
        </div>
      </div>
    </section>
  );
};
