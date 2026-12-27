import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useCountUp } from '../hooks/useCountUp';

export default function StatCard({ item, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const counted = useCountUp(item.targetNumber || 0, isInView && item.isNumeric, 1400);

  const displayed = item.isNumeric
    ? `${counted}${item.suffix || ''}`
    : item.displayValue;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="relative bg-white rounded-xl p-6 sm:p-7 border border-emerald-950/10 shadow-corporate hover:border-brand-forest/40 transition-colors"
    >
      <div className="flex items-start justify-between gap-2 mb-3">
        <span className="inline-block w-8 h-1 rounded-full bg-brand-forest" aria-hidden="true" />
        <span className="text-[11px] font-bold uppercase tracking-widest text-brand-muted">
          0{index + 1}
        </span>
      </div>

      <div className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-extrabold tracking-tight text-brand-deep">
        {displayed}
      </div>

      <h3 className="mt-2 text-base font-bold text-brand-ink">{item.label}</h3>
      <p className="mt-1 text-xs sm:text-sm text-brand-muted">{item.sublabel}</p>
    </motion.div>
  );
}
