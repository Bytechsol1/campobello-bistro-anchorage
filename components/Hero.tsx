import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">

      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0 bg-black">
        <div className="absolute inset-0 opacity-60 z-10 bg-gradient-to-b from-black/40 via-transparent to-[#1a1a1a]"></div>
        <img
          src="https://images.unsplash.com/photo-1592861956120-e524fc739696?q=80&w=2670&auto=format&fit=crop"
          className="w-full h-full object-cover animate-ken-burns opacity-80"
          alt="Atmospheric Dining"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center max-w-4xl px-6">
        <span className="block text-[#c5a059] text-[10px] md:text-xs uppercase tracking-[0.5em] font-medium mb-8 animate-fade-slow">
          Anchorage, Alaska
        </span>

        <h1 className="text-6xl md:text-9xl font-serif text-[#f2f0e9] italic leading-none mb-10 animate-float">
          CampoBello
        </h1>

        <p className="text-[#f2f0e9]/80 text-lg md:text-xl font-light leading-relaxed max-w-xl mx-auto mb-16 animate-fade-slow" style={{ animationDelay: '0.5s' }}>
          An intimate escape where Mediterranean soul meets the wild spirit of the North.
        </p>

        <a
          href="#menu"
          className="inline-block border border-[#f2f0e9]/30 px-12 py-4 rounded-full text-[10px] uppercase tracking-[0.3em] text-[#f2f0e9] hover:bg-[#f2f0e9] hover:text-[#1a1a1a] transition-all duration-700 animate-fade-slow"
          style={{ animationDelay: '1s' }}
        >
          Explore the Menu
        </a>
      </div>

      {/* Bottom Fade */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#1a1a1a] to-transparent z-10"></div>
    </section>
  );
};

export default Hero;
