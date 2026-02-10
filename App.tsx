
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ImpactStatsSection from './components/ImpactStats';
import ProgramsSection from './components/ProgramsSection';
import SuccessStories from './components/SuccessStories';
import Testimonials from './components/Testimonials';
import UrgentAppeals from './components/UrgentAppeals';
import AdoptionGallery from './components/AdoptionGallery';
import VolunteerForm from './components/VolunteerForm';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import AdminDashboard from './components/AdminDashboard';
import { INITIAL_PETS, INITIAL_PROGRAMS, INITIAL_SUCCESS_STORIES, INITIAL_URGENT_CASES, DONATION_TIERS } from './constants';
import { Pet, Program, SuccessStory, UrgentCase, ImpactStats } from './types';

const DonationModal: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [selectedTier, setSelectedTier] = useState<number | null>(999);
  const [customAmount, setCustomAmount] = useState('');
  const [step, setStep] = useState(1);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-lg" onClick={onClose}></div>
      <div className="relative bg-white w-full max-w-xl rounded-[2.5rem] overflow-hidden shadow-2xl animate-fade-in p-10">
        <button onClick={onClose} className="absolute top-8 right-8 text-slate-400 hover:text-slate-900 transition">✕</button>
        
        {step === 1 ? (
          <>
            <h2 className="text-3xl font-bold mb-2">Every bit helps.</h2>
            <p className="text-slate-500 mb-8">Choose an amount to support our rescue missions.</p>
            
            <div className="space-y-4 mb-8">
              {DONATION_TIERS.map(tier => (
                <button 
                  key={tier.amount}
                  onClick={() => { setSelectedTier(tier.amount); setCustomAmount(''); }}
                  className={`w-full p-6 rounded-2xl border-2 text-left transition-all duration-300 ${selectedTier === tier.amount ? 'border-emerald-500 bg-emerald-50 shadow-md' : 'border-slate-100 hover:border-emerald-200'}`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-black text-xl text-slate-900">₹{tier.amount}</span>
                    <span className="text-emerald-600 font-bold uppercase tracking-widest text-xs">{tier.label}</span>
                  </div>
                  <p className="text-slate-500 text-sm">{tier.desc}</p>
                </button>
              ))}
              <div className={`w-full p-6 rounded-2xl border-2 text-left transition-all duration-300 ${customAmount ? 'border-emerald-500 bg-emerald-50 shadow-md' : 'border-slate-100'}`}>
                <span className="text-xs uppercase tracking-widest text-slate-400 font-bold block mb-2">Custom Amount</span>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold">₹</span>
                  <input 
                    type="number" 
                    placeholder="Enter amount..." 
                    value={customAmount}
                    onChange={(e) => { setCustomAmount(e.target.value); setSelectedTier(null); }}
                    className="bg-transparent text-xl font-bold w-full outline-none"
                  />
                </div>
              </div>
            </div>
            
            <button 
              onClick={() => setStep(2)}
              disabled={!selectedTier && !customAmount}
              className="w-full bg-emerald-600 text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-emerald-600/20 hover:bg-emerald-700 transition disabled:opacity-50"
            >
              Continue to Payment
            </button>
          </>
        ) : (
          <div className="text-center py-10">
            <div className="text-6xl mb-6">🐾</div>
            <h2 className="text-3xl font-bold mb-4 text-emerald-900">You're a Hero!</h2>
            <p className="text-slate-600 mb-10 leading-relaxed">
              Your donation of <span className="font-bold text-slate-900">₹{selectedTier || customAmount}</span> is being processed. This amount will directly fund life-saving care for animals in distress.
            </p>
            <button 
              onClick={onClose}
              className="bg-emerald-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-emerald-700 transition"
            >
              Return Home
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [isAdmin, setIsAdmin] = useState(false);
  const [isDonating, setIsDonating] = useState(false);
  const [pets, setPets] = useState<Pet[]>(INITIAL_PETS);
  const [programs, setPrograms] = useState<Program[]>(INITIAL_PROGRAMS);
  const [stories, setStories] = useState<SuccessStory[]>(INITIAL_SUCCESS_STORIES);
  const [urgentCases, setUrgentCases] = useState<UrgentCase[]>(INITIAL_URGENT_CASES);
  const [impact, setImpact] = useState<ImpactStats>({
    dogsRescued: 5247,
    catsFostered: 3892,
    spayNeuter: 12000,
    mealsServed: 150000,
    surgeries: 4500
  });

  const toggleAdmin = () => setIsAdmin(!isAdmin);

  if (isAdmin) {
    return (
      <AdminDashboard 
        onClose={toggleAdmin}
        pets={pets} setPets={setPets}
        programs={programs} setPrograms={setPrograms}
        stories={stories} setStories={setStories}
        urgentCases={urgentCases} setUrgentCases={setUrgentCases}
        impact={impact} setImpact={setImpact}
      />
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar onAdminClick={toggleAdmin} onDonateClick={() => setIsDonating(true)} />
      <main>
        <Hero onDonateClick={() => setIsDonating(true)} />
        <section id="impact" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-4">Our Real-Time Impact</h2>
            <p className="text-center text-slate-500 max-w-2xl mx-auto mb-16">
              Every donation and every volunteer hour translates into lives saved. Here is what we have achieved together.
            </p>
            <ImpactStatsSection stats={impact} />
          </div>
        </section>

        <section id="mission" className="py-20 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <span className="text-emerald-600 font-bold tracking-widest uppercase text-sm">Our Mission</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-8 leading-tight">
              Ending animal cruelty through <span className="text-emerald-600">rescue, rehabilitation & adoption.</span>
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed">
              PawSafe Foundation is dedicated to creating a world where every animal is treated with dignity and compassion. From our 24/7 rescue fleet to our state-of-the-art medical facility, we provide a second chance at life for those who cannot speak for themselves.
            </p>
          </div>
        </section>

        <ProgramsSection programs={programs} />
        
        <SuccessStories stories={stories} />

        <section id="urgent" className="py-20 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-4xl font-bold">Urgent Appeals</h2>
                <p className="text-slate-500 mt-2">These innocent lives need your help right now.</p>
              </div>
              <button 
                onClick={() => setIsDonating(true)}
                className="hidden md:block bg-slate-900 text-white px-6 py-3 rounded-full hover:bg-slate-800 transition shadow-lg"
              >
                View All Appeals
              </button>
            </div>
            <UrgentAppeals cases={urgentCases} onDonate={setIsDonating} />
          </div>
        </section>

        <section id="adopt" className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Adopt a New Best Friend</h2>
              <p className="text-slate-500">Find your forever companion among our loving rescues.</p>
            </div>
            <AdoptionGallery pets={pets} />
          </div>
        </section>

        <section id="volunteer" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-16 items-center">
            <div className="flex-1">
              <h2 className="text-4xl font-bold mb-6">Become a Guardian</h2>
              <p className="text-slate-600 mb-8 text-lg">
                Whether you have an hour a week or can open your home for fostering, we need your help. Join our family of 2,000+ volunteers.
              </p>
              <div className="space-y-4">
                {['Foster Care', 'Transport Help', 'Social Media', 'Event Support'].map(type => (
                  <div key={type} className="flex items-center gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100 hover:border-emerald-200 transition cursor-default">
                    <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 font-bold">✓</div>
                    <span className="font-semibold">{type}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex-1 w-full">
              <VolunteerForm />
            </div>
          </div>
        </section>

        <Testimonials />
        
        <FAQSection />

        <section className="bg-emerald-600 py-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 pointer-events-none flex flex-wrap gap-20 p-20 justify-center">
             {Array.from({length: 20}).map((_, i) => <span key={i} className="text-6xl">🐾</span>)}
          </div>
          <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Ready to make a difference?</h2>
            <p className="text-emerald-50 text-xl mb-12">Just ₹500 can provide meals for 10 dogs for a day. Your small gesture is their whole world.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => setIsDonating(true)}
                className="bg-white text-emerald-700 px-10 py-5 rounded-full text-xl font-bold hover:bg-emerald-50 transition shadow-2xl transform hover:scale-105"
              >
                Donate Now
              </button>
              <button 
                onClick={() => document.getElementById('adopt')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-emerald-700 text-white px-10 py-5 rounded-full text-xl font-bold hover:bg-emerald-800 transition border border-emerald-500 transform hover:scale-105"
              >
                Sponsor a Pet
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <DonationModal isOpen={isDonating} onClose={() => setIsDonating(false)} />
    </div>
  );
};

export default App;
