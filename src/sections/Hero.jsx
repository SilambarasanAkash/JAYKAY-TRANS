import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import heroRoadBgImg from '../assets/images/hero-road-bg.jpg';
import heroTruckCutoutImg from '../assets/images/hero-truck-cutout.png';
import Button from '../components/Button';
import { COMPANY_INFO } from '../data/company';

const CORE_SERVICES_STRIP = [
  'Solid Waste Management',
  'Heavy-Duty Taurus Lorry Operations',
  'Institutional Manpower Supply',
];

export default function Hero({ onNavigateSection }) {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Desktop (>=1024px): pinned for ~1 extra screen height (200svh outer -> 100svh sticky), scrub 0->1.
  // Mobile & Tablet (<1024px): unpinned natural flow, scrub 0->1 as user swipes past hero.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: isDesktop ? ['start start', 'end end'] : ['start start', 'end start'],
  });

  // Desktop truck: approaches cleanly from right lane toward viewer's foreground along road perspective
  // Plus subtle road-bounce oscillation on Y strictly tied to scroll movement (transform only)
  const desktopTruckX = useTransform(scrollYProgress, [0, 1], ['12%', '-16%']);
  const desktopTruckY = useTransform(
    scrollYProgress,
    [0, 0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875, 1],
    [-18, -13, -11, -5, -6, 1, -1, 5, 7]
  );
  const desktopTruckScale = useTransform(scrollYProgress, [0, 1], [0.76, 1.02]);

  // Mobile/Tablet truck: shorter horizontal travel, subtle scale & bounce, confined below text & buttons
  const mobileTruckX = useTransform(scrollYProgress, [0, 1], ['10%', '-10%']);
  const mobileTruckY = useTransform(
    scrollYProgress,
    [0, 0.2, 0.4, 0.6, 0.8, 1],
    [-4, -2, -3, 0, -1, 2]
  );
  const mobileTruckScale = useTransform(scrollYProgress, [0, 1], [0.88, 1.0]);

  const truckOpacity = useTransform(scrollYProgress, [0, 0.15, 1], [0.96, 1, 1]);

  const handleSectionLink = (e, id) => {
    e.preventDefault();
    if (onNavigateSection) {
      onNavigateSection(id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: prefersReducedMotion ? 0 : 14 },
    animate: { opacity: 1, y: 0 },
    transition: prefersReducedMotion
      ? { duration: 0.01 }
      : { duration: 0.45, delay, ease: 'easeOut' },
  });

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative bg-brand-ink lg:h-[200svh]"
    >
      {/* Sticky viewport stage on Desktop (>=1024px); unpinned natural stage on Mobile & Tablet */}
      <div className="relative isolate lg:sticky lg:top-0 min-h-[100svh] flex flex-col justify-between overflow-hidden pt-24 pb-5 sm:pt-28 sm:pb-7 lg:pt-28 lg:pb-6">
        {/* LAYER 1 (z-0): Clean Road Background (without truck) */}
        <div className="absolute inset-0 z-0 pointer-events-none" aria-hidden="true">
          <img
            src={heroRoadBgImg}
            alt="Tree-lined Chennai urban boulevard road"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="w-full h-full object-cover object-[54%_65%] sm:object-[52%_65%] lg:object-center"
          />
        </div>

        {/* LAYER 2 (z-10, Desktop >=1024px): Truck with contact shadow (sits UNDER green color-grade overlay so lighting blends) */}
        <div
          className="hidden lg:block absolute inset-0 z-10 pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <motion.div
            style={
              prefersReducedMotion
                ? { x: '0%', y: 0, scale: 1, opacity: 1 }
                : {
                  x: desktopTruckX,
                  y: desktopTruckY,
                  scale: desktopTruckScale,
                  opacity: truckOpacity,
                }
            }
            className="absolute right-[2%] xl:right-[4%] 2xl:right-[6%] bottom-[78px] xl:bottom-[86px] w-[390px] xl:w-[500px] 2xl:w-[570px] origin-bottom will-change-transform"
          >
            {/* Broad ambient asphalt shadow under chassis */}
            <div
              className="absolute -bottom-3 left-[4%] right-[3%] h-10 rounded-full blur-[8px] pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(4, 14, 10, 0.72) 0%, rgba(4, 14, 10, 0.35) 55%, transparent 82%)',
              }}
            />
            {/* Tight high-density contact shadow touching tires directly */}
            <div
              className="absolute bottom-[1px] left-[8%] right-[5%] h-4 rounded-full blur-[3px] pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(3, 10, 7, 0.92) 0%, rgba(3, 10, 7, 0.65) 50%, transparent 80%)',
              }}
            />
            <img
              src={heroTruckCutoutImg}
              alt=""
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="relative z-10 w-full h-auto select-none brightness-[0.95] contrast-[1.03]"
            />
          </motion.div>
        </div>

        {/* LAYER 3 (z-20): Corporate Green Overlay ABOVE truck & road so colors blend uniformly */}
        <div className="absolute inset-0 z-20 pointer-events-none" aria-hidden="true">
          <div className="absolute inset-0 bg-gradient-to-b from-brand-ink/95 via-brand-deep/75 via-52% to-brand-ink/35 lg:bg-gradient-to-r lg:from-brand-ink/95 lg:via-brand-deep/75 lg:via-52% lg:to-brand-deep/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-ink/90 via-transparent via-35% to-brand-ink/45" />
          <div className="absolute inset-0 bg-industrial-grid opacity-25 lg:opacity-30" />
        </div>

        {/* Architectural vertical accent lines (Layer 3) */}
        <div
          className="hidden xl:block absolute inset-y-0 left-12 z-20 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="hidden xl:block absolute inset-y-0 right-12 z-20 w-px bg-gradient-to-b from-transparent via-brand-lime/20 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Desktop top flex spacer */}
        <div className="hidden lg:block lg:flex-1 lg:max-h-12" aria-hidden="true" />

        {/* LAYER 4 (z-30): Hero Text & CTAs */}
        <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl lg:max-w-[500px] xl:max-w-[630px]">
            {/* Tagline Badge */}
            <motion.div {...fadeUp(0)} className="mb-4 sm:mb-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-brand-ink/75 border border-white/25 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold tracking-wider text-white backdrop-blur-sm shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-lime" aria-hidden="true" />
                &ldquo;{COMPANY_INFO.slogan}&rdquo;
              </span>
            </motion.div>

            {/* Main Heading: Mixed modern sans-serif + vibrant lime highlight + cursive Tomorrow accent */}
            <motion.h1
              {...fadeUp(0.08)}
              style={{ fontSize: 'clamp(1.00rem, 1.00rem + 100vw, 3.25rem)' }}
              className="font-display font-bold text-white tracking-[-0.025em] leading-[1.14]"
            >
              <span className="block">
                Building{' '}
                <span className="font-extrabold text-[#A3E635] tracking-[-0.02em] sm:whitespace-nowrap">
                  Cleaner Cities.
                </span>
              </span>
              <span className="block mt-0.5">Creating a</span>
              <span className="block mt-0.5">
                Better{' '}
                <span className="tomorrow-brush text-[1.45em] ml-1">
                  Tomorrow.
                </span>
              </span>
            </motion.h1>

            {/* Supporting Description */}
            <motion.p
              {...fadeUp(0.16)}
              className="font-lead font-medium mt-4 sm:mt-5 text-[13px] sm:text-[15px] lg:text-[16px] text-white/95 leading-[1.6] tracking-normal max-w-xl drop-shadow-sm"
            >
              Reliable Solid Waste Management, Transportation and Manpower Supply Services.
              Supporting cleaner environments and essential operations through dependable service.
            </motion.p>

            {/* CTAs: Full-width stacked on mobile, inline row on tablet/desktop */}
            <motion.div
              {...fadeUp(0.24)}
              className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4"
            >
              <Button
                variant="lime"
                size="lg"
                showArrow
                className="w-full sm:w-auto"
                onClick={(e) => handleSectionLink(e, 'services')}
              >
                Explore Our Services
              </Button>
              <Button
                variant="outlineLight"
                size="lg"
                className="w-full sm:w-auto"
                onClick={(e) => handleSectionLink(e, 'fleet')}
              >
                View Our Fleet
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Mobile & Tablet (<1024px) Dedicated lower road lane for truck (sits under green tint via subtle blending) */}
        <div
          className="relative z-[15] lg:hidden flex items-end justify-center sm:justify-end px-4 sm:px-8 pt-6 pb-3 min-h-[185px] sm:min-h-[245px] pointer-events-none"
          aria-hidden="true"
        >
          <motion.div
            style={
              prefersReducedMotion
                ? { x: '0%', y: 0, scale: 1, opacity: 1 }
                : {
                  x: mobileTruckX,
                  y: mobileTruckY,
                  scale: mobileTruckScale,
                  opacity: truckOpacity,
                }
            }
            className="relative w-[260px] sm:w-[370px] origin-bottom will-change-transform"
          >
            <div
              className="absolute -bottom-2 left-[5%] right-[3%] h-7 rounded-full blur-[6px] pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(4, 14, 10, 0.78) 0%, rgba(4, 14, 10, 0.42) 55%, transparent 80%)',
              }}
            />
            <div
              className="absolute bottom-[1px] left-[8%] right-[5%] h-3 rounded-full blur-[2px] pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(3, 10, 7, 0.9) 0%, rgba(3, 10, 7, 0.6) 50%, transparent 80%)',
              }}
            />
            <img
              src={heroTruckCutoutImg}
              alt=""
              loading="eager"
              decoding="sync"
              fetchPriority="high"
              className="relative z-10 w-full h-auto select-none brightness-[0.95] contrast-[1.03]"
            />
          </motion.div>
        </div>

        {/* Desktop bottom flex spacer */}
        <div className="hidden lg:block lg:flex-1 lg:min-h-[24px]" aria-hidden="true" />

        {/* LAYER 4 (z-30): Bottom Service Strip + Scroll Indicator */}
        <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            {...fadeUp(0.32)}
            className="pt-4 sm:pt-5 border-t border-white/20 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
          >
            <ul className="grid grid-cols-1 sm:flex sm:flex-wrap sm:items-center gap-x-6 md:gap-x-8 gap-y-2 text-xs sm:text-sm font-medium text-white/95">
              {CORE_SERVICES_STRIP.map((serviceLabel) => (
                <li key={serviceLabel} className="inline-flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-lime shrink-0" aria-hidden="true" />
                  <span>{serviceLabel}</span>
                </li>
              ))}
            </ul>

            {/* Scroll Indicator */}
            <a
              href="#highlights"
              onClick={(e) => handleSectionLink(e, 'highlights')}
              aria-label="Scroll down to company highlights"
              className="hidden sm:inline-flex items-center gap-2 self-center lg:self-auto text-white/90 hover:text-brand-lime transition-colors rounded-full px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime focus-visible:ring-offset-2 focus-visible:ring-offset-brand-ink group shrink-0"
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">Scroll</span>
              <motion.span
                animate={prefersReducedMotion ? undefined : { y: [0, 4, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/30 bg-brand-ink/60 group-hover:border-brand-lime/70"
              >
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </motion.span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
