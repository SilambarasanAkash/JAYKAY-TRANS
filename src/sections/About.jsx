import { motion } from 'framer-motion';
import { Award, MapPin, Quote, Truck } from 'lucide-react';
import workforceTeamImg from '../assets/images/workforce-team.jpg';
import SectionHeading from '../components/SectionHeading';
import { ABOUT_CONTENT, COMPANY_INFO } from '../data/company';

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left: Professional Company Workforce Visual */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 relative"
          >
            {/* Subtle architectural frame backdrop */}
            <div
              className="hidden sm:block absolute -top-4 -left-4 w-28 h-28 rounded-tl-3xl border-t-4 border-l-4 border-brand-forest/35 pointer-events-none"
              aria-hidden="true"
            />
            <div
              className="hidden sm:block absolute -bottom-4 -right-4 w-28 h-28 rounded-br-3xl border-b-4 border-r-4 border-brand-lime pointer-events-none"
              aria-hidden="true"
            />

            <div className="relative rounded-2xl overflow-hidden shadow-elevated border border-emerald-950/10 bg-brand-deep">
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={workforceTeamImg}
                  alt="JAYKAY TRANS uniformed field workforce team standing together in green and navy uniforms"
                  loading="lazy"
                  className="w-full h-full object-cover object-center"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-brand-deep/50 via-transparent to-black/15"
                  aria-hidden="true"
                />

                {/* Floating Established Badge */}
                <div className="absolute top-3.5 left-3.5 sm:top-4 sm:left-4 inline-flex items-center gap-2 rounded-lg bg-white/95 backdrop-blur-sm px-3 py-1.5 shadow-md border border-emerald-950/10">
                  <Award className="w-4 h-4 text-brand-forest" aria-hidden="true" />
                  <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-brand-deep">
                    Established Since {COMPANY_INFO.establishedYear}
                  </span>
                </div>
              </div>

              {/* Clean bottom metadata bar below image */}
              <div className="bg-brand-deep px-5 py-4 sm:px-6 flex flex-wrap items-center justify-between gap-3 text-white border-t border-white/10">
                <div>
                  <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-brand-lime">
                    Managing Director
                  </p>
                  <p className="font-display text-sm sm:text-base font-bold">
                    {COMPANY_INFO.managingDirector}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-forest/90 px-3 py-1.5 text-xs font-semibold text-white border border-white/15">
                  <MapPin className="w-3.5 h-3.5 text-brand-lime" aria-hidden="true" />
                  {COMPANY_INFO.shortAddress}
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: About Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-surface border border-brand-forest/20 px-3.5 py-1.5 text-xs font-bold uppercase tracking-widest text-brand-forest mb-5">
              <span>Since {COMPANY_INFO.establishedYear}</span>
              <span aria-hidden="true">&bull;</span>
              <span>Chennai Operations</span>
            </div>

            <SectionHeading
              eyebrow={ABOUT_CONTENT.eyebrow}
              title={ABOUT_CONTENT.heading}
              className="mb-6"
            />

            <div className="space-y-4 text-base sm:text-[1.0625rem] text-brand-muted leading-relaxed">
              {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {/* Key Capability Chips */}
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-brand-surface border border-emerald-950/10 p-4 flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-brand-forest text-white shrink-0">
                  <Truck className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-brand-ink">Own Taurus Lorries</h3>
                  <p className="mt-0.5 text-xs text-brand-muted">
                    Dedicated fleet for bulk garbage removal and municipal transportation.
                  </p>
                </div>
              </div>

              <div className="rounded-xl bg-brand-surface border border-emerald-950/10 p-4 flex items-start gap-3">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-brand-deep text-brand-lime shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-sm font-bold text-brand-ink">Public-Sector Experience</h3>
                  <p className="mt-0.5 text-xs text-brand-muted">
                    Manpower services across institutional and civic work locations.
                  </p>
                </div>
              </div>
            </div>

            {/* Guiding Principle */}
            <blockquote className="mt-7 rounded-xl border-l-4 border-brand-forest bg-brand-surface/80 p-5">
              <div className="flex items-start gap-3">
                <Quote className="w-5 h-5 text-brand-forest shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-sm sm:text-base font-medium text-brand-ink leading-relaxed">
                  {ABOUT_CONTENT.guidingPrinciple}
                </p>
              </div>
            </blockquote>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
