import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Recycle, Truck, Users } from 'lucide-react';

const ICON_MAP = {
  Recycle,
  Truck,
  Users,
};

export default function ServiceCard({ service, index, onLearnMore, onEnquireService }) {
  const Icon = ICON_MAP[service.iconName] || Recycle;
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={
        prefersReducedMotion
          ? { duration: 0.01 }
          : { duration: 0.45, delay: index * 0.08, ease: 'easeOut' }
      }
      className="group relative flex flex-col w-full bg-white rounded-2xl border border-[#202B28]/10 shadow-[0_6px_24px_-8px_rgba(7,92,70,0.08)] hover:-translate-y-1.5 hover:shadow-[0_18px_36px_-14px_rgba(7,92,70,0.16)] hover:border-[#16845F]/40 transition-all duration-300 ease-out overflow-hidden"
    >
      {/* Subtle architectural top accent bar */}
      <div
        className="h-1 w-full bg-[#075C46] group-hover:bg-[#A3D94B] transition-colors duration-300"
        aria-hidden="true"
      />

      {/* A. Image Header (consistent 16:10 aspect prevents layout shift) */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#075C46]">
        <img
          src={service.image}
          alt={service.imageAlt}
          width={800}
          height={500}
          loading="lazy"
          decoding="async"
          className={`w-full h-full object-cover ${
            service.imagePosition || 'object-center'
          } transition-transform duration-300 ease-out group-hover:scale-105 will-change-transform`}
        />

        {/* Sophisticated Deep Forest Green gradient overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#075C46]/95 via-[#075C46]/45 to-[#075C46]/20 group-hover:from-[#064a38]/95 group-hover:via-[#075C46]/35 group-hover:to-[#075C46]/10 transition-colors duration-300"
          aria-hidden="true"
        />

        {/* Top row: Modern Service Number Label & Floating Icon Container */}
        <div className="absolute top-4 left-4 right-4 sm:top-5 sm:left-5 sm:right-5 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#075C46]/85 backdrop-blur-md border border-white/20 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A3D94B]" aria-hidden="true" />
            <span>Service {service.number}</span>
          </span>

          <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white/95 backdrop-blur-md text-[#075C46] ring-1 ring-white/40 shadow-sm transition-all duration-300 group-hover:bg-[#A3D94B] group-hover:text-[#075C46] group-hover:scale-105">
            <Icon className="w-5 h-5 stroke-[2]" aria-hidden="true" />
          </span>
        </div>

        {/* Bottom Title Overlay */}
        <div className="absolute inset-x-4 bottom-4 sm:inset-x-6 sm:bottom-5 flex items-end gap-3">
          <span
            className="w-1 self-stretch min-h-[1.5rem] rounded-full bg-[#A3D94B] shrink-0"
            aria-hidden="true"
          />
          <h3 className="font-display text-lg sm:text-[1.3rem] font-extrabold text-white leading-snug tracking-tight drop-shadow-sm">
            {service.title}
          </h3>
        </div>
      </div>

      {/* B. Card Content */}
      <div className="flex flex-col flex-1 p-6 sm:p-7">
        <p className="text-[15px] text-[#697773] leading-[1.65] font-normal lg:min-h-[4.95rem]">
          {service.description}
        </p>

        {/* C. Service Features */}
        <ul className="mt-5 pt-5 border-t border-[#202B28]/10 space-y-3 flex-1">
          {service.highlights.map((item) => (
            <li key={item} className="flex items-start gap-3 text-[14px] text-[#202B28] leading-snug">
              <CheckCircle2
                className="w-[18px] h-[18px] text-[#16845F] shrink-0 mt-0.5 stroke-[2]"
                aria-hidden="true"
              />
              <span className="font-medium">{item}</span>
            </li>
          ))}
        </ul>

        {/* D. Card Footer */}
        <div className="mt-6 pt-5 border-t border-[#202B28]/10 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onLearnMore(service)}
            aria-label={`Learn more about ${service.title}`}
            className="group/learn inline-flex items-center gap-1.5 py-2 pr-2 rounded-lg text-sm font-bold text-[#075C46] hover:text-[#16845F] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3D94B] focus-visible:ring-offset-2"
          >
            <span>Learn More</span>
            <ArrowRight
              className="w-4 h-4 transition-transform duration-300 group-hover/learn:translate-x-1 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onClick={() => onEnquireService(service.shortTitle)}
            className="inline-flex items-center justify-center rounded-lg bg-[#075C46] hover:bg-[#16845F] active:scale-[0.98] px-4 sm:px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:shadow-md transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A3D94B] focus-visible:ring-offset-2"
          >
            Contact Us
          </button>
        </div>
      </div>
    </motion.article>
  );
}
