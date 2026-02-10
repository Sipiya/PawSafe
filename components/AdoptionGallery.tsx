
import React, { useState } from 'react';
import { Pet, PetType, AdoptionStatus } from '../types';

interface Props {
  pets: Pet[];
}

const PetModal: React.FC<{ pet: Pet; onClose: () => void }> = ({ pet, onClose }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative bg-white w-full max-w-4xl rounded-[2rem] overflow-hidden shadow-2xl flex flex-col md:flex-row animate-fade-in">
        <button onClick={onClose} className="absolute top-6 right-6 z-10 w-12 h-12 bg-white/20 backdrop-blur-md hover:bg-white/40 rounded-full flex items-center justify-center text-white transition">
          ✕
        </button>
        <div className="md:w-1/2 h-80 md:h-auto relative">
          <img src={pet.image} alt={pet.name} className="w-full h-full object-cover" />
          <div className="absolute bottom-6 left-6 flex gap-2">
            <span className="bg-emerald-600 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
              {pet.status}
            </span>
          </div>
        </div>
        <div className="md:w-1/2 p-10 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-end mb-4">
              <h2 className="text-4xl font-bold">{pet.name}</h2>
              <span className="text-emerald-600 font-bold">{pet.age} • {pet.breed}</span>
            </div>
            <div className="h-1 w-20 bg-emerald-500 mb-8 rounded-full"></div>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              {pet.description} Meet {pet.name}, a gentle soul looking for a dedicated companion. Fully vaccinated and house-trained. {pet.name} enjoys long walks, quiet naps, and plenty of belly rubs.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <span className="text-xs uppercase tracking-widest text-slate-400 font-bold block mb-1">Health</span>
                <span className="font-bold text-slate-900">Vaccinated</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <span className="text-xs uppercase tracking-widest text-slate-400 font-bold block mb-1">Temperament</span>
                <span className="font-bold text-slate-900">Friendly</span>
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            <button className="flex-1 bg-emerald-600 text-white py-4 rounded-2xl font-bold hover:bg-emerald-700 transition shadow-xl shadow-emerald-600/20">
              Apply for Adoption
            </button>
            <button className="px-6 bg-slate-100 text-slate-600 py-4 rounded-2xl font-bold hover:bg-slate-200 transition">
              Share
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const AdoptionGallery: React.FC<Props> = ({ pets }) => {
  const [filter, setFilter] = useState<PetType | 'All'>('All');
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);

  const filteredPets = filter === 'All' ? pets : pets.filter(p => p.type === filter);

  return (
    <div>
      <div className="flex justify-center gap-4 mb-12">
        {['All', PetType.Dog, PetType.Cat].map(t => (
          <button 
            key={t}
            onClick={() => setFilter(t as any)}
            className={`px-8 py-3 rounded-full font-bold transition-all duration-300 ${filter === t ? 'bg-emerald-600 text-white shadow-lg transform scale-105' : 'bg-white text-slate-600 hover:bg-slate-100'}`}
          >
            {t === 'All' ? 'All Pals' : t + 's'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredPets.map(pet => (
          <div 
            key={pet.id} 
            onClick={() => setSelectedPet(pet)}
            className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group cursor-pointer transform hover:-translate-y-2"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <img 
                src={pet.image} 
                alt={pet.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-emerald-700 shadow-md">
                {pet.age}
              </div>
              <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <div className="bg-white/20 backdrop-blur-md border border-white/30 text-white text-center py-2 rounded-xl text-xs font-bold uppercase tracking-widest">
                  Quick View
                </div>
              </div>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-2xl font-bold group-hover:text-emerald-600 transition-colors">{pet.name}</h3>
                <span className="text-xs bg-slate-100 px-2 py-1 rounded text-slate-500">{pet.breed}</span>
              </div>
              <p className="text-slate-500 text-sm mb-6 line-clamp-2">{pet.description}</p>
              <div className="flex items-center text-emerald-600 font-bold text-sm">
                View Profile <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      {filteredPets.length === 0 && (
        <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200">
          <div className="text-4xl mb-4">😿</div>
          <h3 className="text-xl font-bold text-slate-400">No companions match this filter right now.</h3>
          <p className="text-slate-300">Check back later or try a different filter.</p>
        </div>
      )}

      {selectedPet && <PetModal pet={selectedPet} onClose={() => setSelectedPet(null)} />}
    </div>
  );
};

export default AdoptionGallery;
