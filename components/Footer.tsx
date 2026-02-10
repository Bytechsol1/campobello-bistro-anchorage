
import React from 'react';
import { Instagram, Facebook, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#121212] text-white pt-32 pb-12 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-20 mb-32">

          <div className="max-w-sm space-y-10">
            <div className="flex flex-col">
              <span className="font-serif text-5xl italic">CampoBello</span>
              <span className="text-[10px] uppercase tracking-[0.8em] gold-text mt-3 font-black">Cuisine Perfecto</span>
            </div>
            <p className="text-white/40 font-light text-sm leading-loose">
              Dedicated to the culinary arts of the Mediterranean since 1996. Located in the heart of Midtown Anchorage.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-16 md:gap-32">
            <div className="space-y-6">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/30">Connect</h4>
              <ul className="space-y-4 font-light text-sm text-white/60">
                <li><a href="#" className="hover:text-gold transition-colors italic font-serif text-lg hover-lift inline-block">Instagram</a></li>
                <li><a href="#" className="hover:text-gold transition-colors italic font-serif text-lg hover-lift inline-block">Facebook</a></li>
                <li><a href="#" className="hover:text-gold transition-colors italic font-serif text-lg hover-lift inline-block">Email Us</a></li>
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-white/30">Explore</h4>
              <ul className="space-y-4 font-light text-sm text-white/60">
                <li><a href="#menu" className="hover:text-gold transition-colors hover:translate-x-2 inline-block transition-transform duration-300">The Menu</a></li>
                <li><a href="#about" className="hover:text-gold transition-colors hover:translate-x-2 inline-block transition-transform duration-300">Our Story</a></li>
                <li><a href="#location" className="hover:text-gold transition-colors hover:translate-x-2 inline-block transition-transform duration-300">Location</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[9px] font-bold uppercase tracking-[0.3em] text-white/20">
          <p>© 2024 CampoBello Bistro. All Rights Reserved.</p>
          <div className="flex gap-12">
            <a href="#" className="hover:text-gold">Privacy Policy</a>
            <a href="#" className="hover:text-white">Design by AI</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
