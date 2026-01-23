import React from 'react';

export const Footer: React.FC = () => {
  const socialLinks = [
    { icon: 'ri-linkedin-line', href: '#', label: 'LinkedIn' },
    { icon: 'ri-facebook-line', href: '#', label: 'Facebook' },
    { icon: 'ri-whatsapp-line', href: '#', label: 'WhatsApp' },
    { icon: 'ri-mail-line', href: 'mailto:info@sofipacsarl.com', label: 'Email' }
  ];

  const legalLinks = [
    { label: 'Mentions légales', href: '#' },
    { label: 'Confidentialité', href: '#' },
    { label: 'CGV', href: '#' }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="px-8 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Branding - 30% */}
            <div className="lg:col-span-4">
              <div className="flex items-center space-x-3 mb-8">
                <h3 className="text-4xl font-black text-white">SOFIPAC</h3>
              </div>
              <p className="text-gray-300 text-base leading-relaxed mb-10 max-w-80">
                Société de Fournitures Industrielles et de Prestations d'Afrique Centrale. 
                Votre partenaire de confiance depuis 2016 pour tous vos projets industriels.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="w-12 h-12 flex items-center justify-center border-2 border-gray-600 rounded-full hover:border-amber-600 hover:text-amber-600 transition-colors duration-300"
                    aria-label={social.label}
                  >
                    <i className={`${social.icon} text-lg`}></i>
                  </a>
                ))}
              </div>
            </div>

            {/* Contact Info - 35% */}
            <div className="lg:col-span-4">
              <div className="space-y-12">
                {/* Adresse */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">
                    ADRESSES
                  </h4>
                  <div className="space-y-4 text-gray-300">
                    <div>
                      <p className="text-sm font-semibold text-white mb-1">Siège Social - Douala</p>
                      <p className="text-sm leading-relaxed">
                        1344 Boulevard Général LECLERC<br />
                        B.P.: 3724 Akwa - Douala, Cameroun
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white mb-1">Bureau Régional - Garoua</p>
                      <p className="text-sm leading-relaxed">
                        Yelwa en face de la pharmacie Jade<br />
                        Garoua, Cameroun
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white mb-1">Bureau Régional - Bafoussam</p>
                      <p className="text-sm leading-relaxed">
                        A 150m de l'usine SABC<br />
                        Bafoussam, Cameroun
                      </p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white mb-1">Bureau Régional - Yaoundé</p>
                      <p className="text-sm leading-relaxed">
                        Nylon Bastos, Yaoundé
                      </p>
                    </div>
                  </div>
                </div>

                {/* Téléphone */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">
                    TÉLÉPHONE
                  </h4>
                  <div className="space-y-2 text-gray-300">
                    <div>
                      <p className="text-xs text-gray-400">Douala</p>
                      <p className="text-sm">+237 690 40 42 74</p>
                      <p className="text-sm">+237 696 91 18 65</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mt-3">Garoua</p>
                      <p className="text-sm">+237 654 273 934</p>
                      <p className="text-sm">+237 696 157 189</p>
                      <p className="text-sm">+237 687 092 277</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mt-3">Yaoundé</p>
                      <p className="text-sm">+237 654 273 934</p>
                      <p className="text-sm">+237 696 157 189</p>
                      <p className="text-sm">+237 687 092 277</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mt-3">Bafoussam</p>
                      <p className="text-sm">+237 654 273 934</p>
                      <p className="text-sm">+237 696 157 189</p>
                      <p className="text-sm">+237 687 092 277</p>
                    </div>
                  </div>
                </div>

                {/* Email & Site */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4">
                    CONTACT DIGITAL
                  </h4>
                  <div className="space-y-2 text-gray-300">
                    <p className="text-sm">info@sofipacsarl.com</p>
                    <p className="text-sm text-gray-400">www.sofipacsarl.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Image - 35% */}
            <div className="lg:col-span-4">
              <div className="h-96 rounded-2xl overflow-hidden">
                <img 
                  src="https://readdy.ai/api/search-image?query=industrial%20automation%20control%20panel%20installation%20engineers%20working%20African%20industrial%20facility%20modern%20equipment%20electrical%20panels%20sophisticated%20machinery%20professional%20technical%20environment%20clean%20organized%20workspace&width=400&height=500&seq=sofipac-team-001&orientation=portrait"
                  alt="Équipe SOFIPAC au travail"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-8 py-6">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2025 SOFIPAC. Tous droits réservés.
            </p>
            <div className="flex space-x-6">
              {legalLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-gray-400 hover:text-white text-sm transition-colors duration-300"
                >
                  {link.label}
                </a>
              ))}
              <a 
                href="https://alphasolutions237.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white text-sm transition-colors duration-300"
              >
                Powered by ALPHA SOLUTIONS
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
