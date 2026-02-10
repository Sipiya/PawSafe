
import React from 'react';
import { Program } from '../types';

interface Props {
  programs: Program[];
}

const ProgramsSection: React.FC<Props> = ({ programs }) => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold mb-4">Rescue Programs</h2>
            <p className="text-slate-500 text-lg">Our comprehensive approach to animal welfare ensures no animal is left behind, from the moment of rescue to their final adoption.</p>
          </div>
          <button className="bg-slate-100 text-slate-900 px-8 py-4 rounded-full font-bold hover:bg-slate-200 transition">
            Learn About Our Process
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program) => (
            <div key={program.id} className="p-8 rounded-3xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-2xl hover:border-emerald-100 transition-all duration-300 group">
              <div className="text-5xl mb-6 group-hover:scale-110 transition-transform duration-300 inline-block">
                {program.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 group-hover:text-emerald-600 transition-colors">{program.title}</h3>
              <p className="text-slate-500 leading-relaxed text-sm">
                {program.description}
              </p>
              <div className="mt-8 pt-6 border-t border-slate-200 flex items-center gap-2 text-emerald-600 font-bold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                View Impact <span>→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProgramsSection;
