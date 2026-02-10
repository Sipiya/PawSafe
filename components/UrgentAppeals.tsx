
import React from 'react';
import { UrgentCase } from '../types';

interface Props {
  cases: UrgentCase[];
  onDonate: (val: boolean) => void;
}

const UrgentAppeals: React.FC<Props> = ({ cases, onDonate }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      {cases.map(item => {
        const progress = (item.raised / item.target) * 100;
        return (
          <div key={item.id} className="bg-slate-50 rounded-[2.5rem] overflow-hidden flex flex-col lg:flex-row border border-slate-100 hover:border-emerald-200 transition-all duration-500 shadow-sm hover:shadow-2xl group">
            <div className="lg:w-2/5 h-64 lg:h-auto relative overflow-hidden">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent lg:hidden"></div>
            </div>
            <div className="lg:w-3/5 p-10 flex flex-col justify-between">
              <div>
                <div className="inline-block px-3 py-1 bg-red-100 text-red-600 text-[10px] font-black uppercase tracking-widest rounded-full mb-4 animate-pulse">Urgent Help Needed</div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-emerald-600 transition-colors">{item.title}</h3>
                <p className="text-slate-500 text-sm mb-6 leading-relaxed">{item.description}</p>
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-end text-sm">
                  <div>
                    <span className="text-emerald-600 font-bold text-lg">₹{item.raised.toLocaleString()}</span>
                    <span className="text-slate-400"> raised of ₹{item.target.toLocaleString()}</span>
                  </div>
                  <span className="font-bold text-slate-900">{Math.round(progress)}%</span>
                </div>
                
                <div className="h-3 w-full bg-slate-200 rounded-full overflow-hidden shadow-inner">
                  <div 
                    className="h-full bg-emerald-500 transition-all duration-1000 ease-out" 
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={() => onDonate(true)}
                    className="flex-1 bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition transform hover:scale-105 active:scale-95 shadow-lg"
                  >
                    Donate
                  </button>
                  <button className="px-5 py-4 border border-slate-200 rounded-2xl text-slate-600 hover:bg-white hover:border-emerald-200 transition">
                    Share
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default UrgentAppeals;
