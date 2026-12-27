import { motion } from 'framer-motion';
import {
  Calendar,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  UserCheck,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ContactForm from '../components/ContactForm';
import { COMPANY_INFO } from '../data/company';

export default function Contact({ preselectedService }) {
  return (
    <section id="contact" className="py-20 sm:py-24 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact & Business Enquiry"
          title="Let's Build a Cleaner Tomorrow Together."
          description="Looking for reliable waste management, transportation or manpower supply services? Get in touch with our team."
          className="mb-12 sm:mb-14"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left: Verified Contact Information & Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="rounded-2xl bg-brand-deep text-white p-6 sm:p-8 shadow-elevated relative overflow-hidden">
              <div className="absolute inset-0 bg-industrial-grid opacity-25 pointer-events-none" aria-hidden="true" />

              <div className="relative z-10 space-y-6">
                <div>
                  <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-brand-lime">
                    Direct Office Contact
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-extrabold text-white">
                    {COMPANY_INFO.name}
                  </h3>
                </div>

                <dl className="space-y-4 text-sm">
                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 text-brand-lime shrink-0">
                      <UserCheck className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-emerald-200/80">
                        Managing Director
                      </dt>
                      <dd className="mt-0.5 font-semibold text-white text-base">
                        {COMPANY_INFO.managingDirector}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 text-brand-lime shrink-0">
                      <MapPin className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-emerald-200/80">
                        Office Address
                      </dt>
                      <dd className="mt-0.5 text-emerald-50/95 leading-relaxed">
                        {COMPANY_INFO.address}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 text-brand-lime shrink-0">
                      <Phone className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-emerald-200/80">
                        Mobile
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={COMPANY_INFO.telHref}
                          className="font-bold text-white hover:text-brand-lime transition-colors text-base underline decoration-brand-lime/40 underline-offset-4"
                        >
                          {COMPANY_INFO.mobile}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 text-brand-lime shrink-0">
                      <Mail className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-emerald-200/80">
                        Email
                      </dt>
                      <dd className="mt-0.5">
                        <a
                          href={COMPANY_INFO.mailtoHref}
                          className="font-semibold text-white hover:text-brand-lime transition-colors break-all underline decoration-brand-lime/40 underline-offset-4"
                        >
                          {COMPANY_INFO.email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-white/10 text-brand-lime shrink-0">
                      <Calendar className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-emerald-200/80">
                        Established
                      </dt>
                      <dd className="mt-0.5 font-semibold text-white">
                        Since {COMPANY_INFO.establishedYear}
                      </dd>
                    </div>
                  </div>
                </dl>

                {/* Quick Direct Action Buttons */}
                <div className="pt-4 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={COMPANY_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-lime px-4 py-3 text-sm font-bold text-brand-deep hover:bg-[#b5f14f] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp Enquiry</span>
                  </a>

                  <a
                    href={COMPANY_INFO.mapsDirectionsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-white/10 border border-white/25 px-4 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                  >
                    <Navigation className="w-4 h-4 text-brand-lime" aria-hidden="true" />
                    <span>Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-xl bg-brand-surface border border-emerald-950/10 p-5 text-xs sm:text-sm text-brand-muted leading-relaxed">
              <strong className="text-brand-ink block mb-1">Documentation Notice</strong>
              Supporting statutory registrations, licences, vehicle particulars, work orders and
              client references are available for official tender or vendor onboarding requests upon
              enquiry.
            </div>
          </motion.div>

          {/* Right: Business Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <ContactForm preselectedService={preselectedService} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
