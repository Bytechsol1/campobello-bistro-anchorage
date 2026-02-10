import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-8 left-0 right-0 z-50 transition-all duration-700 pointer-events-none flex justify-center`}>
      <div className={`pointer-events-auto transition-all duration-700 ${isScrolled ? 'bg-[#1a1a1a]/80 backdrop-blur-md px-12 py-4 rounded-full shadow-2xl' : 'bg-transparent px-0 py-4'}`}>
        <div className="flex items-center gap-16 md:gap-24 text-xs font-bold uppercase tracking-[0.25em] text-[#f2f0e9]/90">
          <a href="#menu" className="hover:text-[#c5a059] transition-colors relative group">
            Menu
            <span className="absolute -bottom-2 left-1/2 w-0 h-[1px] bg-[#c5a059] group-hover:w-full group-hover:left-0 transition-all duration-300"></span>
          </a>

          <a href="#" className="font-serif text-2xl normal-case tracking-normal italic text-[#f2f0e9]">
            CampoBello
          </a>

          <a href="#location" className="hover:text-[#c5a059] transition-colors relative group">
            Visit
            <span className="absolute -bottom-2 left-1/2 w-0 h-[1px] bg-[#c5a059] group-hover:w-full group-hover:left-0 transition-all duration-300"></span>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
