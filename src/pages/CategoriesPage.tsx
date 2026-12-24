import { useEffect } from 'react';
import { ChefHat, Droplets, Layers, Package, Shirt, SprayCan } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data';
import { useApp } from '../context/AppContext';
import { SectionHeading } from '../components/shared';

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  ChefHat,
  Package,
  Droplets,
  SprayCan,
  Shirt,
  Layers,
};

export function CategoriesPage({ navigate }: { navigate: (path: string) => void }) {
  const { tr, lang } = useApp();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-16">
      <SectionHeading title={tr('shopByCategory')} desc={tr('shopByCategoryDesc')} />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {CATEGORIES.map((c) => {
          const Icon = categoryIcons[c.icon] ?? Package;
          const count = PRODUCTS.filter((p) => p.categoryId === c.id).length;
          return (
            <button
              key={c.id}
              onClick={() => navigate(`/shop?cat=${c.slug}`)}
              className="group relative overflow-hidden rounded-3xl text-start shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={c.image}
                  alt={lang === 'ar' ? c.nameAr : c.nameFr}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="flex items-center justify-center h-10 w-10 rounded-xl bg-gold-500/90 text-forest-950 mb-3">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display font-semibold text-ivory-100 text-lg">
                  {lang === 'ar' ? c.nameAr : c.nameFr}
                </h3>
                <p className="text-xs text-ivory-100/75 mt-1">
                  {lang === 'ar' ? c.taglineAr : c.taglineFr}
                </p>
                <p className="text-[11px] font-bold text-gold-300 mt-2">
                  {count} {tr('productsCount')}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
