import StatCard from '../components/StatCard';
import { TRUST_HIGHLIGHTS } from '../data/company';

export default function TrustHighlights() {
  return (
    <section
      id="highlights"
      aria-label="Company Highlights"
      className="relative bg-brand-surface py-14 sm:py-16 border-b border-emerald-950/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {TRUST_HIGHLIGHTS.map((item, idx) => (
            <StatCard key={item.id} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
