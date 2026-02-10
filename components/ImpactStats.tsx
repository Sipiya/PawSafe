
import React, { useState, useEffect, useRef } from 'react';
import { ImpactStats } from '../types';

interface Props {
  stats: ImpactStats;
}

const CountUp: React.FC<{ end: number; duration?: number }> = ({ end, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );

    if (countRef.current) observer.observe(countRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [isVisible, end, duration]);

  return <span ref={countRef}>{count.toLocaleString()}</span>;
};

const ImpactStatsSection: React.FC<Props> = ({ stats }) => {
  const items = [
    { label: 'Dogs Rescued', value: stats.dogsRescued, icon: '🐕' },
    { label: 'Cats Fostered', value: stats.catsFostered, icon: '🐈' },
    { label: 'Spay/Neuter', value: stats.spayNeuter, icon: '💉' },
    { label: 'Meals Served', value: stats.mealsServed, icon: '🍱' },
    { label: 'Surgeries', value: stats.surgeries, icon: '⚕️' },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-5 gap-8">
      {items.map((item, idx) => (
        <div key={idx} className="bg-slate-50 p-8 rounded-3xl text-center border border-slate-100 hover:shadow-xl hover:bg-white hover:border-emerald-100 transition-all duration-300 transform hover:-translate-y-2 group">
          <div className="text-4xl mb-4 grayscale group-hover:grayscale-0 transition duration-300 transform group-hover:scale-110">
            {item.icon}
          </div>
          <div className="text-3xl font-black text-slate-900 mb-1">
            <CountUp end={item.value} />
            <span className="text-emerald-500">+</span>
          </div>
          <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">{item.label}</div>
        </div>
      ))}
    </div>
  );
};

export default ImpactStatsSection;
