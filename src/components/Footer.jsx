import { Mail, MapPin, Phone, UserCheck } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { COMPANY_INFO, NAV_LINKS } from '../data/company';
import { SERVICES_LIST } from '../data/services';

export default function Footer({ onNavigateSection }) {
  const currentYear = new Date().getFullYear();

  const handleNav = (e, id) => {
    e.preventDefault();
    if (onNavigateSection) {
      onNavigateSection(id);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-brand-ink text-white border-t border-emerald-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#home"
              onClick={(e) => handleNav(e, 'home')}
              aria-label="JAYKAY TRANS Back to top"
              className="inline-block"
            >
              <BrandLogo variant="dark" />
            </a>

            <p className="text-sm text-emerald-100/75 leading-relaxed max-w-sm">
              {COMPANY_INFO.shortDescription}
            </p>

            <div className="inline-flex flex-col rounded-xl bg-brand-deep/80 border border-brand-forest/50 px-4 py-3">
              <span className="font-display text-sm font-extrabold tracking-wide text-brand-lime">
                &ldquo;{COMPANY_INFO.slogan}&rdquo;
              </span>
              <span className="mt-1 text-xs text-emerald-100/80">
                {COMPANY_INFO.footerSubTagline}
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-brand-lime mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleNav(e, link.id)}
                    className="text-emerald-100/80 hover:text-brand-lime transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-brand-lime mb-4">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES_LIST.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    onClick={(e) => handleNav(e, 'services')}
                    className="text-emerald-100/80 hover:text-brand-lime transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#workforce"
                  onClick={(e) => handleNav(e, 'workforce')}
                  className="text-emerald-100/80 hover:text-brand-lime transition-colors"
                >
                  Workforce Operations
                </a>
              </li>
              <li>
                <a
                  href="#safety"
                  onClick={(e) => handleNav(e, 'safety')}
                  className="text-emerald-100/80 hover:text-brand-lime transition-colors"
                >
                  Health, Safety &amp; Environment
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-brand-lime mb-4">
              Contact Information
            </h3>
            <ul className="space-y-3 text-sm text-emerald-100/80">
              <li className="flex items-start gap-2.5">
                <UserCheck className="w-4 h-4 text-brand-lime shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  <strong className="text-white block">Managing Director</strong>
                  {COMPANY_INFO.managingDirector}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-lime shrink-0 mt-0.5" aria-hidden="true" />
                <span>{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-lime shrink-0" aria-hidden="true" />
                <a
                  href={COMPANY_INFO.telHref}
                  className="hover:text-brand-lime transition-colors font-medium text-white"
                >
                  {COMPANY_INFO.mobile}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-lime shrink-0" aria-hidden="true" />
                <a
                  href={COMPANY_INFO.mailtoHref}
                  className="hover:text-brand-lime transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-100/65">
          <p>
            &copy; {currentYear} {COMPANY_INFO.name}. All rights reserved. Established Since{' '}
            {COMPANY_INFO.establishedYear}.
          </p>
          <p className="text-center sm:text-right">
            Solid Waste Management &bull; Heavy-Duty Taurus Lorry Operations &bull; Manpower Supply
          </p>
        </div>
      </div>
    </footer>
  );
}
