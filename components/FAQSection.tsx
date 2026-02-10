
import React, { useState } from 'react';

const faqs = [
  {
    q: "Are my donations tax-deductible?",
    a: "Yes! All donations made to PawSafe Foundation are eligible for tax benefits under Section 80G. You will receive a receipt via email immediately after donating."
  },
  {
    q: "How can I visit the shelter?",
    a: "We welcome visitors from Tuesday to Sunday, 10 AM to 4 PM. Please schedule a visit via our WhatsApp line to ensure someone is available to guide you."
  },
  {
    q: "What is the adoption process?",
    a: "It starts with an application form, followed by a house check and an interaction session with the pet. We ensure every pet finds the right match for their personality."
  },
  {
    q: "Can I volunteer if I have no experience?",
    a: "Absolutely! We provide training for all new volunteers. Whether you're helping with cleaning, feeding, or social media, your time is invaluable."
  }
];

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Common Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-slate-100 rounded-2xl overflow-hidden shadow-sm">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full text-left p-6 flex justify-between items-center bg-slate-50 hover:bg-slate-100 transition"
              >
                <span className="font-bold text-slate-900">{faq.q}</span>
                <span className={`text-2xl transition-transform ${openIndex === i ? 'rotate-180' : ''}`}>▾</span>
              </button>
              {openIndex === i && (
                <div className="p-6 bg-white text-slate-600 leading-relaxed border-t border-slate-100">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
