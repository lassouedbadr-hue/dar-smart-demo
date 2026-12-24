import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import type { Product } from '../types';

type SortKey = 'featured' | 'priceAsc' | 'priceDesc' | 'newest';

export function ShopPage({
  navigate,
  initialQuery,
  initialCategory,
}: {
  navigate: (path: string) => void;
  initialQuery?: string;
  initialCategory?: string;
}) {
  const { tr, lang } = useApp();
  const [query, setQuery] = useState(initialQuery ?? '');
  const [catSlug, setCatSlug] = useState(initialCategory ?? 'all');
  const [sort, setSort] = useState<SortKey>('featured');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    setQuery(initialQuery ?? '');
    setCatSlug(initialCategory ?? 'all');
  }, [initialQuery, initialCategory]);

  const matchCategory = (p: Product) => {
    if (catSlug === 'all') return true;
    const c = CATEGORIES.find((c) => c.slug === catSlug);
    return !!c && p.categoryId === c.id;
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (!matchCategory(p)) return false;
      if (!q) return true;
      return (
        p.nameAr.toLowerCase().includes(q) ||
        p.nameFr.toLowerCase().includes(q) ||
        p.descAr.toLowerCase().includes(q) ||
        p.descFr.toLowerCase().includes(q)
      );
    });
    switch (sort) {
      case 'priceAsc':
        list = [...list].sort((a, b) => a.priceTnd - b.priceTnd);
        break;
      case 'priceDesc':
        list = [...list].sort((a, b) => b.priceTnd - a.priceTnd);
        break;
      case 'newest':
        list = [...list].sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew));
        break;
      default:
        list = [...list].sort(
          (a, b) => Number(!!b.isBestSeller) - Number(!!a.isBestSeller)
        );
    }
    return list;
  }, [query, catSlug, sort, lang]);

  const categoryButtons = [{ slug: 'all', nameAr: tr('allCategories'), nameFr: tr('allCategories') }, ...CATEGORIES];

  const filterPanel = (
    <div className="space-y-6">
      <div>
        <h3 className="text-xs font-bold tracking-widest text-gold-600 uppercase mb-3">
          {tr('category')}
        </h3>
        <div className="flex flex-col gap-1.5">
          {categoryButtons.map((c) => {
            const count =
              c.slug === 'all'
                ? PRODUCTS.length
                : PRODUCTS.filter((p) => {
                    const cat = CATEGORIES.find((cc) => cc.slug === c.slug);
                    return cat && p.categoryId === cat.id;
                  }).length;
            const active = catSlug === c.slug;
            return (
              <button
                key={c.slug}
                onClick={() => {
                  setCatSlug(c.slug);
                  setShowFilters(false);
                }}
                className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-forest-800 text-ivory-100 shadow'
                    : 'text-forest-800 hover:bg-ivory-200'
                }`}
              >
                <span>{lang === 'ar' ? c.nameAr : c.nameFr}</span>
                <span
                  className={`text-[11px] rounded-full px-2 py-0.5 ${
                    active ? 'bg-forest-700 text-gold-300' : 'bg-ivory-200 text-forest-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <div>
        <h3 className="text-xs font-bold tracking-widest text-gold-600 uppercase mb-3">
          {tr('sortBy')}
        </h3>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortKey)}
          className="w-full rounded-xl border border-forest-200 bg-white px-4 py-2.5 text-sm font-semibold text-forest-900 focus:outline-none focus:ring-2 focus:ring-gold-300"
        >
          <option value="featured">{tr('sortFeatured')}</option>
          <option value="priceAsc">{tr('sortPriceAsc')}</option>
          <option value="priceDesc">{tr('sortPriceDesc')}</option>
          <option value="newest">{tr('sortNewest')}</option>
        </select>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
      {/* Page header */}
      <div className="mb-8">
        <p className="text-gold-600 text-xs font-bold tracking-widest uppercase mb-2">{tr('shop')}</p>
        <h1 className="font-display text-3xl md:text-4xl font-semibold text-forest-900">
          {tr('shop')}
        </h1>
        <p className="text-sm text-forest-600/80 mt-2">{tr('priceDemoNote')}</p>
      </div>

      {/* Search + mobile filter toggle */}
      <div className="flex gap-3 mb-8">
        <div className="relative flex-1">
          <Search className="absolute start-4 top-1/2 -translate-y-1/2 h-4 w-4 text-forest-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tr('search')}
            className="w-full rounded-full border border-forest-200 bg-white ps-11 pe-10 py-3 text-sm text-forest-900 placeholder:text-forest-400 focus:outline-none focus:ring-2 focus:ring-gold-300 shadow-sm"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="absolute end-3 top-1/2 -translate-y-1/2 p-1 text-forest-400 hover:text-forest-800"
              aria-label="Clear"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
        <button
          onClick={() => setShowFilters((v) => !v)}
          className="lg:hidden flex items-center gap-2 rounded-full border border-forest-200 bg-white px-4 py-3 text-sm font-bold text-forest-800 shadow-sm"
        >
          <SlidersHorizontal className="h-4 w-4" />
          {tr('filters')}
        </button>
      </div>

      <div className="flex gap-8">
        {/* Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-32 bg-white rounded-3xl border border-forest-100 p-5 shadow-sm">
            {filterPanel}
          </div>
        </aside>

        {/* Mobile filter panel */}
        {showFilters && (
          <div className="lg:hidden fixed inset-0 z-50" role="dialog" aria-modal="true">
            <div
              className="absolute inset-0 bg-forest-950/50 backdrop-blur-sm"
              onClick={() => setShowFilters(false)}
            />
            <div className="absolute bottom-0 inset-x-0 rounded-t-3xl bg-ivory-50 p-6 max-h-[80vh] overflow-y-auto animate-fade-up">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display text-lg font-bold text-forest-900">{tr('filters')}</h2>
                <button
                  onClick={() => setShowFilters(false)}
                  className="p-2 rounded-full hover:bg-ivory-200"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {filterPanel}
              <button
                onClick={() => setShowFilters(false)}
                className="w-full mt-6 rounded-full bg-forest-800 text-ivory-100 py-3 text-sm font-bold"
              >
                {results.length} {tr('productsCount')}
              </button>
            </div>
          </div>
        )}

        {/* Results */}
        <div className="flex-1">
          {results.length === 0 ? (
            <div className="text-center py-20">
              <Search className="h-12 w-12 mx-auto text-forest-300 mb-4" />
              <p className="font-bold text-forest-900 text-lg mb-1">{tr('noResults')}</p>
              <p className="text-sm text-forest-600/80">{tr('tryDifferent')}</p>
            </div>
          ) : (
            <>
              <p className="text-xs text-forest-500 mb-4 font-semibold">
                {results.length} {tr('productsCount')}
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                {results.map((p) => (
                  <ProductCard key={p.id} product={p} navigate={navigate} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
