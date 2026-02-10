
import React from 'react';

interface Props {
  onDonateClick: () => void;
}

const Hero: React.FC<Props> = ({ onDonateClick }) => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Background with video/image overlay placeholder */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/hero_dog/1920/1080" 
          alt="Happy rescued dog" 
          className="w-full h-full object-cover brightness-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 via-slate-900/40 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
        <div className="max-w-2xl text-white">
          <div className="inline-flex items-center gap-2 bg-emerald-600/20 border border-emerald-500/30 px-4 py-2 rounded-full text-emerald-300 font-bold text-sm mb-6 animate-fade-in">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            Emergency Rescue: Active 24/7
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 animate-fade-in" style={{ animationDelay: '0.1s' }}>
            A Voice for the <br /><span className="text-emerald-400 font-serif italic">Voiceless.</span>
          </h1>
          
          <p className="text-xl text-slate-200 mb-10 leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
            We are on a mission to rescue, rehabilitate, and rehome every animal in distress. Your small act of kindness can change a whole lifetime.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <button 
              onClick={onDonateClick}
              className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 rounded-full text-lg font-bold transition flex items-center justify-center gap-2 shadow-2xl shadow-emerald-600/40 transform hover:scale-105 active:scale-95"
            >
              Donate Now <span className="text-sm">❤️</span>
            </button>
            <button 
              onClick={() => document.getElementById('volunteer')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full text-lg font-bold transition transform hover:scale-105 active:scale-95"
            >
              Volunteer Today
            </button>
          </div>

          <div className="mt-16 flex items-center gap-8 opacity-80 animate-fade-in" style={{ animationDelay: '0.4s' }}>
            <div className="hover:text-emerald-400 transition cursor-default">
              <div className="text-2xl font-bold">15,000+</div>
              <div className="text-xs uppercase tracking-widest text-emerald-400 font-bold">Animals Helped</div>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div className="hover:text-emerald-400 transition cursor-default">
              <div className="text-2xl font-bold">2,000+</div>
              <div className="text-xs uppercase tracking-widest text-emerald-400 font-bold">Active Volunteers</div>
            </div>
            <div className="w-px h-10 bg-white/20"></div>
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <img key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 hover:z-10 hover:scale-110 transition cursor-pointer" src={`https://i.pravatar.cc/100?u=${i}`} alt="Supporter" />
              ))}
              <div className="w-10 h-10 rounded-full bg-emerald-500 border-2 border-slate-900 flex items-center justify-center text-[10px] font-bold">+12k</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer" onClick={() => document.getElementById('impact')?.scrollIntoView({ behavior: 'smooth' })}>
        <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition">
          ↓
        </div>
      </div>
    </section>
  );
};

export default Hero;
