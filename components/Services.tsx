
import React from 'react';
import { SectionId } from '../types';

const services = [
  {
    title: "Business Catering",
    desc: "Ob täglicher Mittagstisch für Ihre Mitarbeiter, Business-Lunch oder Konferenzen – wir liefern Frische direkt ins Büro.",
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?q=80&w=2070&auto=format&fit=crop"
  },
  {
    title: "Private Events",
    desc: "Hochzeiten, Taufen, Geburtstage oder Jubiläen. Wir gestalten das kulinarische Rahmenprogramm für Ihre privaten Highlights.",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop"
  },
  {
    title: "Equipment & Verleih",
    desc: "Mehr als nur Essen: Wir stellen Tische, Stühle, Geschirr und professionelles Servicepersonal für einen reibungslosen Ablauf.",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=2000&auto=format&fit=crop"
  }
];

const Services: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-emerald-800 font-bold uppercase tracking-widest mb-4">Unsere Leistungen</h2>
      <h3 className="text-4xl md:text-5xl font-serif mb-16 text-stone-900">Umfassender Service für Ihren Erfolg.</h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {services.map((service, index) => (
          <div key={index} className="group flex flex-col items-center bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="w-full aspect-video overflow-hidden">
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            
            <div className="p-8 text-center">
              <h4 className="text-2xl font-serif text-stone-900 mb-4">{service.title}</h4>
              <p className="text-stone-500 text-sm mb-8 leading-relaxed">
                {service.desc}
              </p>
              <a
                href={`#${SectionId.Contact}`}
                className="inline-block px-6 py-2 border-2 border-emerald-800 text-emerald-800 font-bold text-sm uppercase tracking-wider rounded-full hover:bg-emerald-800 hover:text-white transition-all"
              >
                Anfragen
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
