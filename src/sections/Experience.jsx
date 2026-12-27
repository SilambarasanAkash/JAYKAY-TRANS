import { motion } from 'framer-motion';
import {
  Anchor,
  Building2,
  Factory,
  MapPin,
  Milestone,
  TrainFront,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { EXPERIENCE_LOCATIONS } from '../data/services';

const ICON_MAP = {
  Factory,
  Anchor,
  TrainFront,
  Milestone,
  Building2,
};

export default function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-24 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <SectionHeading
            eyebrow="Our Work Experience & Track Record"
            title="Experience Across Essential Operations"
            description="Since 2009, JAYKAY TRANS has undertaken manpower supply and service assignments at important institutional and public-sector locations."
          />

          <div className="inline-flex items-center gap-2.5 self-start lg:self-end rounded-xl bg-brand-surface border border-emerald-950/10 px-4 py-3 text-xs sm:text-sm font-semibold text-brand-deep">
            <MapPin className="w-4 h-4 text-brand-forest shrink-0" aria-hidden="true" />
            <span>Stated Service Locations (Chennai &amp; Regional Assignments)</span>
          </div>
        </div>

        {/* Horizontal timeline accent on desktop */}
        <div className="hidden lg:flex items-center justify-between px-8 mb-6" aria-hidden="true">
          <div className="h-0.5 flex-1 bg-gradient-to-r from-brand-forest/20 via-brand-forest to-brand-forest/20 relative">
            <span className="absolute -top-1.5 left-0 w-3.5 h-3.5 rounded-full bg-brand-forest border-2 border-white shadow" />
            <span className="absolute -top-1.5 left-1/4 w-3.5 h-3.5 rounded-full bg-brand-forest border-2 border-white shadow" />
            <span className="absolute -top-1.5 left-1/2 w-3.5 h-3.5 rounded-full bg-brand-forest border-2 border-white shadow" />
            <span className="absolute -top-1.5 left-3/4 w-3.5 h-3.5 rounded-full bg-brand-forest border-2 border-white shadow" />
            <span className="absolute -top-1.5 right-0 w-3.5 h-3.5 rounded-full bg-brand-lime border-2 border-brand-deep shadow" />
          </div>
        </div>

        {/* 5 Stated Service Locations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {EXPERIENCE_LOCATIONS.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName] || Building2;
            const spanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className={`${spanClass} group relative bg-brand-surface rounded-2xl p-6 sm:p-7 border border-emerald-950/10 hover:bg-white hover:border-brand-forest/40 hover:shadow-corporate transition-all duration-300`}
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-brand-deep text-brand-lime shadow-sm group-hover:bg-brand-forest transition-colors">
                    <Icon className="w-6 h-6" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-widest text-brand-forest bg-white px-2.5 py-1 rounded-md border border-emerald-950/10">
                    Location 0{idx + 1}
                  </span>
                </div>

                <p className="text-xs font-bold uppercase tracking-wider text-brand-forest">
                  {item.sector}
                </p>
                <h3 className="mt-1.5 font-display text-lg sm:text-xl font-extrabold text-brand-ink leading-snug">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-brand-muted leading-relaxed">
                  {item.description}
                </p>

                <div className="mt-5 pt-4 border-t border-emerald-950/10 flex items-center gap-1.5 text-xs font-semibold text-brand-deep">
                  <MapPin className="w-3.5 h-3.5 text-brand-forest shrink-0" aria-hidden="true" />
                  <span>{item.location}</span>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Grounded Track Record Summary */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="mt-10 rounded-2xl bg-brand-deep text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 border border-brand-forest"
        >
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-lime mb-2">
              Service Track Record
            </p>
            <p className="text-sm sm:text-base text-emerald-50/95 leading-relaxed">
              We are proud of the work carried out so far and value the trust placed in our
              services. Our focus remains on responsible workforce deployment, coordination with the
              concerned teams and completing assigned work to the expected standards.
            </p>
          </div>
          <div className="shrink-0 text-left md:text-right">
            <span className="font-display text-2xl sm:text-3xl font-extrabold text-brand-lime block">
              2009 – 2026+
            </span>
            <span className="text-xs text-emerald-100/80">Operational Continuity</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
