import { motion } from 'framer-motion';
import { ClipboardCheck, ShieldCheck, Users } from 'lucide-react';
import workforceTeamImg from '../assets/images/workforce-team.jpg';
import SectionHeading from '../components/SectionHeading';

export default function Workforce() {
  return (
    <section id="workforce" className="py-20 sm:py-24 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Our Workforce"
              title="People Behind a Cleaner Tomorrow"
              description="Our manpower services support day-to-day operations through workforce deployment and coordination based on the requirements of each assignment."
            />
          </div>

          <div className="lg:col-span-5 flex lg:justify-end">
            <div className="rounded-xl bg-brand-surface border border-emerald-950/10 p-4 sm:p-5 max-w-md">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-forest">
                On-Ground Commitment
              </p>
              <p className="mt-1.5 text-sm text-brand-ink leading-relaxed">
                Uniformed field teams working with pride, teamwork, and coordinated supervision
                across institutional and municipal sites.
              </p>
            </div>
          </div>
        </div>

        {/* Full-Width Editorial Workforce Feature */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="relative rounded-3xl overflow-hidden shadow-elevated border border-emerald-950/10 bg-brand-deep"
        >
          {/* Unobstructed Full-Width Workforce Photograph */}
          <div className="relative aspect-[16/9] sm:aspect-[16/8.5] w-full overflow-hidden bg-brand-ink">
            <img
              src={workforceTeamImg}
              alt="Actual JAYKAY TRANS sanitation workforce team dressed in high-visibility lime and navy uniforms raising hands in solidarity"
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />

            {/* Subtle green edge accents without obscuring faces */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-brand-ink/70 via-transparent to-black/15"
              aria-hidden="true"
            />
            <div
              className="absolute inset-y-0 left-0 w-1.5 sm:w-2 bg-brand-lime"
              aria-hidden="true"
            />

            <div className="absolute bottom-3.5 left-4 right-4 sm:bottom-5 sm:left-7 sm:right-7 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-deep/90 backdrop-blur-sm border border-brand-lime/40 px-3.5 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-brand-lime">
                JAYKAY TRANS Field Team • Chennai
              </span>
              <span className="hidden sm:inline-flex items-center rounded-full bg-black/50 backdrop-blur-sm border border-white/15 px-3.5 py-1.5 text-xs font-medium text-white">
                Uniformed &amp; Coordinated Manpower Operations
              </span>
            </div>
          </div>

          {/* Connected 3-Column Editorial Pillars Band */}
          <div className="bg-brand-deep p-5 sm:p-7 lg:p-8 border-t border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              <div className="rounded-xl bg-white/5 border border-white/10 p-4 sm:p-5 text-white">
                <div className="flex items-center gap-2.5 text-brand-lime mb-2">
                  <Users className="w-5 h-5" aria-hidden="true" />
                  <h3 className="font-display font-bold text-base">Workforce Deployment</h3>
                </div>
                <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">
                  Structured field team deployment tailored to institutional and municipal shifts.
                </p>
              </div>

              <div className="rounded-xl bg-white/5 border border-white/10 p-4 sm:p-5 text-white">
                <div className="flex items-center gap-2.5 text-brand-lime mb-2">
                  <ClipboardCheck className="w-5 h-5" aria-hidden="true" />
                  <h3 className="font-display font-bold text-base">Operational Coordination</h3>
                </div>
                <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">
                  Active alignment with site supervisors and concerned client authorities.
                </p>
              </div>

              <div className="rounded-xl bg-white/5 border border-white/10 p-4 sm:p-5 text-white">
                <div className="flex items-center gap-2.5 text-brand-lime mb-2">
                  <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                  <h3 className="font-display font-bold text-base">Dedication &amp; Pride</h3>
                </div>
                <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">
                  Every team member contributes directly to cleaner, healthier public spaces.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
