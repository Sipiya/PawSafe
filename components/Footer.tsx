
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center text-white text-2xl">🐾</div>
              <span className="text-2xl font-black tracking-tight text-white">
                PawSafe <span className="text-emerald-500 font-serif italic">Foundation</span>
              </span>
            </div>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Rescuing the abandoned, healing the broken, and finding homes for the forgotten. Join our community of animal guardians today.
            </p>
            <div className="flex gap-4">
              {['FB', 'IG', 'TW', 'YT'].map(social => (
                <a key={social} href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition">
                  {social}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Navigation</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li><a href="#" className="hover:text-emerald-400 transition">About Us</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition">Our Shelters</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition">Success Stories</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition">Impact Reports</a></li>
              <li><a href="#" className="hover:text-emerald-400 transition">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Rescue Centers</h4>
            <ul className="space-y-4 text-sm font-medium">
              <li className="flex gap-2 text-slate-400">
                <span className="text-emerald-500 font-bold">●</span> Downtown Medical Center
              </li>
              <li className="flex gap-2 text-slate-400">
                <span className="text-emerald-500 font-bold">●</span> North Valley Sanctuary
              </li>
              <li className="flex gap-2 text-slate-400">
                <span className="text-emerald-500 font-bold">●</span> Seaside Adoption Hub
              </li>
              <li className="mt-8">
                <div className="bg-red-950/30 border border-red-900/50 p-4 rounded-xl">
                  <span className="text-xs font-black text-red-400 uppercase tracking-widest block mb-1">Emergency Rescue Line</span>
                  <a href="tel:+1234567890" className="text-xl font-bold text-white hover:text-red-400 transition">+1 (800) RESCUE-NOW</a>
                </div>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Newsletter</h4>
            <p className="text-sm text-slate-400 mb-4">Get heartwarming rescue stories in your inbox every Sunday.</p>
            <form className="flex gap-2">
              <input type="email" placeholder="Your email" className="bg-slate-800 border border-slate-700 px-4 py-3 rounded-xl focus:ring-1 focus:ring-emerald-500 outline-none flex-1 text-sm" />
              <button className="bg-emerald-600 text-white px-4 py-3 rounded-xl hover:bg-emerald-700 transition">
                Go
              </button>
            </form>
            <div className="mt-8 flex flex-wrap gap-4 opacity-30 grayscale hover:grayscale-0 transition duration-500 cursor-default">
              <span className="text-xs font-bold border border-white px-2 py-1">VET-CERTIFIED</span>
              <span className="text-xs font-bold border border-white px-2 py-1">NGO-TRUST</span>
              <span className="text-xs font-bold border border-white px-2 py-1">ISO-2024</span>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-slate-500 uppercase font-bold tracking-widest">
            © 2024 PawSafe Foundation. All Rights Reserved. Registered NGO #123456.
          </p>
          <div className="flex gap-8 text-xs font-bold text-slate-500 uppercase tracking-widest">
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> 5,247 Dogs Saved</span>
            <span className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> 12K+ Vaccinated</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
