import { ArrowRight } from 'lucide-react';

const VARIANT_CLASSES = {
  primary:
    'bg-brand-forest text-white hover:bg-brand-deep shadow-corporate hover:shadow-elevated border border-transparent',
  lime:
    'bg-brand-lime text-brand-deep hover:bg-[#b5f14f] font-bold shadow-md hover:shadow-lg border border-transparent focus-visible:ring-offset-brand-ink',
  outlineLight:
    'bg-brand-ink/55 text-white border border-white/50 hover:bg-brand-ink/75 hover:border-brand-lime/80 backdrop-blur-sm focus-visible:ring-offset-brand-ink',
  outlineDark:
    'bg-transparent text-brand-deep border border-brand-forest/35 hover:border-brand-forest hover:bg-brand-surface',
  dark:
    'bg-brand-deep text-white hover:bg-brand-ink border border-transparent shadow-sm',
};

const SIZE_CLASSES = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-5 py-3 text-sm sm:text-base gap-2',
  lg: 'px-7 py-3.5 text-base gap-2.5',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  type = 'button',
  showArrow = false,
  icon: Icon,
  className = '',
  disabled = false,
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed group active:scale-[0.99]';

  const classes = `${baseClasses} ${VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary} ${
    SIZE_CLASSES[size] || SIZE_CLASSES.md
  } ${className}`;

  const content = (
    <>
      {Icon && <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px] shrink-0" aria-hidden="true" />}
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes} {...props}>
      {content}
    </button>
  );
}
