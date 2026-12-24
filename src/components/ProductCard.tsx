import { Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Price, RatingStars } from './shared';
import type { Product } from '../types';

export function ProductCard({
  product,
  navigate,
}: {
  product: Product;
  navigate: (path: string) => void;
}) {
  const { tr, lang, addToCart } = useApp();
  const name = lang === 'ar' ? product.nameAr : product.nameFr;

  return (
    <article className="group bg-white rounded-3xl border border-forest-100 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
      <div className="relative block aspect-square overflow-hidden bg-ivory-200">
        <button
          onClick={() => navigate(`/product/${product.id}`)}
          className="block h-full w-full"
          aria-label={name}
        >
          <img
            src={product.image}
            alt={name}
            loading="lazy"
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </button>
        {(product.badgeAr || product.oldPriceTnd) && (
          <div className="absolute top-3 start-3 flex flex-col items-start gap-2">
            {product.badgeAr && (
              <span className="rounded-full bg-forest-900/90 text-gold-300 text-[10px] font-bold px-3 py-1.5 tracking-wide">
                {lang === 'ar' ? product.badgeAr : product.badgeFr}
              </span>
            )}
            {product.oldPriceTnd && (
              <span className="rounded-full bg-gold-500 text-white text-[10px] font-bold px-2.5 py-1.5">
                -{Math.round((1 - product.priceTnd / product.oldPriceTnd) * 100)}%
              </span>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-4 gap-2.5">
        <h3 className="text-start text-sm font-bold text-forest-900 leading-snug line-clamp-2">
          <button
            onClick={() => navigate(`/product/${product.id}`)}
            className="hover:text-gold-700 transition-colors"
          >
            {name}
          </button>
        </h3>

        <div className="flex items-center gap-2">
          <RatingStars rating={product.rating} />
          <span className="text-[11px] text-forest-500">
            ({tr('demoReviews')})
          </span>
        </div>

        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <div className="min-w-0">
            {product.oldPriceTnd && (
              <span className="block text-xs text-forest-400 line-through">
                <Price value={product.oldPriceTnd} size="sm" />
              </span>
            )}
            <Price value={product.priceTnd} size="md" />
          </div>
          <button
            onClick={() => addToCart(product.id)}
            className="flex items-center justify-center h-10 w-10 rounded-full bg-forest-800 text-ivory-100 hover:bg-gold-600 hover:text-forest-950 transition-colors shadow-md shrink-0"
            aria-label={tr('wantIt')}
          >
            <Plus className="h-5 w-5" />
          </button>
        </div>
      </div>
    </article>
  );
}
