import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Recycle, ShieldCheck, Truck, Users, X } from 'lucide-react';
import Button from './Button';

const ICON_MAP = {
  Recycle,
  Truck,
  Users,
};

export default function ServiceModal({ service, onClose, onEnquire }) {
  useEffect(() => {
    if (!service) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [service, onClose]);

  const Icon = service ? ICON_MAP[service.iconName] || Recycle : Recycle;

  return (
    <AnimatePresence>
      {service && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-ink/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-emerald-950/15 overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div className="relative h-48 sm:h-56 bg-brand-deep shrink-0">
              <img
                src={service.image}
                alt={service.imageAlt}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-brand-deep via-brand-deep/55 to-transparent"
                aria-hidden="true"
              />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close service details"
                className="absolute top-4 right-4 inline-flex items-center justify-center w-10 h-10 rounded-full bg-brand-ink/70 text-white hover:bg-brand-ink transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-6 right-6 flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-brand-lime text-brand-deep shrink-0">
                  <Icon className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-brand-lime">
                    Service {service.number} • JAYKAY TRANS
                  </p>
                  <h3
                    id="service-modal-title"
                    className="font-display text-xl sm:text-2xl font-extrabold text-white"
                  >
                    {service.title}
                  </h3>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-7 overflow-y-auto space-y-5">
              <p className="text-sm sm:text-base text-brand-ink leading-relaxed">
                {service.modalDetails.overview}
              </p>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-brand-forest mb-3">
                  Operational Scope
                </h4>
                <ul className="space-y-2.5">
                  {service.modalDetails.scopeItems.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-brand-ink">
                      <CheckCircle2
                        className="w-4 h-4 text-brand-forest shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-brand-surface border border-emerald-950/10 p-4 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-brand-forest shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">
                  {service.modalDetails.operationalFocus}
                </p>
              </div>
            </div>

            <div className="px-6 py-4 bg-brand-surface border-t border-emerald-950/10 flex flex-wrap items-center justify-end gap-3 shrink-0">
              <Button variant="outlineDark" size="sm" onClick={onClose}>
                Close
              </Button>
              <Button
                variant="primary"
                size="sm"
                showArrow
                onClick={() => {
                  onClose();
                  onEnquire(service.shortTitle);
                }}
              >
                Request Business Enquiry
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
