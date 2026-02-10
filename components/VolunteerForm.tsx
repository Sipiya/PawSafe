
import React, { useState } from 'react';

const VolunteerForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-emerald-50 border border-emerald-100 p-12 rounded-3xl text-center">
        <div className="text-5xl mb-6">🎉</div>
        <h3 className="text-2xl font-bold text-emerald-900 mb-4">Application Received!</h3>
        <p className="text-emerald-700">Thank you for stepping up. Our volunteer coordinator will reach out to you within 48 hours.</p>
        <button onClick={() => setSubmitted(false)} className="mt-8 text-emerald-600 font-bold underline">Submit another application</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-slate-50 border border-slate-200 p-8 rounded-3xl shadow-sm">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Full Name</label>
          <input required type="text" className="w-full bg-white border border-slate-200 p-4 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition" placeholder="John Doe" />
        </div>
        <div>
          <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Email Address</label>
          <input required type="email" className="w-full bg-white border border-slate-200 p-4 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition" placeholder="john@example.com" />
        </div>
      </div>
      
      <div className="mb-6">
        <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Interest Area</label>
        <select required className="w-full bg-white border border-slate-200 p-4 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition appearance-none">
          <option value="">Select a role</option>
          <option>Foster Care (Short-term)</option>
          <option>Rescue Support & Transport</option>
          <option>Social Media & Photography</option>
          <option>Shelter Maintenance</option>
        </select>
      </div>

      <div className="mb-8">
        <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Why do you want to join?</label>
        <textarea required className="w-full bg-white border border-slate-200 p-4 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none transition h-32" placeholder="Tell us a bit about your motivation..."></textarea>
      </div>

      <button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-5 rounded-2xl font-bold text-lg shadow-xl shadow-emerald-600/20 transition-all transform active:scale-95">
        Apply to Volunteer
      </button>
      
      <p className="text-center mt-6 text-xs text-slate-400">
        By submitting, you agree to our <a href="#" className="underline">Terms of Service</a> and privacy policy.
      </p>
    </form>
  );
};

export default VolunteerForm;
