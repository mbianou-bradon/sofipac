import React from 'react';

export const ClientsSection: React.FC = () => {
  const clients = [
    { 
      name: 'Olam', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/5eecf90472255dbd6cd6e83a778bacb3.png'
    },
    { 
      name: 'Movis International', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/29b4112d90e60c156d2e8e41ed8dcf44.png'
    },
    { 
      name: 'Broli', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/d0e633405716019dc9c2f50b57c28cb1.png'
    },
    { 
      name: 'Plasticam', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/4c13bcb834b0d58e7e4af10b5ba39d21.png'
    },
    { 
      name: 'Cimaf', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/776c73d1c392c1dca5f0d565e63e3cbf.png'
    },
    { 
      name: 'Camlait', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/505bcba1acac00c209a9ca9bba0639d6.jpeg'
    },
    { 
      name: 'Alubassa', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/a216987ab5709cab459ba4fb0f153ba6.jpeg'
    },
    { 
      name: 'AUNALOR', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/f203e407fd1093a1a86aa72353c81fce.jpeg'
    },
    { 
      name: 'AZUR', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/20c06751da48abe3683881ca56896df9.png'
    },
    { 
      name: 'SOCOMAR', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/4d1828b82403efbebbdf4477aed22101.png'
    },
    { 
      name: 'BIOPHARMA', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/e35330734886bb3a18d2e5cc7afcb873.png'
    },
    { 
      name: 'Sitrabcam', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/d60d09b53ffc7bee84c852eaccf7b848.jpeg'
    },
    { 
      name: 'UCB', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/ff64db5c2c7ab26c67b277cbaa2f4870.jpeg'
    },
    { 
      name: 'NABCO', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/9293a9d10e76e8350fd746330df48e79.png'
    },
    { 
      name: 'CHOCOCAM', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/afd2a111fadbd89894e393ba61c7d97d.jpeg'
    },
    { 
      name: 'ENEM', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/e231a93d3f17d7e40b96661eaa333a7a.png'
    },
    { 
      name: 'Boissons du Cameroun', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/e2f5ef1d479ebae4da257bf2ed72b878.png'
    },
    { 
      name: 'Guinness Cameroun', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/b38c2efe87d7f062435ef47d736b6f50.jpeg'
    },
    { 
      name: 'FERMENCAM', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/d6bb25106828836d58839f1bbbca8990.png'
    },
    { 
      name: 'SCTR', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/63413c0f077e87a976bc0d785ca29d3e.png'
    },
    { 
      name: 'SODECOTON', 
      logo: 'https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/640cd9bf84721f59a01b7c1940457ac9.jpeg'
    }
  ];

  return (
    <section className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-8">
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-black text-gray-900">
            Nos Clients de Confiance
          </h2>
          <p className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto">
            Les plus grandes entreprises industrielles du Cameroun nous font confiance 
            pour leurs projets d'automatisation et d'équipement.
          </p>
        </div>

        {/* Clients Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 xl:grid-cols-7 gap-6">
          {clients.map((client, index) => (
            <div 
              key={index}
              className="group"
            >
              <div className="bg-white rounded-xl h-28 flex items-center justify-center p-4 hover:shadow-lg transition-all duration-300 border border-gray-100">
                <img
                  src={client.logo}
                  alt={`${client.name} logo`}
                  className="max-w-full max-h-full object-contain grayscale group-hover:grayscale-0 transition-all duration-300 opacity-60 group-hover:opacity-100"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 max-w-4xl mx-auto shadow-sm">
            <p className="text-gray-700 leading-relaxed text-lg">
              <strong className="text-gray-900">Plus de 15 000 commandes traitées</strong> pour les leaders 
              de l'industrie camerounaise dans les secteurs de l'agroalimentaire, des boissons, 
              de la construction, de l'énergie et de la pharmaceutique.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
