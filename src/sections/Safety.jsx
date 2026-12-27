import { motion } from 'framer-motion';
import {
  ClipboardCheck,
  FileCheck2,
  Leaf,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { QUALITY_COMMITMENT, SAFETY_COMMITMENTS } from '../data/company';

const ICON_MAP = {
  ShieldCheck,
  Sparkles,
  FileCheck2,
  ClipboardCheck,
  Leaf,
};

export default function Safety() {
  return (
    <section id="safety" className="py-20 sm:py-24 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Intro + Quality Commitment */}
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Health, Safety & Environment"
              title="Committed to Safe and Responsible Operations"
              description="Every transport route and manpower deployment operates around disciplined safety, workplace hygiene, and municipal compliance."
            />

            <div className="mt-8 rounded-2xl bg-brand-surface border border-emerald-950/10 p-6 sm:p-7">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-forest mb-2.5">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Quality Commitment</span>
              </div>
              <p className="text-sm sm:text-base text-brand-ink leading-relaxed font-medium">
                {QUALITY_COMMITMENT}
              </p>
            </div>
          </div>

          {/* Right 5 Safety Cards */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {SAFETY_COMMITMENTS.map((item, idx) => {
              const Icon = ICON_MAP[item.iconName] || ShieldCheck;
              const isLastOdd = idx === SAFETY_COMMITMENTS.length - 1;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className={`${
                    isLastOdd ? 'sm:col-span-2' : ''
                  } rounded-2xl bg-white border border-emerald-950/10 p-6 shadow-corporate hover:border-brand-forest/40 transition-all`}
                >
                  <div className="flex items-start gap-4">
                    <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-brand-forest/10 text-brand-forest shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-base sm:text-lg font-extrabold text-brand-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-brand-muted leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
