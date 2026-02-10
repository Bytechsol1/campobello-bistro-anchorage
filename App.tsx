
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import AIPairing from './components/AIPairing';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#f2f0e9] selection:bg-[#c5a059] selection:text-black">
      <div className="grain-overlay"></div>
      <Navbar />

      <main>
        <Hero />

        {/* Cinematic Intro */}
        <section className="py-32 px-8 bg-[#1a1a1a]" id="about">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <h3 className="text-4xl md:text-6xl font-serif text-[#f2f0e9] italic leading-tight">The Soul of<br />the North</h3>
            <div className="w-[1px] h-24 bg-[#c5a059] mx-auto opacity-50"></div>
            <p className="text-lg md:text-xl font-light leading-relaxed text-[#f2f0e9]/70 font-serif antialiased">
              "We don't just serve food; we curate moments. A warm hearth in the Alaskan wild, where the rustic charm of old Italy meets the pristine ingredients of the Pacific."
            </p>
          </div>
        </section>

        <MenuSection />

        <AIPairing />

        <LocationSection />
      </main>

      <Footer />
    </div>
  );
};

export default App;
