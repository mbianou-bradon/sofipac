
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
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/2d1a1b3f1941ec88de2a46ca47b1c74a.png'
    },
    { 
      name: 'Danfoss', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/6a246240d27682c3f49869b773e13c5a.jpeg'
    },
    { 
      name: 'Endress+Hauser', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/0d8684bce7fb9a6fc7f564a23ac281c5.png'
    },
    { 
      name: 'WIKA', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/73081be405ac49580f9003ecefdffc2d.jpeg'
    },
    { 
      name: 'Festo', 
      logo: 'https://readdy.ai/api/search-image?query=festo%20logo%20industrial%20pneumatic%20automation%20company%20brand%20identity%20clean%20white%20background%20professional%20corporate%20logo%20design%20factory%20automation&width=180&height=180&seq=partner-festo&orientation=squarish'
    },
    { 
      name: 'Parker', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/77703a2b01eb331684c3a2c993268bcc.png'
    },
    { 
      name: 'Grundfos', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/9158aff58ab5325c7ac42914dd3e00b7.png'
    },
    { 
      name: 'Legrand', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/463e0c340e9b58fdfe74e6e29ad5ab26.png'
    },
    { 
      name: 'IFM', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/c4028fdc25f8cc0d4175438926509dcd.png'
    },
    { 
      name: 'SOPRA', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/ab42f43507c2c0d3e12cd9e8e7483db6.png'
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
