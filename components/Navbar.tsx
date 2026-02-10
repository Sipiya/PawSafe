
import React, { useState, useEffect } from 'react';

interface NavbarProps {
  onAdminClick: () => void;
  onDonateClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onAdminClick, onDonateClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white text-2xl">🐾</div>
          <span className={`text-2xl font-black tracking-tight transition-colors duration-300 ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
            PawSafe <span className="text-emerald-600 font-serif italic">Foundation</span>
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 font-medium">
          {['Impact', 'Mission', 'Adopt', 'Volunteer'].map(item => (
            <button 
              key={item} 
              onClick={() => scrollTo(item.toLowerCase())} 
              className={`${isScrolled ? 'text-slate-600' : 'text-slate-200'} hover:text-emerald-500 transition-colors`}
            >
              {item}
            </button>
          ))}
          <button onClick={onAdminClick} className="text-slate-400 hover:text-emerald-500 text-xs uppercase tracking-widest font-bold">Admin</button>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => scrollTo('volunteer')}
            className="hidden sm:block text-sm font-bold uppercase tracking-wider text-emerald-600 hover:text-emerald-700 transition"
          >
            Join Us
          </button>
          <button 
            onClick={onDonateClick}
            className="bg-emerald-600 text-white px-6 py-2.5 rounded-full font-bold hover:bg-emerald-700 transition shadow-lg shadow-emerald-600/20 transform hover:scale-105 active:scale-95"
          >
            Donate
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
