import { Star, StarHalf } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function formatTnd(v: number): string {
  return v.toFixed(3);
}

export function Price({
  value,
  size = 'md',
  className = '',
}: {
  value: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const { tr } = useApp();
  const sizes = { sm: 'text-sm', md: 'text-lg', lg: 'text-2xl md:text-3xl' };
  return (
    <span className={`inline-flex items-baseline gap-1 whitespace-nowrap ${className}`}>
      <span className={`font-display font-bold text-forest-900 ${sizes[size]}`}>
        {formatTnd(value)}
      </span>
      <span className="text-xs font-semibold text-gold-700">{tr('currency')}</span>
    </span>
  );
}

export function RatingStars({ rating, className = '' }: { rating: number; className?: string }) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.25 && rating - full < 0.85;
  const roundedFull = rating - full >= 0.85 ? full + 1 : full;
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-label={`${rating} / 5`}>
      {Array.from({ length: 5 }, (_, i) => {
        if (i < roundedFull) return <Star key={i} className="h-3.5 w-3.5 fill-gold-400 text-gold-400" />;
        if (i === roundedFull && half)
          return (
            <span key={i} className="relative inline-flex">
              <Star className="h-3.5 w-3.5 text-gold-300" />
              <StarHalf className="h-3.5 w-3.5 absolute inset-0 fill-gold-400 text-gold-400" />
            </span>
          );
        return <Star key={i} className="h-3.5 w-3.5 text-gold-300" />;
      })}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  desc,
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="text-center max-w-xl mx-auto mb-10 md:mb-14">
      {eyebrow && (
        <p className="text-gold-600 text-sm font-semibold tracking-widest uppercase mb-3">{eyebrow}</p>
      )}
      <h2 className="font-display text-3xl md:text-4xl font-semibold text-forest-900 leading-tight">
        {title}
      </h2>
      <span className="inline-block h-0.5 w-14 bg-gold-400 mt-4 mb-4 rounded-full" />
      {desc && <p className="text-forest-700/80 leading-relaxed">{desc}</p>}
    </div>
  );
}
