import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Phone, Mail } from 'lucide-react';

const Header = ({ currentPage, setCurrentPage }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'products', label: 'Products' },
    { id: 'services', label: 'Services' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (pageId) => {
    setCurrentPage(pageId);
    setIsMobileMenuOpen(false);
  };
  return (
    <>
      {/* Top Bar */}
      <div className="bg-dark-900 text-gold-400 py-2 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>+971 50 964 9774</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4" />
              <span>info@royalnabeel.ae</span>
            </div>
          </div>
          <div className="hidden md:block">
            <span className="text-gold-300">Premium Disposable Products</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-dark-900/95 backdrop-blur-lg shadow-2xl border-b border-gold-500/20' 
          : 'bg-dark-900/90 backdrop-blur-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center space-x-4 group cursor-pointer" onClick={() => handleNavClick('home')}>
              <div className="relative">
                <div className="bg-gold-gradient p-3 rounded-2xl shadow-lg group-hover:shadow-gold-500/50 transition-all duration-300 group-hover:scale-105">
                  <ShoppingBag className="w-10 h-10 text-dark-900" />
                </div>
                <div className="absolute -inset-1 bg-gold-gradient rounded-2xl blur opacity-30 group-hover:opacity-60 transition-opacity duration-300"></div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent">
                  Royal Nabeel
                </h1>
                <p className="text-sm text-gold-300 font-medium tracking-wide">General Trading</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-6 py-3 text-sm font-medium transition-all duration-300 rounded-xl group ${
                    currentPage === item.id
                      ? 'text-gold-400 bg-gold-500/10'
                      : 'text-gray-300 hover:text-gold-400 hover:bg-gold-500/5'
                  }`}
                >
                  {item.label}
                  {currentPage === item.id && (
                    <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-gold-gradient rounded-full"></div>
                  )}
                  <div className="absolute inset-0 rounded-xl bg-gold-gradient opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                </button>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <button
                onClick={() => handleNavClick('contact')}
                className="relative px-8 py-3 bg-gold-gradient text-dark-900 font-bold rounded-xl shadow-lg hover:shadow-gold-500/50 transition-all duration-300 hover:scale-105 group overflow-hidden"
              >
                <span className="relative z-10">Get Premium Quote</span>
                <div className="absolute inset-0 bg-gradient-to-r from-gold-600 to-gold-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gold-400 hover:text-gold-300 transition-colors duration-200 p-2"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="lg:hidden bg-dark-800/95 backdrop-blur-lg border-t border-gold-500/20 rounded-b-2xl">
              <div className="px-4 pt-4 pb-6 space-y-2">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`block w-full text-left px-4 py-3 text-base font-medium rounded-xl transition-all duration-200 ${
                      currentPage === item.id
                        ? 'text-gold-400 bg-gold-500/20'
                        : 'text-gray-300 hover:text-gold-400 hover:bg-gold-500/10'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  onClick={() => handleNavClick('contact')}
                  className="w-full mt-4 px-6 py-3 bg-gold-gradient text-dark-900 font-bold rounded-xl shadow-lg hover:shadow-gold-500/50 transition-all duration-300"
                >
                  Get Premium Quote
                </button>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;