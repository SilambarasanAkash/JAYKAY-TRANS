import jkLogo from '../assets/logo/jk-trans-logo.png';
import { COMPANY_INFO } from '../data/company';

/**
 * Official JAYKAY TRANS logo lockup preserving original aspect ratio of the supplied emblem.
 */
export default function BrandLogo({ variant = 'light', showWordmark = true, className = '' }) {
  const isDarkSurface = variant === 'dark' || variant === 'transparent';

  return (
    <span className={`inline-flex items-center gap-2.5 sm:gap-3 select-none ${className}`}>
      <span
        className={`inline-flex items-center justify-center rounded-lg transition-all duration-300 ${
          isDarkSurface
            ? 'bg-white px-1.5 py-1 sm:px-2 shadow-sm ring-1 ring-white/20'
            : 'bg-white px-1 py-0.5'
        }`}
      >
        <img
          src={jkLogo}
          alt="JK TRANS Official Logo"
          width={123}
          height={115}
          className="h-8 w-auto sm:h-10 object-contain"
        />
      </span>

      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className={`font-display text-sm sm:text-lg font-extrabold tracking-tight transition-colors duration-300 ${
              isDarkSurface ? 'text-white' : 'text-brand-deep'
            }`}
          >
            {COMPANY_INFO.name}
          </span>
          <span
            className={`mt-1 text-[9px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.16em] transition-colors duration-300 ${
              isDarkSurface ? 'text-brand-lime' : 'text-brand-forest'
            }`}
          >
            Est. {COMPANY_INFO.establishedYear} • Chennai
          </span>
        </span>
      )}
    </span>
  );
}
