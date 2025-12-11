
export default function InstrumentationHeroSection() {
  const stats = [
    { number: '8K+', label: 'Instruments installés', unit: '' },
    { number: '0.1%', label: 'Précision de mesure', unit: '' },
    { number: '24/7', label: 'Monitoring continu', unit: '' }
  ];

  return (
    <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://readdy.ai/api/search-image?query=modern%20industrial%20control%20room%20with%20multiple%20computer%20monitors%20displaying%20real-time%20data%20analytics%2C%20measurement%20instruments%2C%20gauges%20and%20sensors%20on%20control%20panels%2C%20high-tech%20industrial%20environment%20with%20blue%20and%20green%20LED%20lights%2C%20professional%20technical%20workspace%2C%20clean%20minimal%20design%2C%20dark%20ambient%20lighting&width=1920&height=800&seq=instrumentation-hero-bg&orientation=landscape')`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-800/70 to-slate-900/80"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-lg flex items-center justify-center">
                <i className="ri-dashboard-line text-xl text-white"></i>
              </div>
              <span className="text-emerald-300 font-medium text-lg">Expertise SOFIPAC</span>
            </div>

            <h1 className="text-4xl lg:text-6xl font-bold mb-6 leading-tight">
              Instrumentation
              <span className="block text-emerald-300">& Mesure</span>
            </h1>

            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Solutions complètes d'instrumentation industrielle pour le contrôle, 
              la mesure et la supervision de vos processus. Expertise en capteurs, 
              analyseurs et systèmes SCADA.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <div className="bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30 rounded-full px-4 py-2">
                <span className="text-emerald-300 font-medium">Capteurs & Transmetteurs</span>
              </div>
              <div className="bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30 rounded-full px-4 py-2">
                <span className="text-emerald-300 font-medium">Systèmes SCADA</span>
              </div>
              <div className="bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30 rounded-full px-4 py-2">
                <span className="text-emerald-300 font-medium">Analyseurs Process</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 whitespace-nowrap">
                <i className="ri-phone-line mr-2"></i>
                Demander un Devis
              </button>
              <button className="border-2 border-white/30 hover:border-emerald-300 text-white hover:text-emerald-300 px-8 py-4 rounded-lg font-semibold transition-all duration-200 whitespace-nowrap">
                <i className="ri-download-line mr-2"></i>
                Catalogue Produits
              </button>
            </div>
          </div>

          <div className="lg:pl-12">
            <div className="grid grid-cols-1 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-3xl font-bold text-emerald-300 mb-1">
                        {stat.number}{stat.unit}
                      </div>
                      <div className="text-gray-300 font-medium">{stat.label}</div>
                    </div>
                    <div className="w-12 h-12 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                      <i className={`ri-${index === 0 ? 'bar-chart' : index === 1 ? 'accuracy' : 'time'}-line text-emerald-300 text-xl`}></i>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
