import { motion } from 'framer-motion';

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  className = '',
}) {
  const isDark = theme === 'dark';
  const alignClass = align === 'center' ? 'text-center mx-auto items-center' : 'text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`flex flex-col max-w-3xl ${alignClass} ${className}`}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] mb-3 ${
            isDark ? 'text-brand-lime' : 'text-brand-forest'
          }`}
        >
          <span
            className={`h-0.5 w-6 rounded-full ${isDark ? 'bg-brand-lime' : 'bg-brand-forest'}`}
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </div>
      )}

      <h2
        className={`font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight leading-[1.15] ${
          isDark ? 'text-white' : 'text-brand-ink'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            isDark ? 'text-emerald-100/85' : 'text-brand-muted'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
