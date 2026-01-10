
import React from 'react';
import { ChevronDown } from 'lucide-react';
import { SectionId } from '../types';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=2070&auto=format&fit=crop"
          alt="Gourmet Art Catering"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70"></div>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <span className="inline-block text-amber-300 font-bold uppercase tracking-[0.3em] mb-6 animate-pulse">
          Gourmet Art Partyservice
        </span>
        <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-serif mb-8 leading-tight">
          Wir kochen. <br />
          <span className="italic text-emerald-100 font-normal">Sie genießen.</span>
        </h1>
        <p className="text-lg md:text-xl text-stone-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Ihr zuverlässiger Partner für exzellentes Catering und erstklassigen Partyservice in der Region Ginsheim-Gustavsburg und Umgebung.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`#${SectionId.Menu}`}
            className="w-full sm:w-auto px-10 py-4 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-full transition-all text-lg shadow-xl"
          >
            Speisenangebot
          </a>
          <a
            href={`#${SectionId.Contact}`}
            className="w-full sm:w-auto px-10 py-4 bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/30 font-bold rounded-full transition-all text-lg"
          >
            Anfrage senden
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white animate-bounce">
        <a href={`#${SectionId.About}`}>
          <ChevronDown size={32} />
        </a>
      </div>
    </div>
  );
};

export default Hero;
