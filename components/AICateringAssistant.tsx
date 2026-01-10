
import React, { useState } from 'react';
import { Sparkles, Send, Loader2 } from 'lucide-react';
import { getCateringSuggestion } from '../services/geminiService';

const AICateringAssistant: React.FC = () => {
  const [guests, setGuests] = useState(20);
  const [type, setType] = useState('Business-Lunch');
  const [wishes, setWishes] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    const suggestion = await getCateringSuggestion(guests, type, wishes);
    setResult(suggestion);
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-emerald-800/20 rounded-xl">
              <Sparkles className="text-amber-300" size={24} />
            </div>
            <h2 className="text-3xl font-serif text-white">Gourmet Art KI-Planer</h2>
          </div>
          <p className="text-stone-300 mb-8">
            Haben Sie eine erste Idee? Lassen Sie sich von unserer KI einen ersten Menüvorschlag basierend auf Ihren Eckdaten erstellen.
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-stone-500 mb-2">Anzahl der Gäste</label>
              <input
                type="number"
                value={guests}
                onChange={(e) => setGuests(parseInt(e.target.value))}
                className="w-full bg-emerald-900 border-emerald-800 text-white p-3 rounded-lg focus:ring-2 focus:ring-emerald-700 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-stone-500 mb-2">Event-Art</label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full bg-emerald-900 border-emerald-800 text-white p-3 rounded-lg focus:ring-2 focus:ring-emerald-700 outline-none"
              >
                <option>Business-Lunch</option>
                <option>Hochzeit</option>
                <option>Geburtstag</option>
                <option>Sommerfest</option>
                <option>Gala</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-stone-500 mb-2">Spezielle Wünsche (z.B. Vegan)</label>
              <textarea
                value={wishes}
                onChange={(e) => setWishes(e.target.value)}
                placeholder="z.B. Mediterran, viel Fisch, vegane Optionen..."
                className="w-full bg-emerald-900 border-emerald-800 text-white p-3 rounded-lg focus:ring-2 focus:ring-emerald-700 outline-none h-24"
              />
            </div>
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-4 rounded-lg flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" /> : <><Send size={18} /> <span>Vorschlag generieren</span></>}
            </button>
          </div>
        </div>

        <div className="min-h-[300px] flex flex-col justify-center">
          {result ? (
            <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h3 className="text-amber-300 font-bold mb-4 flex items-center">
                <Sparkles size={16} className="mr-2" /> Ihr Menü-Entwurf
              </h3>
              <div className="text-stone-200 text-sm leading-relaxed whitespace-pre-line font-light italic">
                {result}
              </div>
              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="text-xs text-stone-400 mb-4">Gefällt Ihnen dieser Vorschlag? Lassen Sie uns daraus Realität machen.</p>
                <a href="#kontakt" className="text-amber-300 font-bold text-sm uppercase tracking-wider hover:text-white transition-colors">
                  Jetzt Angebot anfordern →
                </a>
              </div>
            </div>
          ) : (
            <div className="border-2 border-dashed border-emerald-800/30 rounded-3xl p-12 text-center">
              <div className="mx-auto w-12 h-12 bg-emerald-900 rounded-full flex items-center justify-center mb-4">
                <Sparkles className="text-emerald-700" size={20} />
              </div>
              <p className="text-stone-500 text-sm">Füllen Sie das Formular aus, um einen Vorschlag zu erhalten.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AICateringAssistant;
