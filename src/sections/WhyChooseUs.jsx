import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { COMPANY_INFO, WHY_CHOOSE_POINTS } from '../data/company';

export default function WhyChooseUs({ onNavigateSection }) {
  return (
    <section id="why-choose-us" className="py-20 sm:py-24 lg:py-28 bg-brand-surface border-y border-emerald-950/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Executive Summary Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionHeading
              eyebrow="Corporate Reliability"
              title="Why Choose JAYKAY TRANS?"
              description="Built on operational ownership, proven institutional experience, and an unwavering commitment to environmental responsibility."
            />

            <div className="mt-8 rounded-2xl bg-brand-deep text-white p-6 sm:p-7 shadow-elevated">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-lime">
                Our Guiding Motto
              </p>
              <p className="mt-2 font-display text-2xl font-extrabold text-white">
                &ldquo;{COMPANY_INFO.slogan}&rdquo;
              </p>
              <p className="mt-2 text-sm text-emerald-100/85">
                {COMPANY_INFO.supportingTagline}
              </p>

              <div className="mt-6">
                <Button
                  variant="lime"
                  size="md"
                  showArrow
                  onClick={() =>
                    onNavigateSection
                      ? onNavigateSection('contact')
                      : document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                  }
                >
                  Discuss Your Requirements
                </Button>
              </div>
            </div>
          </div>

          {/* 6 Strength Pillars */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {WHY_CHOOSE_POINTS.map((point, idx) => (
              <motion.div
                key={point.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="group bg-white rounded-2xl p-6 border border-emerald-950/10 shadow-corporate hover:border-brand-forest/45 transition-all"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-display text-2xl font-extrabold text-brand-forest/80 group-hover:text-brand-forest transition-colors">
                    {point.number}
                  </span>
                  <CheckCircle2 className="w-5 h-5 text-brand-forest" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base sm:text-lg font-extrabold text-brand-ink leading-snug">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm text-brand-muted leading-relaxed">
                  {point.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
