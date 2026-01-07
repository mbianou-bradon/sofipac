import React from 'react';

export const ContactHeroSection: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 bg-gradient-to-br from-amber-900 via-amber-800 to-orange-900 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/20 rounded-full -translate-x-32 -translate-y-32"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/20 rounded-full translate-x-32 translate-y-32"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <div className="space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full">
            <i className="ri-phone-line text-white mr-2"></i>
            <span className="text-white text-sm font-medium">Nous contacter</span>
          </div>

          {/* Title */}
          <h1 className="text-5xl lg:text-7xl font-black text-white leading-tight">
            Parlons de votre
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">
              projet industriel
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl lg:text-2xl text-white/90 font-light max-w-3xl mx-auto leading-relaxed">
            Notre équipe d'experts vous accompagne dans tous vos projets d'automatisme, 
            hydraulique, pneumatique et instrumentation
          </p>

          {/* Quick Contact Info */}
          <div className="flex flex-col lg:flex-row items-center justify-center gap-8 pt-8">
            <div className="flex items-center space-x-3 text-white">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <i className="ri-phone-line text-xl"></i>
              </div>
              <div className="text-left">
                <p className="font-semibold">Appelez-nous</p>
                <p className="text-white/80">+237 684 09 22 77</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 text-white">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <i className="ri-mail-line text-xl"></i>
              </div>
              <div className="text-left">
                <p className="font-semibold">Écrivez-nous</p>
                <p className="text-white/80">info@sofipacsarl.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};