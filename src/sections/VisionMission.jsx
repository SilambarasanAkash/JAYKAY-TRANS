import { motion } from 'framer-motion';
import { CheckCircle2, Compass, Eye, Leaf } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { COMPANY_INFO, VISION_MISSION } from '../data/company';

export default function VisionMission() {
  return (
    <section id="vision-mission" className="py-20 sm:py-24 lg:py-28 bg-brand-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={VISION_MISSION.eyebrow}
          title={VISION_MISSION.heading}
          align="center"
          className="mb-12 sm:mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 rounded-2xl bg-brand-deep text-white p-7 sm:p-9 flex flex-col justify-between shadow-elevated relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-industrial-grid opacity-25 pointer-events-none" aria-hidden="true" />

            <div className="relative z-10">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-brand-lime text-brand-deep mb-6">
                <Eye className="w-6 h-6" aria-hidden="true" />
              </div>

              <span className="block text-xs font-bold uppercase tracking-[0.2em] text-brand-lime mb-2">
                Long-Term Direction
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                {VISION_MISSION.vision.title}
              </h3>

              <p className="mt-5 text-base sm:text-lg text-emerald-50/95 leading-relaxed font-medium">
                {VISION_MISSION.vision.statement}
              </p>
            </div>

            <div className="relative z-10 mt-8 pt-6 border-t border-white/15 flex items-center gap-3">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 text-brand-lime shrink-0">
                <Leaf className="w-4 h-4" aria-hidden="true" />
              </span>
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-brand-lime">
                  &ldquo;{COMPANY_INFO.slogan}&rdquo;
                </p>
                <p className="text-xs text-emerald-100/80">{COMPANY_INFO.supportingTagline}</p>
              </div>
            </div>
          </motion.div>

          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 rounded-2xl bg-white border border-emerald-950/10 p-7 sm:p-9 shadow-corporate flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-brand-surface border border-brand-forest/20 text-brand-forest">
                  <Compass className="w-6 h-6" aria-hidden="true" />
                </span>
                <div>
                  <span className="block text-xs font-bold uppercase tracking-[0.2em] text-brand-forest">
                    Operational Commitments
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-brand-ink">
                    {VISION_MISSION.mission.title}
                  </h3>
                </div>
              </div>

              <ul className="space-y-4">
                {VISION_MISSION.mission.items.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-start gap-4 rounded-xl bg-brand-surface/75 border border-emerald-950/5 p-4 hover:border-brand-forest/30 transition-colors"
                  >
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-brand-forest text-white text-xs font-bold shrink-0 mt-0.5">
                      0{idx + 1}
                    </span>
                    <span className="text-sm sm:text-base font-medium text-brand-ink leading-relaxed flex-1">
                      {item}
                    </span>
                    <CheckCircle2
                      className="w-5 h-5 text-brand-forest shrink-0 mt-0.5 hidden sm:block"
                      aria-hidden="true"
                    />
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
