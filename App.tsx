
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Menu from './components/Menu';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AICateringAssistant from './components/AICateringAssistant';
import PrivacyPolicy from './components/PrivacyPolicy';
import { SectionId } from './types';

const App: React.FC = () => {
  const [showPrivacy, setShowPrivacy] = useState(false);

  // Smooth scroll effect
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash) {
        const element = document.getElementById(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900 selection:bg-emerald-100">
      <Navbar />
      
      <main>
        <section id={SectionId.Home}>
          <Hero />
        </section>

        <section id={SectionId.About} className="py-20 md:py-32">
          <About />
        </section>

        <section id={SectionId.Services} className="py-20 bg-white">
          <Services />
        </section>

        <section id={SectionId.Menu} className="py-20 bg-stone-50">
          <Menu />
        </section>

        <section className="py-20 bg-emerald-950 text-white overflow-hidden relative">
          <AICateringAssistant />
        </section>

        <section id={SectionId.Contact} className="py-20 md:py-32 bg-white">
          <Contact />
        </section>
      </main>

      <Footer onPrivacyClick={() => setShowPrivacy(true)} />

      {showPrivacy && <PrivacyPolicy onClose={() => setShowPrivacy(false)} />}
    </div>
  );
};

export default App;
