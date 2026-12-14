import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { CAMPUS_INFO } from '../data/mockData';

function AnimatedNumber({ target, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(target);
      return;
    }

    const duration = 1100;
    const start = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(target * eased));
      if (progress < 1) frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {val.toLocaleString()}
      {suffix}
    </span>
  );
}

export function StatsCounter({ liveEventCount }) {
  const metrics = [
    {
      index: '01',
      value: liveEventCount || CAMPUS_INFO.stats.eventsThisSemester,
      suffix: '+',
      label: 'Campus Events',
      sub: 'Across 6 tracks this semester',
      accent: 'text-vermilion',
    },
    {
      index: '02',
      value: CAMPUS_INFO.stats.activeStudents,
      suffix: '',
      label: 'Active Students',
      sub: 'Verified VIT Bengaluru IDs',
      accent: 'text-ink',
    },
    {
      index: '03',
      value: CAMPUS_INFO.stats.activeClubs,
      suffix: '',
      label: 'Student Societies',
      sub: 'Tech, cultural, sport & press',
      accent: 'text-forest',
    },
    {
      index: '04',
      value: CAMPUS_INFO.stats.annualFootfall,
      suffix: '+',
      label: 'Annual Footfall',
      sub: 'Passes scanned at campus gates',
      accent: 'text-vermilion',
    },
  ];

  return (
    <section className="border-y-2 border-ink bg-paper-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y-2 lg:divide-y-0 lg:divide-x-2 divide-ink">
          {metrics.map((m) => (
            <div key={m.index} className="py-8 px-4 sm:px-6 flex flex-col justify-between gap-3">
              <div className="font-mono text-[11px] font-bold tracking-widest text-ink-muted uppercase">
                {m.index} // METRIC
              </div>
              <div className={`font-display font-extrabold text-4xl sm:text-5xl tracking-tight leading-none ${m.accent}`}>
                <AnimatedNumber target={m.value} suffix={m.suffix} />
              </div>
              <div>
                <div className="font-mono text-xs font-bold uppercase text-ink">{m.label}</div>
                <div className="font-body text-xs text-ink-muted mt-0.5">{m.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
