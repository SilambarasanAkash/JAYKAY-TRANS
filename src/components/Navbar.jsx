import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import Button from './Button';
import { COMPANY_INFO, NAV_LINKS } from '../data/company';
import { useScrolled } from '../hooks/useScrolled';
import { useActiveSection } from '../hooks/useActiveSection';

export default function Navbar({ onNavigateSection }) {
  const { isScrolled } = useScrolled(36);
  const activeSection = useActiveSection(NAV_LINKS.map((item) => item.id));
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close mobile menu on Escape or resize to desktop
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    if (onNavigateSection) {
      onNavigateSection(id);
    } else {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-emerald-950/10 py-2.5'
          : 'bg-gradient-to-b from-brand-ink/80 via-brand-ink/40 to-transparent py-3.5 sm:py-4'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4"
      >
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label="JAYKAY TRANS Home"
          className="shrink-0 focus-visible:rounded-lg"
        >
          <BrandLogo variant={isScrolled ? 'light' : 'transparent'} />
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1 xl:gap-2">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-2.5 xl:px-3.5 py-2 rounded-lg text-[13px] xl:text-sm font-semibold whitespace-nowrap transition-colors duration-200 ${
                    isScrolled
                      ? isActive
                        ? 'text-brand-forest bg-brand-surface'
                        : 'text-brand-ink/80 hover:text-brand-forest hover:bg-brand-surface/70'
                      : isActive
                        ? 'text-brand-lime bg-white/10'
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className={`absolute bottom-1 left-3.5 right-3.5 h-0.5 rounded-full ${
                        isScrolled ? 'bg-brand-forest' : 'bg-brand-lime'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Button
            variant={isScrolled ? 'primary' : 'lime'}
            size="sm"
            showArrow
            onClick={(e) => handleLinkClick(e, 'contact')}
          >
            Get in Touch
          </Button>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg transition-colors ${
            isScrolled
              ? 'text-brand-deep bg-brand-surface hover:bg-emerald-100'
              : 'text-white bg-white/15 hover:bg-white/25 backdrop-blur-sm'
          }`}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 top-0 bg-brand-ink/60 backdrop-blur-sm lg:hidden z-40"
              aria-hidden="true"
            />
            <motion.div
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation Menu"
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              className="fixed top-0 inset-x-0 bg-brand-deep text-white shadow-2xl border-b border-emerald-800 lg:hidden z-50 pt-4 pb-6 px-5"
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/15">
                <a
                  href="#home"
                  onClick={(e) => handleLinkClick(e, 'home')}
                  aria-label="JAYKAY TRANS Home"
                >
                  <BrandLogo variant="dark" />
                </a>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white/10 text-white hover:bg-white/20"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <ul className="mt-4 space-y-1">
                {NAV_LINKS.map((item, idx) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={(e) => handleLinkClick(e, item.id)}
                        className={`flex items-center justify-between px-4 py-3 rounded-lg text-base font-semibold transition-colors ${
                          isActive
                            ? 'bg-brand-forest text-brand-lime'
                            : 'text-white/90 hover:bg-white/10'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span className="w-2 h-2 rounded-full bg-brand-lime" aria-hidden="true" />
                        )}
                      </a>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="mt-5 pt-4 border-t border-white/15 flex flex-col gap-3">
                <Button
                  variant="lime"
                  size="md"
                  showArrow
                  className="w-full"
                  onClick={(e) => handleLinkClick(e, 'contact')}
                >
                  Get in Touch
                </Button>
                <a
                  href={COMPANY_INFO.telHref}
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-white/25 text-sm font-medium text-emerald-100 hover:bg-white/10"
                >
                  <Phone className="w-4 h-4 text-brand-lime" />
                  <span>Call {COMPANY_INFO.mobile}</span>
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
