
import React from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-emerald-800 font-bold uppercase tracking-widest mb-4">Kontakt</h2>
          <h3 className="text-4xl md:text-5xl font-serif mb-8 text-stone-900">Wir freuen uns auf Sie.</h3>
          <p className="text-stone-600 text-lg mb-12">
            Haben Sie Fragen oder möchten Sie direkt eine Buchung vornehmen? 
            Kontaktieren Sie uns per Telefon, E-Mail oder über das Formular.
          </p>

          <div className="space-y-10">
            <div className="flex items-start space-x-6">
              <div className="p-4 bg-emerald-50 rounded-2xl">
                <Phone className="text-emerald-800" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-stone-900 mb-1">Mobil</h4>
                <p className="text-stone-600 text-xl font-medium">0176 - 43 45 44 44</p>
                <p className="text-stone-400 text-sm">Gerne auch per WhatsApp</p>
              </div>
            </div>
            
            <div className="flex items-start space-x-6">
              <div className="p-4 bg-emerald-50 rounded-2xl">
                <Mail className="text-emerald-800" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-stone-900 mb-1">E-Mail</h4>
                <p className="text-stone-600 text-xl">info@gourmet-art.de</p>
              </div>
            </div>

            <div className="flex items-start space-x-6">
              <div className="p-4 bg-emerald-50 rounded-2xl">
                <MapPin className="text-emerald-800" size={24} />
              </div>
              <div>
                <h4 className="font-bold text-stone-900 mb-1">Standort</h4>
                <p className="text-stone-600">Hauptstraße 52<br />65462 Ginsheim-Gustavsburg</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-stone-100 relative">
          <div className="absolute -top-4 -right-4 bg-emerald-800 text-white p-4 rounded-2xl shadow-lg hidden md:block">
            <MessageSquare size={24} />
          </div>
          <form className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">Ihr Name</label>
                <input type="text" placeholder="Name" className="w-full px-5 py-4 rounded-xl bg-stone-50 border-transparent focus:bg-white focus:ring-2 focus:ring-emerald-800 outline-none transition-all" />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">E-Mail</label>
                <input type="email" placeholder="E-Mail" className="w-full px-5 py-4 rounded-xl bg-stone-50 border-transparent focus:bg-white focus:ring-2 focus:ring-emerald-800 outline-none transition-all" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">Thema</label>
              <select className="w-full px-5 py-4 rounded-xl bg-stone-50 border-transparent focus:bg-white focus:ring-2 focus:ring-emerald-800 outline-none transition-all appearance-none">
                <option>Anfrage Catering</option>
                <option>Anfrage Equipment</option>
                <option>Feedback</option>
                <option>Sonstiges</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-400 uppercase tracking-widest mb-2">Nachricht</label>
              <textarea rows={4} placeholder="Beschreiben Sie kurz Ihr Vorhaben..." className="w-full px-5 py-4 rounded-xl bg-stone-50 border-transparent focus:bg-white focus:ring-2 focus:ring-emerald-800 outline-none transition-all resize-none"></textarea>
            </div>
            <button className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-5 rounded-xl flex items-center justify-center space-x-3 transition-all shadow-lg shadow-emerald-800/20">
              <Send size={18} />
              <span>Unverbindlich Anfragen</span>
            </button>
            <p className="text-[10px] text-stone-400 text-center leading-relaxed">
              Mit dem Absenden des Formulars erklären Sie sich mit der Speicherung Ihrer Daten zum Zweck der Kontaktaufnahme gemäß unserer Datenschutzerklärung einverstanden.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
