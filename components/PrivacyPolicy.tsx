
import React from 'react';
import { X, ShieldCheck } from 'lucide-react';

interface PrivacyPolicyProps {
  onClose: () => void;
}

const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-stone-950/80 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative bg-white w-full max-w-4xl h-[85vh] rounded-[2rem] overflow-hidden flex flex-col shadow-2xl animate-in zoom-in-95 fade-in duration-300">
        <div className="p-8 border-b border-stone-100 flex justify-between items-center bg-white sticky top-0 z-10">
          <div className="flex items-center space-x-3">
            <ShieldCheck className="text-emerald-800" size={28} />
            <h2 className="text-2xl font-serif font-bold text-stone-900">Datenschutzerklärung (DSGVO)</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-stone-100 rounded-full transition-colors text-stone-400 hover:text-stone-900">
            <X size={28} />
          </button>
        </div>
        
        <div className="p-8 md:p-16 overflow-y-auto prose prose-stone max-w-none prose-sm md:prose-base">
          <section className="mb-12">
            <h3 className="text-xl font-bold text-stone-900 mb-6">1. Einleitung</h3>
            <p className="text-stone-600 leading-relaxed">
              Nachfolgend möchten wir Sie über die Art, den Umfang und den Zweck der Erhebung und Verwendung Ihrer personenbezogenen Daten auf unserer Website informieren. 
              Wir behandeln Ihre Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
            </p>
          </section>

          <section className="mb-12">
            <h3 className="text-xl font-bold text-stone-900 mb-6">2. Verantwortliche Stelle</h3>
            <div className="bg-stone-50 p-8 rounded-2xl border border-stone-100">
              <p className="font-bold text-stone-800 mb-2">Gourmet Art Partyservice & Catering</p>
              <p className="text-stone-600">
                Hauptstraße 52<br />
                65462 Ginsheim-Gustavsburg<br />
                Deutschland
              </p>
              <p className="mt-4 text-stone-600">
                <span className="font-semibold">Telefon:</span> 0176 - 43 45 44 44<br />
                <span className="font-semibold">E-Mail:</span> info@gourmet-art.de
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h3 className="text-xl font-bold text-stone-900 mb-6">3. Erhebung und Speicherung von Daten</h3>
            <h4 className="font-bold text-stone-800 mb-4">Server-Log-Files</h4>
            <p className="text-stone-600 mb-6">
              Der Provider der Seiten erhebt und speichert automatisch Informationen in sogenannten Server-Log-Files, die Ihr Browser automatisch an uns übermittelt. Dies sind: 
              Browsertyp, Betriebssystem, Referrer URL, Hostname des zugreifenden Rechners und Uhrzeit der Serveranfrage. Diese Daten sind nicht bestimmten Personen zuordbar.
            </p>
            <h4 className="font-bold text-stone-800 mb-4">Kontaktformular</h4>
            <p className="text-stone-600">
              Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
            </p>
          </section>

          <section className="mb-12">
            <h3 className="text-xl font-bold text-stone-900 mb-6">4. Ihre Rechte (Betroffenenrechte)</h3>
            <p className="text-stone-600 mb-4">Sie haben im Rahmen der geltenden gesetzlichen Bestimmungen jederzeit das Recht auf:</p>
            <ul className="list-disc pl-6 space-y-2 text-stone-600">
              <li>Unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten.</li>
              <li>Berichtigung, Sperrung oder Löschung dieser Daten.</li>
              <li>Einschränkung der Verarbeitung.</li>
              <li>Widerspruch gegen die Verarbeitung.</li>
              <li>Datenübertragbarkeit.</li>
            </ul>
          </section>

          <section className="mb-12 border-t border-stone-100 pt-12">
            <h3 className="text-xl font-bold text-stone-900 mb-6">5. Datensicherheit</h3>
            <p className="text-stone-600">
              Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte, wie zum Beispiel Anfragen, eine SSL-bzw. TLS-Verschlüsselung. 
              Eine verschlüsselte Verbindung erkennen Sie daran, dass die Adresszeile des Browsers von „http://“ auf „https://“ wechselt.
            </p>
          </section>

          <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100 text-sm text-stone-600 mb-8">
            <p className="font-semibold text-emerald-900 mb-2">Stand dieser Datenschutzerklärung</p>
            <p>August 2024. Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit sie stets den aktuellen rechtlichen Anforderungen entspricht.</p>
          </div>
        </div>
        
        <div className="p-8 border-t border-stone-100 bg-stone-50 flex justify-center md:justify-end">
          <button 
            onClick={onClose}
            className="w-full md:w-auto px-12 py-4 bg-stone-900 text-white font-bold rounded-2xl hover:bg-stone-800 transition-all shadow-xl active:scale-95"
          >
            Schließen
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
