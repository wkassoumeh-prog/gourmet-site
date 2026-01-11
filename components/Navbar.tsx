
import React, { useState, useEffect } from 'react';
import { Menu, X, Utensils } from 'lucide-react';
import { SectionId } from '../types';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: `#${SectionId.Home}` },
    { name: 'Über Uns', href: `#${SectionId.About}` },
    { name: 'Leistungen', href: `#${SectionId.Services}` },
    { name: 'Speisen', href: `#${SectionId.Menu}` },
    { name: 'Kontakt', href: `#${SectionId.Contact}` },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-3 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Utensils className={`h-8 w-8 ${scrolled ? 'text-emerald-700' : 'text-white'}`} />
            <span className={`text-2xl font-bold tracking-tighter ${scrolled ? 'text-stone-900' : 'text-white'}`}>
              GOURMET ART
            </span>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium uppercase tracking-widest transition-colors ${scrolled ? 'text-stone-600 hover:text-emerald-700' : 'text-stone-100 hover:text-white'}`}
              >
                {link.name}
              </a>
            ))}
            <a
              href={`#${SectionId.Contact}`}
              className="bg-emerald-800 hover:bg-emerald-900 text-white px-6 py-2 rounded-full text-sm font-bold uppercase transition-all shadow-lg hover:shadow-emerald-500/20"
            >
              Anfragen
            </a>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className={scrolled ? 'text-stone-900' : 'text-white'}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden absolute top-full left-0 w-full bg-white shadow-xl transition-all duration-300 transform ${isOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0 pointer-events-none'}`}>
        <div className="px-4 py-6 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block text-lg font-medium text-stone-900 hover:text-emerald-700"
            >
              {link.name}
            </a>
          ))}
          <a
            href={`#${SectionId.Contact}`}
            onClick={() => setIsOpen(false)}
            className="block w-full text-center bg-emerald-800 text-white py-3 rounded-xl font-bold"
          >
            JETZT ANFRAGEN
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
