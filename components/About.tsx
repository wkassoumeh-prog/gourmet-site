
import React from 'react';
import { CheckCircle2, Award, Heart, ShieldCheck } from 'lucide-react';

const About: React.FC = () => {
  const values = [
    { icon: <Award className="text-emerald-700" />, title: "Seit 2011", text: "Über ein Jahrzehnt Erfahrung in der Gastronomie und Event-Planung." },
    { icon: <Heart className="text-emerald-700" />, title: "Individuell", text: "Wir gehen auf Ihre Wünsche ein und kreieren maßgeschneiderte Konzepte." },
    { icon: <CheckCircle2 className="text-emerald-700" />, title: "Frisch & Regional", text: "Qualität, die man schmeckt – durch sorgfältig gewählte Zutaten." },
    { icon: <ShieldCheck className="text-emerald-700" />, title: "Zuverlässig", text: "Pünktlichkeit und professioneller Service sind unser Versprechen." }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="relative order-2 lg:order-1">
          <div className="absolute -inset-4 bg-emerald-800/5 rounded-2xl"></div>
          <img
            src="https://images.unsplash.com/photo-1547573854-74d2a71d0826?q=80&w=2070&auto=format&fit=crop"
            alt="Gourmet Art Team Work"
            className="relative rounded-2xl shadow-2xl z-10 w-full h-[500px] object-cover"
          />
          <div className="absolute -bottom-6 -left-6 glass p-8 rounded-2xl shadow-xl z-20 border border-white/50">
            <p className="text-emerald-800 font-serif text-xl italic font-bold">"Ihre Zufriedenheit ist unser Ziel."</p>
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <h2 className="text-emerald-800 font-bold uppercase tracking-widest mb-4">Über Gourmet Art</h2>
          <h3 className="text-4xl md:text-5xl font-serif mb-6 leading-tight text-stone-900">Traditioneller Partyservice mit modernem Anspruch.</h3>
          <p className="text-stone-600 text-lg mb-8 leading-relaxed">
            Gegründet im Jahr 2011, hat sich Gourmet Art als fester Partner für Firmen- und Privatveranstaltungen in Ginsheim-Gustavsburg etabliert. 
            Wir verstehen uns nicht nur als Caterer, sondern als Begleiter Ihres Events. 
            Vom kleinen Familienfest bis zum großen Firmenevent – wir sorgen dafür, dass das Essen in bester Erinnerung bleibt.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {values.map((v, i) => (
              <div key={i} className="flex space-x-4">
                <div className="flex-shrink-0 mt-1">{v.icon}</div>
                <div>
                  <h4 className="font-bold text-stone-900 mb-1">{v.title}</h4>
                  <p className="text-stone-500 text-sm leading-snug">{v.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
