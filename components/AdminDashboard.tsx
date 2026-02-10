
import React, { useState } from 'react';
import { Pet, Program, SuccessStory, UrgentCase, ImpactStats, PetType, AdoptionStatus } from '../types';

interface Props {
  onClose: () => void;
  pets: Pet[];
  setPets: React.Dispatch<React.SetStateAction<Pet[]>>;
  programs: Program[];
  setPrograms: React.Dispatch<React.SetStateAction<Program[]>>;
  stories: SuccessStory[];
  setStories: React.Dispatch<React.SetStateAction<SuccessStory[]>>;
  urgentCases: UrgentCase[];
  setUrgentCases: React.Dispatch<React.SetStateAction<UrgentCase[]>>;
  impact: ImpactStats;
  setImpact: React.Dispatch<React.SetStateAction<ImpactStats>>;
}

const AdminDashboard: React.FC<Props> = ({ onClose, pets, setPets, impact, setImpact, stories, setStories, urgentCases, setUrgentCases }) => {
  const [activeTab, setActiveTab] = useState<'Impact' | 'Adoptions' | 'Stories' | 'Urgent'>('Impact');

  const updateImpact = (field: keyof ImpactStats, value: number) => {
    setImpact(prev => ({ ...prev, [field]: value }));
  };

  const addPet = () => {
    const newPet: Pet = {
      id: Date.now().toString(),
      name: 'New Rescue',
      type: PetType.Dog,
      age: 'Puppy',
      breed: 'Indie',
      image: 'https://picsum.photos/400/500',
      status: AdoptionStatus.Available,
      description: 'Newly rescued pet waiting for a home.'
    };
    setPets([newPet, ...pets]);
  };

  const deletePet = (id: string) => {
    setPets(pets.filter(p => p.id !== id));
  };

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900 flex flex-col h-screen text-slate-200">
      {/* Sidebar / Header */}
      <header className="bg-slate-800 border-b border-slate-700 p-6 flex justify-between items-center shadow-2xl">
        <div className="flex items-center gap-4">
          <span className="text-2xl">⚙️</span>
          <div>
            <h1 className="text-xl font-bold text-white">NGO Admin Center</h1>
            <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">PawSafe Foundation CMS</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="bg-slate-700 hover:bg-red-900/40 text-slate-300 hover:text-white px-6 py-2 rounded-full border border-slate-600 transition"
        >
          Exit Admin Mode
        </button>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Navigation Sidebar */}
        <aside className="w-64 bg-slate-800/50 border-r border-slate-700 p-4 space-y-2">
          {['Impact', 'Adoptions', 'Stories', 'Urgent'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`w-full text-left px-6 py-4 rounded-xl font-bold transition flex items-center justify-between ${activeTab === tab ? 'bg-emerald-600 text-white shadow-lg' : 'hover:bg-slate-700/50 text-slate-400'}`}
            >
              {tab}
              {activeTab === tab && <span className="text-sm">●</span>}
            </button>
          ))}
        </aside>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-12 bg-slate-900">
          {activeTab === 'Impact' && (
            <div className="max-w-3xl">
              <h2 className="text-3xl font-bold mb-8 text-white">Live Impact Counters</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {Object.entries(impact).map(([key, val]) => (
                  <div key={key} className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
                    <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-3">{key.replace(/([A-Z])/g, ' $1')}</label>
                    <input 
                      type="number" 
                      value={val} 
                      onChange={(e) => updateImpact(key as any, parseInt(e.target.value) || 0)}
                      className="w-full bg-slate-900 border border-slate-700 p-4 rounded-xl text-emerald-400 font-black text-2xl outline-none focus:border-emerald-500 transition"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'Adoptions' && (
            <div>
              <div className="flex justify-between items-center mb-12">
                <h2 className="text-3xl font-bold text-white">Pet Listings</h2>
                <button onClick={addPet} className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-xl font-bold shadow-lg transition">
                  + Add New Pet
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-4 gap-6">
                {pets.map(pet => (
                  <div key={pet.id} className="bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 group relative">
                    <img src={pet.image} className="w-full aspect-square object-cover" />
                    <div className="p-4">
                      <h4 className="font-bold text-lg mb-1">{pet.name}</h4>
                      <p className="text-xs text-slate-500 mb-4">{pet.breed} • {pet.age}</p>
                      <button 
                        onClick={() => deletePet(pet.id)}
                        className="w-full py-2 bg-red-900/20 text-red-500 border border-red-900/30 rounded-lg text-xs font-bold hover:bg-red-500 hover:text-white transition"
                      >
                        Delete Record
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'Stories' && (
            <div className="text-center py-20 bg-slate-800/50 rounded-3xl border-2 border-dashed border-slate-700">
              <span className="text-4xl mb-4 block">📖</span>
              <h3 className="text-xl font-bold text-slate-500">Story Editor - Coming Soon</h3>
              <p className="text-slate-600">This feature is part of the Premium NGO Package.</p>
            </div>
          )}

          {activeTab === 'Urgent' && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-white mb-8">Urgent Fundraising Cases</h2>
              {urgentCases.map(item => (
                <div key={item.id} className="bg-slate-800 p-8 rounded-3xl border border-slate-700 flex flex-col md:flex-row gap-8 items-center">
                  <img src={item.image} className="w-32 h-32 rounded-2xl object-cover" />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <div className="flex gap-4">
                      <div className="flex-1">
                        <label className="text-[10px] text-slate-500 uppercase font-bold tracking-widest block mb-1">Raised</label>
                        <input type="number" value={item.raised} className="w-full bg-slate-900 border border-slate-700 p-3 rounded-lg text-emerald-500" />
                      </div>
                      <div className="flex-1">
                        <label className="text-[10px] text-slate-500 uppercase font-bold tracking-widest block mb-1">Target</label>
                        <input type="number" value={item.target} className="w-full bg-slate-900 border border-slate-700 p-3 rounded-lg text-slate-300" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
