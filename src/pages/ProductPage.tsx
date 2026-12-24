import { useEffect, useState } from 'react';
import {
  ChevronRight,
  MessageCircle,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
} from 'lucide-react';
import { PRODUCTS } from '../data';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { Price, RatingStars } from '../components/shared';

export function ProductPage({
  productId,
  navigate,
}: {
  productId: string;
  navigate: (path: string) => void;
}) {
  const { tr, lang, addToCart, setCartOpen } = useApp();
  const product = PRODUCTS.find((p) => p.id === productId);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    setQty(1);
    window.scrollTo(0, 0);
  }, [productId]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <p className="font-display text-2xl font-bold text-forest-900 mb-6">{tr('noResults')}</p>
        <button
          onClick={() => navigate('/shop')}
          className="rounded-full bg-forest-800 text-ivory-100 px-8 py-3 text-sm font-bold hover:bg-forest-700 transition-colors"
        >
          {tr('backToShop')}
        </button>
      </div>
    );
  }

  const name = lang === 'ar' ? product.nameAr : product.nameFr;
  const desc = lang === 'ar' ? product.descAr : product.descFr;
  const catName = lang === 'ar' ? 'القسم' : 'Catégorie';
  const related = PRODUCTS.filter((p) => p.categoryId === product.categoryId && p.id !== product.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-forest-500 mb-8 font-semibold flex-wrap">
        <button onClick={() => navigate('/')} className="hover:text-gold-600 transition-colors">
          {tr('home')}
        </button>
        <ChevronRight className="h-3 w-3 rtl-flip" />
        <button onClick={() => navigate('/shop')} className="hover:text-gold-600 transition-colors">
          {tr('shop')}
        </button>
        <ChevronRight className="h-3 w-3 rtl-flip" />
        <span className="text-forest-800">{name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-14">
        {/* Image */}
        <div className="relative rounded-3xl overflow-hidden bg-ivory-200 aspect-square lg:aspect-auto lg:h-[560px] shadow-sm">
          <img src={product.image} alt={name} className="h-full w-full object-cover" />
          {product.badgeAr && (
            <span className="absolute top-4 start-4 rounded-full bg-forest-900/90 text-gold-300 text-xs font-bold px-4 py-2">
              {lang === 'ar' ? product.badgeAr : product.badgeFr}
            </span>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="flex items-center gap-3 mb-3">
            <span className="rounded-full bg-forest-50 text-forest-700 text-[11px] font-bold px-3 py-1.5">
              {catName}
            </span>
            {product.isNew && (
              <span className="rounded-full bg-gold-100 text-gold-700 text-[11px] font-bold px-3 py-1.5">
                {tr('newArrivals')}
              </span>
            )}
          </div>

          <h1 className="font-display text-2xl md:text-4xl font-semibold text-forest-900 leading-snug mb-4">
            {name}
          </h1>

          <div className="flex items-center gap-2 mb-5">
            <RatingStars rating={product.rating} className="scale-125 origin-right" />
            <span className="text-sm text-forest-600 font-semibold">
              {product.rating} · {tr('demoReviews')}
            </span>
          </div>

          <div className="flex items-end gap-3 mb-6">
            <Price value={product.priceTnd} size="lg" />
            {product.oldPriceTnd && (
              <span className="text-lg text-forest-400 line-through mb-1">
                <Price value={product.oldPriceTnd} size="sm" />
              </span>
            )}
          </div>

          <p className="text-forest-800/90 leading-relaxed mb-8">{desc}</p>

          {/* Quantity + actions */}
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <div className="flex items-center gap-2 rounded-full border-2 border-forest-200 bg-white px-2 py-1.5">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="p-2 rounded-full text-forest-700 hover:bg-ivory-200 transition-colors"
                aria-label="Decrease"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center font-bold text-forest-900">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="p-2 rounded-full text-forest-700 hover:bg-ivory-200 transition-colors"
                aria-label="Increase"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              onClick={() => {
                addToCart(product.id, qty);
                setCartOpen(true);
              }}
              className="flex-1 min-w-40 flex items-center justify-center gap-2 rounded-full bg-forest-800 px-6 py-3.5 text-sm font-bold text-ivory-100 hover:bg-forest-700 transition-colors shadow-md"
            >
              <ShoppingCart className="h-4 w-4" />
              {tr('buyNow')}
            </button>
          </div>

          {/* Trust badges */}
          <div className="grid sm:grid-cols-3 gap-3 border-t border-forest-100 pt-6">
            {[
              { icon: Truck, label: tr('feat2Title') },
              { icon: ShieldCheck, label: tr('feat3Title') },
              { icon: MessageCircle, label: tr('whatsappSupport') },
            ].map((b) => (
              <div key={b.label} className="flex items-center gap-2 text-xs font-semibold text-forest-700">
                <b.icon className="h-4 w-4 text-gold-600 shrink-0" />
                {b.label}
              </div>
            ))}
          </div>

          <p className="mt-6 rounded-2xl bg-gold-100/60 border border-gold-200 px-4 py-3 text-[11px] leading-relaxed text-forest-800">
            {tr('priceDemoNote')}
          </p>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16 md:mt-24">
          <h2 className="font-display text-2xl md:text-3xl font-semibold text-forest-900 mb-8">
            {tr('youMayAlsoLike')}
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} navigate={navigate} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
