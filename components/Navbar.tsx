import React, { useState, useEffect } from 'react';
import { Menu, X, Anchor, Phone } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClasses = `fixed w-full z-50 transition-all duration-300 ${
    isScrolled ? 'bg-white shadow-lg py-3' : 'bg-gradient-to-b from-black/50 to-transparent py-5'
  }`;

  const textClasses = isScrolled ? 'text-slate-800' : 'text-white';
  const buttonClasses = isScrolled 
    ? 'bg-sky-600 text-white hover:bg-sky-700' 
    : 'bg-white text-sky-900 hover:bg-sky-50';

  return (
    <nav className={navClasses}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Anchor className={`h-8 w-8 ${isScrolled ? 'text-sky-600' : 'text-sky-300'}`} />
            <span className={`text-2xl font-bold tracking-wider ${textClasses}`}>
              ANGRA<span className={isScrolled ? 'text-sky-600' : 'text-sky-300'}>LANCHAS</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#frota" className={`text-sm font-medium hover:text-sky-500 transition-colors ${textClasses}`}>FROTA</a>
            <a href="#roteiros" className={`text-sm font-medium hover:text-sky-500 transition-colors ${textClasses}`}>ROTEIROS</a>
            <a href="#sobre" className={`text-sm font-medium hover:text-sky-500 transition-colors ${textClasses}`}>SOBRE NÓS</a>
            <button className={`flex items-center space-x-2 px-5 py-2.5 rounded-full font-bold transition-all transform hover:scale-105 ${buttonClasses}`}>
              <Phone size={18} />
              <span>Reservar Agora</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`${textClasses} focus:outline-none`}
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 w-full shadow-xl border-t border-gray-100">
          <div className="px-4 pt-4 pb-8 space-y-4 flex flex-col items-center">
            <a href="#frota" onClick={() => setMobileMenuOpen(false)} className="text-slate-700 font-medium text-lg">FROTA</a>
            <a href="#roteiros" onClick={() => setMobileMenuOpen(false)} className="text-slate-700 font-medium text-lg">ROTEIROS</a>
            <a href="#sobre" onClick={() => setMobileMenuOpen(false)} className="text-slate-700 font-medium text-lg">SOBRE NÓS</a>
            <button className="w-full bg-sky-600 text-white py-3 rounded-lg font-bold">
              Fale no WhatsApp
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;