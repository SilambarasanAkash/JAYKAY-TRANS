import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Expand, Shield, Truck } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import FleetLightbox from '../components/FleetLightbox';
import { FLEET_GALLERY } from '../data/services';

export default function Fleet() {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <section
      id="fleet"
      className="relative py-20 sm:py-24 lg:py-28 bg-brand-deep text-white overflow-hidden"
    >
      <div className="absolute inset-0 bg-industrial-grid opacity-35 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <SectionHeading
            eyebrow="Fleet Operations"
            title="Our Fleet. Our Strength."
            description="JAYKAY TRANS owns Taurus Lorries used for heavy-duty garbage removal and transportation assignments. Our fleet capability supports bulk waste movement and municipal sanitation operations."
            theme="dark"
          />

          <div className="inline-flex items-center gap-2.5 self-start lg:self-end rounded-xl bg-white/10 border border-white/15 px-4 py-3 text-xs sm:text-sm font-semibold text-brand-lime backdrop-blur-sm">
            <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Actual Company-Owned Taurus Lorries</span>
          </div>
        </div>

        {/* Authentic Taurus Lorry Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 lg:gap-8">
          {FLEET_GALLERY.map((vehicle, index) => (
            <motion.article
              key={vehicle.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group bg-brand-ink/45 rounded-2xl border border-white/15 overflow-hidden hover:border-brand-lime/60 transition-all duration-300 shadow-elevated flex flex-col"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`Inspect enlarged photograph: ${vehicle.title}`}
                className="relative w-full aspect-[16/10] overflow-hidden bg-brand-ink text-left focus-visible:outline-none"
              >
                <img
                  src={vehicle.image}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover blur-lg scale-110 opacity-40"
                />
                <img
                  src={vehicle.image}
                  alt={vehicle.alt}
                  loading="lazy"
                  className={`relative z-[1] w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                    vehicle.id === 'taurus-jaykay-branded'
                      ? 'object-contain object-center'
                      : 'object-cover object-[50%_70%]'
                  }`}
                />
                <div
                  className="absolute inset-0 z-[2] bg-gradient-to-t from-brand-ink/75 via-transparent to-black/25"
                  aria-hidden="true"
                />

                <div className="absolute z-[3] top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-brand-deep/90 border border-white/15 px-3 py-1 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-brand-lime">
                    {vehicle.tag}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-black/55 backdrop-blur-sm px-3 py-1.5 text-xs font-semibold text-white border border-white/20 opacity-95 group-hover:bg-brand-forest group-hover:border-brand-lime/60 transition-colors">
                    <Expand className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">View Full Photo</span>
                  </span>
                </div>
              </button>

              <div className="p-6 sm:p-7 flex flex-col flex-1">
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-white">
                  {vehicle.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-emerald-100/80 leading-relaxed flex-1">
                  {vehicle.caption}
                </p>

                <ul className="mt-5 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm text-emerald-50">
                  {vehicle.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-brand-lime shrink-0" aria-hidden="true" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Fleet Capabilities Row */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-xl bg-white/5 border border-white/10 p-5 flex items-start gap-3.5">
            <Truck className="w-5 h-5 text-brand-lime shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h4 className="font-display font-bold text-white text-base">Direct Fleet Ownership</h4>
              <p className="mt-1 text-xs sm:text-sm text-emerald-100/75">
                Owned Taurus Lorries deployed directly for uninterrupted project assignments.
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-white/5 border border-white/10 p-5 flex items-start gap-3.5">
            <Shield className="w-5 h-5 text-brand-lime shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h4 className="font-display font-bold text-white text-base">Bulk Waste Capacity</h4>
              <p className="mt-1 text-xs sm:text-sm text-emerald-100/75">
                Heavy-duty tipper bodies suitable for high-volume municipal and civic clearance.
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-white/5 border border-white/10 p-5 flex items-start gap-3.5">
            <CheckCircle2 className="w-5 h-5 text-brand-lime shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <h4 className="font-display font-bold text-white text-base">Disposal Coordination</h4>
              <p className="mt-1 text-xs sm:text-sm text-emerald-100/75">
                Structured haulage between designated collection zones and disposal points.
              </p>
            </div>
          </div>
        </div>
      </div>

      <FleetLightbox
        items={FLEET_GALLERY}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
}
