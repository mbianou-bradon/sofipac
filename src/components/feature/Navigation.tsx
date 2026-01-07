import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '../base/Button';

export const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isExpertisesOpen, setIsExpertisesOpen] = useState(false);
  const [isPrestationsOpen, setIsPrestationsOpen] = useState(false);
  const location = useLocation();

  // Pages where navigation should always be black (even when not scrolled)
  const blackNavPages = ['/catalogue', '/produits'];
  const shouldUseBlackNav = blackNavPages.includes(location.pathname);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determine text color based on page and scroll state
  const getTextColor = () => {
    if (shouldUseBlackNav) {
      return 'text-gray-900'; // Always black on catalogue/produits pages
    }
    return isScrolled ? 'text-gray-900' : 'text-white';
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? 'bg-white shadow-lg' : 'bg-transparent'
    }`}>
      <div className="w-full px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/">
              <img 
                src="https://static.readdy.ai/image/dfcab6d8a996275ea038131e02fb9f3a/b2a76f1304b6b2ce6e96cfc671166ac5.jpeg"
                alt="SOFIPAC Logo"
                className="h-12 w-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link to="/" className={`hover:text-amber-900 font-medium transition-colors duration-200 ${getTextColor()}`}>
              Accueil
            </Link>
            <Link to="/about" className={`hover:text-amber-900 font-medium transition-colors duration-200 ${getTextColor()}`}>
              À Propos
            </Link>
            
            {/* Expertises Dropdown with Sub-menu */}
            <div className="relative group">
              <button className={`hover:text-amber-900 font-medium transition-colors duration-200 flex items-center ${getTextColor()}`}>
                Expertises
                <i className="ri-arrow-down-s-line ml-1"></i>
              </button>
              <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <nav className="py-2">
                  <Link to="/vente-pieces" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-amber-900 transition-colors duration-200">
                    <i className="ri-shopping-cart-line mr-2"></i>Vente de pièce de rechange
                  </Link>
                  
                  {/* Prestation de Service Sub-menu */}
                  <div className="relative group/sub">
                    <button className="w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-amber-900 transition-colors duration-200 flex items-center justify-between">
                      <span><i className="ri-tools-line mr-2"></i>Prestation de Service</span>
                      <i className="ri-arrow-right-s-line"></i>
                    </button>
                    <div className="absolute left-full top-0 ml-1 w-64 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover/sub:opacity-100 group-hover/sub:visible transition-all duration-300">
                      <nav className="py-2">
                        <Link to="/automatisme" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-amber-900 transition-colors duration-200">
                          <i className="ri-settings-3-line mr-2"></i>Automatisme Industriel
                        </Link>
                        <Link to="/electricite" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-amber-900 transition-colors duration-200">
                          <i className="ri-flashlight-line mr-2"></i>Électricité Industrielle
                        </Link>
                        <Link to="/instrumentation" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-amber-900 transition-colors duration-200">
                          <i className="ri-dashboard-line mr-2"></i>Instrumentation & Mesure
                        </Link>
                        <Link to="/hydraulique-pneumatique" className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-amber-900 transition-colors duration-200">
                          <i className="ri-drop-line mr-2"></i>Hydraulique & Pneumatique
                        </Link>
                      </nav>
                    </div>
                  </div>
                </nav>
              </div>
            </div>
            
            <Link to="/realisations" className={`hover:text-amber-900 font-medium transition-colors duration-200 ${getTextColor()}`}>
              Réalisations
            </Link>
            <Link to="/catalogue" className={`hover:text-amber-900 font-medium transition-colors duration-200 ${getTextColor()}`}>
              Catalogue
            </Link>
            <Link to="/contact" className={`hover:text-amber-900 font-medium transition-colors duration-200 ${getTextColor()}`}>
              Contact
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link to="/contact">
              <Button variant={isScrolled || shouldUseBlackNav ? 'primary' : 'secondary'} size="sm">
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
              shouldUseBlackNav || isScrolled ? 'text-amber-900' : 'text-white'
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
              
              {/* Mobile Expertises */}
              <div>
                <button
                  onClick={() => setIsExpertisesOpen(!isExpertisesOpen)}
                  className="w-full text-left px-6 py-3 text-gray-800 hover:bg-gray-50 transition-colors flex items-center justify-between"
                >
                  Expertises
                  <i className={`ri-arrow-${isExpertisesOpen ? 'up' : 'down'}-s-line`}></i>
                </button>
                {isExpertisesOpen && (
                  <div className="bg-gray-50 py-2">
                    <Link
                      to="/vente-pieces"
                      className="block px-10 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      Vente de pièce de rechange
                    </Link>
                    
                    {/* Mobile Prestations Sub-menu */}
                    <div>
                      <button
                        onClick={() => setIsPrestationsOpen(!isPrestationsOpen)}
                        className="w-full text-left px-10 py-2 text-gray-700 hover:bg-gray-100 transition-colors flex items-center justify-between"
                      >
                        Prestation de Service
                        <i className={`ri-arrow-${isPrestationsOpen ? 'up' : 'down'}-s-line`}></i>
                      </button>
                      {isPrestationsOpen && (
                        <div className="bg-gray-100 py-2">
                          <Link
                            to="/automatisme"
                            className="block px-14 py-2 text-gray-700 hover:bg-gray-200 transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Automatisme Industriel
                          </Link>
                          <Link
                            to="/electricite"
                            className="block px-14 py-2 text-gray-700 hover:bg-gray-200 transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Électricité Industrielle
                          </Link>
                          <Link
                            to="/instrumentation"
                            className="block px-14 py-2 text-gray-700 hover:bg-gray-200 transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Instrumentation & Mesure
                          </Link>
                          <Link
                            to="/hydraulique-pneumatique"
                            className="block px-14 py-2 text-gray-700 hover:bg-gray-200 transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            Hydraulique & Pneumatique
                          </Link>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
              
              <Link
                to="/realisations"
                className="block px-6 py-3 text-gray-800 hover:bg-gray-50 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Réalisations
              </Link>
              <Link
                to="/catalogue"
                className="block px-6 py-3 text-gray-800 hover:bg-gray-50 transition-colors"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Catalogue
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

export default Navigation;