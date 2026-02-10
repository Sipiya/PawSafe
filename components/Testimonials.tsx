
import React from 'react';
import { INITIAL_TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Kind Words from Our Community</h2>
          <p className="text-slate-500 max-w-xl mx-auto">Hear from the people who make our mission possible every single day.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {INITIAL_TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 relative group">
              <div className="absolute top-8 right-10 text-slate-100 group-hover:text-emerald-50 transition duration-500">
                <svg width="60" height="48" viewBox="0 0 60 48" fill="currentColor">
                  <path d="M13.5 48C5.5 48 0 42 0 33C0 19 9.5 5 21.5 0L25 5C17.5 9.5 13.5 17 13.5 25.5C13.5 28.5 15.5 30 18 30C21.5 30 25.5 33.5 25.5 38.5C25.5 44 20.5 48 13.5 48ZM48 48C40 48 34.5 42 34.5 33C34.5 19 44 5 56 0L59.5 5C52 9.5 48 17 48 25.5C48 28.5 50 30 52.5 30C56 30 60 33.5 60 38.5C60 44 55 48 48 48Z" />
                </svg>
              </div>
              
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <span key={i} className="text-amber-400 text-xl">★</span>
                ))}
              </div>

              <p className="text-xl text-slate-700 font-serif italic mb-8 relative z-10 leading-relaxed">
                "{t.text}"
              </p>

              <div className="flex items-center gap-4">
                <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full object-cover border-2 border-emerald-100" />
                <div>
                  <h4 className="font-bold text-slate-900">{t.name}</h4>
                  <p className="text-xs font-black uppercase tracking-widest text-emerald-600">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
