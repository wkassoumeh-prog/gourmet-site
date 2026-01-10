
import React, { useState } from 'react';

const menuCategories = [
  {
    id: 'buffets',
    name: 'Buffets & Menüs',
    items: [
      { name: "Deutsches Traditions-Buffet", desc: "Klassischer Rinderbraten, Spätzle, Rotkohl und Saisongemüse.", price: "Preis auf Anfrage" },
      { name: "Mediterrane Vielfalt", desc: "Antipasti-Auswahl, Lasagne al Forno, Saltimbocca vom Huhn.", price: "Preis auf Anfrage" },
      { name: "Fitness-Buffet", desc: "Gegrilltes Putensteak, bunte Salatauswahl und leichte Joghurtspeisen.", price: "Preis auf Anfrage" }
    ]
  },
  {
    id: 'fingerfood',
    name: 'Fingerfood & Snacks',
    items: [
      { name: "Canapés Variation", desc: "Fein belegte Schnittchen mit Lachs, Schinken und Käse.", price: "ab 2,50 € / Stk" },
      { name: "Spieß-Selection", desc: "Hähnchen-Saté, Tomate-Mozzarella und Garnelenspieße.", price: "ab 3,20 € / Stk" },
      { name: "Mini-Quiches", desc: "Herzhafte kleine Kuchen mit Lauch oder Speck.", price: "ab 2,80 € / Stk" }
    ]
  },
  {
    id: 'bbq',
    name: 'BBQ & Grill',
    items: [
      { name: "Grill-Standard", desc: "Bratwurst, Steaks, Maissalat und Kräuterbutter.", price: "ab 15,90 €" },
      { name: "Premium BBQ", desc: "Spare Ribs, Pulled Pork, Cole Slaw und Grillgemüse.", price: "ab 24,50 €" },
      { name: "Veggie Grill", desc: "Halloumi, gefüllte Pilze und Grillpaprika.", price: "ab 12,50 €" }
    ]
  }
];

const Menu: React.FC = () => {
  const [activeTab, setActiveTab] = useState('buffets');

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h2 className="text-emerald-800 font-bold uppercase tracking-widest mb-4">Kulinarik</h2>
        <h3 className="text-4xl md:text-5xl font-serif mb-6 text-stone-900">Entdecken Sie unsere Vielfalt.</h3>
        <p className="text-stone-500 max-w-2xl mx-auto">Vom klassischen Buffet bis hin zum modernen Fingerfood – wir bieten Ihnen eine breite Palette an kulinarischen Möglichkeiten.</p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-12">
        {menuCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveTab(cat.id)}
            className={`px-6 py-2 md:px-8 md:py-3 rounded-full font-bold transition-all text-sm md:text-base ${activeTab === cat.id ? 'bg-emerald-800 text-white shadow-lg translate-y-[-2px]' : 'bg-white text-stone-600 hover:bg-stone-50 border border-stone-200'}`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-stone-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
          {menuCategories.find(c => c.id === activeTab)?.items.map((item, idx) => (
            <div key={idx} className="flex justify-between items-start group border-b border-stone-50 pb-6">
              <div className="flex-1">
                <h4 className="text-xl font-bold text-stone-900 mb-1 group-hover:text-emerald-800 transition-colors">{item.name}</h4>
                <p className="text-stone-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
              <div className="ml-4 flex-shrink-0">
                <span className="text-emerald-800 font-bold whitespace-nowrap">{item.price}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <p className="text-stone-500 mb-6 italic text-sm">Gerne beraten wir Sie persönlich und stellen ein individuelles Buffet nach Ihren Vorlieben zusammen.</p>
          <a href="#kontakt" className="inline-block px-10 py-4 bg-stone-900 text-white font-bold rounded-xl hover:bg-emerald-800 transition-all">
            Individuelles Angebot anfordern
          </a>
        </div>
      </div>
    </div>
  );
};

export default Menu;
