import React from 'react';
import { Navigation } from 'lucide-react';

const LocationSection: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center" id="location">

      {/* Immersive Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2670&auto=format&fit=crop"
          className="w-full h-full object-cover grayscale-[20%]"
          alt="Venue Atmosphere"
        />
      </div>

      {/* Floating Glass Card */}
      <div className="relative z-20 bg-black/30 backdrop-blur-md border border-white/10 p-12 md:p-20 max-w-2xl text-center text-[#f2f0e9] shadow-2xl">
        <span className="block text-xs uppercase tracking-[0.4em] mb-6 text-[#c5a059]">Join Us</span>
        <h2 className="text-5xl md:text-7xl font-serif italic mb-10">Midtown Anchorage</h2>

        <div className="space-y-8 font-light text-lg mb-12">
          <p className="leading-relaxed">
            601 W 36th Ave<br />
            Anchorage, AK 99503
          </p>
          <div className="w-12 h-[1px] bg-white/20 mx-auto"></div>
          <p className="font-serif italic text-2xl">
            (907) 563-2040
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-6 justify-center">
          <a
            href="https://www.google.com/maps/search/?api=1&query=601+W+36th+Ave+Anchorage+AK+99503"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#c5a059] text-[#1a1a1a] px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-[#f2f0e9] transition-colors"
          >
            Get Directions
          </a>
          <button className="border border-white/30 text-white px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors">
            Reservations
          </button>
        </div>
      </div>

    </section>
  );
};

export default LocationSection;
