import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../base/Button';

export const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Accueil', href: '/' },
    { label: 'À propos', href: '/about' },
    { label: 'Catalogue 2025', href: '/catalogue' },
    { label: 'Nos Expertises', href: '#expertises' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
    }`}>
      <div className="w-full px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <img 
              src="https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/b2a76f1304b6b2ce6e96cfc671166ac5.jpeg"
              alt="SOFIPAC Logo"
              className="h-12 w-auto"
            />
            <div className="hidden lg:block">
              <h1 className={`text-2xl font-black transition-colors duration-300 ${
                isScrolled ? 'text-amber-900' : 'text-white'
              }`}>
                SOFIPAC
              </h1>
              <p className={`text-xs transition-colors duration-300 ${
                isScrolled ? 'text-gray-600' : 'text-white/80'
              }`}>
                Fournitures Industrielles
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link to="/" className="text-gray-900 hover:text-amber-900 font-medium transition-colors duration-200">
              Accueil
            </Link>
            <Link to="/about" className="text-gray-900 hover:text-amber-900 font-medium transition-colors duration-200">
              À Propos
            </Link>
            <div className="relative group">
              <button className="text-gray-900 hover:text-amber-900 font-medium transition-colors duration-200 flex items-center">
                Expertises
                <i className="ri-arrow-down-s-line ml-1"></i>
              </button>
              <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <nav className="py-2">
                  <Link to="/automatisme" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-amber-900 transition-colors duration-200">
                    <i className="ri-settings-3-line mr-2"></i>Automatisme Industriel
                  </Link>
                  <Link to="/hydraulique" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-amber-900 transition-colors duration-200">
                    <i className="ri-drop-line mr-2"></i>Hydraulique
                  </Link>
                  <Link to="/pneumatique" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-amber-900 transition-colors duration-200">
                    <i className="ri-gas-station-line mr-2"></i>Pneumatique
                  </Link>
                  <Link to="/electricite" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-amber-900 transition-colors duration-200">
                    <i className="ri-flashlight-line mr-2"></i>Électricité Industrielle
                  </Link>
                  <Link to="/instrumentation" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-amber-900 transition-colors duration-200">
                    <i className="ri-dashboard-line mr-2"></i>Instrumentation & Mesure
                  </Link>
                </nav>
              </div>
            </div>
            <Link to="/realisations" className="text-gray-900 hover:text-amber-900 font-medium transition-colors duration-200">
              Réalisations
            </Link>
            <Link to="/catalogue" className="text-gray-900 hover:text-amber-900 font-medium transition-colors duration-200">
              Catalogue
            </Link>
            <Link to="/contact" className="text-gray-900 hover:text-amber-900 font-medium transition-colors duration-200">
              Contact
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link to="/contact">
              <Button variant={isScrolled ? 'primary' : 'secondary'} size="sm">
                <i className="ri-phone-line mr-2"></i>
                Demander un devis
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <i className={`text-2xl transition-colors duration-300 ${
              isScrolled ? 'text-amber-900' : 'text-white'
            } ${isMobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'}`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100">
            <div className="py-4 space-y-3">
              <Link
                to="/"
                className="block px-6 py-3 text-gray-800 hover:bg-gray-50 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Accueil
              </Link>
              <Link
                to="/about"
                className="block px-6 py-3 text-gray-800 hover:bg-gray-50 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                À propos
              </Link>
              <Link
                to="/catalogue"
                className="block px-6 py-3 text-gray-800 hover:bg-gray-50 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Catalogue 2025
              </Link>
              <Link
                to="/realisations"
                className="block px-6 py-3 text-gray-800 hover:bg-gray-50 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Réalisations
              </Link>
              <Link
                to="/contact"
                className="block px-6 py-3 text-gray-800 hover:bg-gray-50 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </Link>
              <div className="px-6 py-3">
                <Link to="/contact">
                  <Button variant="primary" size="sm" className="w-full">
                    <i className="ri-phone-line mr-2"></i>
                    Demander un devis
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

// Ajout de l'exportation par défaut
export default Navigation;
