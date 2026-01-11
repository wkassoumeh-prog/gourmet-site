
import React from 'react';
import { Utensils, Instagram, Facebook, Phone, Mail } from 'lucide-react';

interface FooterProps {
  onPrivacyClick: () => void;
}

const Footer: React.FC<FooterProps> = ({ onPrivacyClick }) => {
  return (
    <footer className="bg-stone-950 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-6">
              <Utensils className="h-8 w-8 text-emerald-500" />
              <span className="text-2xl font-bold tracking-tighter">GOURMET ART</span>
            </div>
            <p className="text-stone-400 max-w-sm mb-8 leading-relaxed">
              Ihr Premium Catering & Partyservice in Ginsheim-Gustavsburg. Frische, Qualität und Zuverlässigkeit seit 2011. Wir machen Ihr Event unvergesslich.
            </p>
            <div className="space-y-3 mb-8">
              <div className="flex items-center text-stone-400 text-sm">
                <Phone size={16} className="mr-3 text-emerald-500" />
                <span>0176 - 43 45 44 44</span>
              </div>
              <div className="flex items-center text-stone-400 text-sm">
                <Mail size={16} className="mr-3 text-emerald-500" />
                <span>info@gourmet-art.de</span>
              </div>
            </div>
            <div className="flex space-x-4">
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-emerald-800 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-emerald-800 transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Service</h4>
            <ul className="space-y-4 text-stone-400 text-sm">
              <li><a href="#ueber-uns" className="hover:text-emerald-500 transition-colors">Über Uns</a></li>
              <li><a href="#leistungen" className="hover:text-emerald-500 transition-colors">Leistungen</a></li>
              <li><a href="#speisen" className="hover:text-emerald-500 transition-colors">Speisenangebot</a></li>
              <li><a href="#kontakt" className="hover:text-emerald-500 transition-colors">Anfrage</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Rechtliches</h4>
            <ul className="space-y-4 text-stone-400 text-sm">
              <li><a href="#" className="hover:text-emerald-500 transition-colors">Impressum</a></li>
              <li><button onClick={onPrivacyClick} className="hover:text-emerald-500 transition-colors text-left">Datenschutzerklärung</button></li>
              <li><a href="#" className="hover:text-emerald-500 transition-colors">AGB</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center text-stone-600 text-xs tracking-wider uppercase">
          <p>© {new Date().getFullYear()} Gourmet Art Partyservice & Catering</p>
          <div className="mt-4 md:mt-0 space-x-6">
            <span>Hauptstraße 52, 65462 Ginsheim-Gustavsburg</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
