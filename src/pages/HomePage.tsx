import { useEffect, useState } from 'react';
import {
  Award,
  ChevronDown,
  ChefHat,
  Droplets,
  Handshake,
  Layers,
  MessageCircle,
  Package,
  Shirt,
  Sparkles,
  SprayCan,
  Truck,
} from 'lucide-react';
import { BUNDLES, CATEGORIES, PRODUCTS } from '../data';
import { useApp } from '../context/AppContext';
import { ProductCard } from '../components/ProductCard';
import { Price, SectionHeading, formatTnd } from '../components/shared';

const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  ChefHat,
  Package,
  Droplets,
  SprayCan,
  Shirt,
  Layers,
};

export function HomePage({ navigate }: { navigate: (path: string) => void }) {
  const {
    tr,
    lang,
  } = useApp();
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 4);
  const newArrivals = PRODUCTS.filter((p) => p.isNew).slice(0, 4);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    { q: tr('q1'), a: tr('a1') },
    { q: tr('q2'), a: tr('a2') },
    { q: tr('q3'), a: tr('a3') },
    { q: tr('q4'), a: tr('a4') },
    { q: tr('q5'), a: tr('a5') },
  ];

  const features = [
    { icon: Award, title: tr('feat1Title'), desc: tr('feat1Desc') },
    { icon: Truck, title: tr('feat2Title'), desc: tr('feat2Desc') },
    { icon: Handshake, title: tr('feat3Title'), desc: tr('feat3Desc') },
    { icon: MessageCircle, title: tr('feat4Title'), desc: tr('feat4Desc') },
  ];

  const heroBadges = [tr('codAvailable'), tr('intlShipping'), tr('whatsappSupport')];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-forest-950 text-ivory-100">
        <img
          src="https://images.pexels.com/photos/20653872/pexels-photo-20653872.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-forest-950/70 via-forest-950/60 to-forest-950" />
        <div className="relative max-w-7xl mx-auto px-4 md:px-6 py-20 md:py-32 lg:py-40">
          <div className="max-w-2xl animate-fade-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold-400/40 bg-forest-900/60 px-4 py-1.5 text-xs font-semibold tracking-widest text-gold-300 mb-6">
              <Sparkles className="h-3.5 w-3.5" />
              {tr('brandLatin')} — {tr('topNote')}
            </p>
            <h1 className="font-display text-4xl md:text-6xl font-semibold leading-[1.15] mb-6">
              {tr('heroTitle1')}
              <span className="block text-gold-300">{tr('heroTitle2')}</span>
            </h1>
            <p className="text-ivory-100/85 text-base md:text-lg leading-relaxed mb-8 max-w-xl">
              {tr('heroDesc')}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => navigate('/shop')}
                className="rounded-full bg-gold-500 px-8 py-3.5 text-sm font-bold text-forest-950 hover:bg-gold-400 transition-colors shadow-lg shadow-gold-500/20"
              >
                {tr('shopNow')}
              </button>
              <button
                onClick={() => navigate('/categories')}
                className="rounded-full border border-ivory-100/40 px-8 py-3.5 text-sm font-bold text-ivory-100 hover:bg-ivory-100/10 transition-colors"
              >
                {tr('discoverCategories')}
              </button>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-10 text-xs text-ivory-100/70 font-semibold">
              {heroBadges.map((b) => (
                <span key={b} className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold-400" />
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <SectionHeading
          eyebrow={tr('categories')}
          title={tr('shopByCategory')}
          desc={tr('shopByCategoryDesc')}
        />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {CATEGORIES.map((c) => {
            const Icon = categoryIcons[c.icon] ?? Package;
            const count = PRODUCTS.filter((p) => p.categoryId === c.id).length;
            return (
              <button
                key={c.id}
                onClick={() => navigate(`/shop?cat=${c.slug}`)}
                className="group relative overflow-hidden rounded-3xl text-start shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={c.image}
                    alt={lang === 'ar' ? c.nameAr : c.nameFr}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                  <span className="flex items-center justify-center h-9 w-9 rounded-xl bg-gold-500/90 text-forest-950 mb-2">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-bold text-ivory-100 text-sm md:text-base leading-tight">
                    {lang === 'ar' ? c.nameAr : c.nameFr}
                  </h3>
                  <p className="text-[11px] md:text-xs text-ivory-100/70 mt-0.5">
                    {count} {tr('productsCount')}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* BEST SELLERS */}
      <section className="bg-white/60 border-y border-forest-100 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <SectionHeading
            eyebrow={tr('bestSellers')}
            title={tr('bestSellers')}
            desc={tr('bestSellersDesc')}
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {bestSellers.map((p) => (
              <ProductCard key={p.id} product={p} navigate={navigate} />
            ))}
          </div>
          <div className="text-center mt-10">
            <button
              onClick={() => navigate('/shop')}
              className="rounded-full border-2 border-forest-800 px-8 py-3 text-sm font-bold text-forest-800 hover:bg-forest-800 hover:text-ivory-100 transition-colors"
            >
              {tr('viewAll')}
            </button>
          </div>
        </div>
      </section>

      {/* NEW ARRIVALS */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <SectionHeading
          eyebrow={tr('newArrivals')}
          title={tr('newArrivals')}
          desc={tr('newArrivalsDesc')}
        />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {newArrivals.map((p) => (
            <ProductCard key={p.id} product={p} navigate={navigate} />
          ))}
        </div>
      </section>

      {/* SPECIAL BUNDLES */}
      <section className="bg-forest-950 py-16 md:py-24 text-ivory-100">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center max-w-xl mx-auto mb-10 md:mb-14">
            <p className="text-gold-400 text-sm font-semibold tracking-widest uppercase mb-3">
              {tr('specialBundles')}
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-semibold leading-tight">
              {tr('specialBundles')}
            </h2>
            <span className="inline-block h-0.5 w-14 bg-gold-400 mt-4 mb-4 rounded-full" />
            <p className="text-ivory-100/70">{tr('bundlesDesc')}</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {BUNDLES.map((b) => (
              <article
                key={b.id}
                className="group bg-forest-900 rounded-3xl overflow-hidden border border-forest-800 hover:border-gold-400/50 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={b.image}
                    alt={lang === 'ar' ? b.nameAr : b.nameFr}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-semibold text-ivory-100">
                    {lang === 'ar' ? b.nameAr : b.nameFr}
                  </h3>
                  <p className="text-sm text-ivory-100/70 mt-2 leading-relaxed">
                    {lang === 'ar' ? b.descAr : b.descFr}
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {(lang === 'ar' ? b.itemsAr : b.itemsFr).map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-ivory-100/80">
                        <span className="h-1 w-1 rounded-full bg-gold-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-forest-800">
                    <div>
                      <span className="block text-xs text-ivory-100/50 line-through">
                        <Price value={b.oldPriceTnd} size="sm" className="!text-ivory-100/50" />
                      </span>
                      <Price
                        value={b.priceTnd}
                        size="md"
                        className="!text-gold-300 [&>span:first-child]:!text-gold-300"
                      />
                    </div>
                    <span className="rounded-full bg-gold-500/15 text-gold-300 text-[11px] font-bold px-3 py-1.5 whitespace-nowrap">
                      {tr('save')} {formatTnd(b.oldPriceTnd - b.priceTnd)} {tr('currency')}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="text-center text-xs text-ivory-100/50 mt-8">{tr('demoExplain')}</p>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-24">
        <SectionHeading title={tr('whyChooseUs')} desc={tr('whyDesc')} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-3xl border border-forest-100 p-6 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <span className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-forest-50 text-forest-700 mb-4">
                <f.icon className="h-6 w-6" />
              </span>
              <h3 className="font-bold text-forest-900 mb-2">{f.title}</h3>
              <p className="text-sm text-forest-700/80 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white/60 border-t border-forest-100 py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <SectionHeading title={tr('faq')} desc={tr('faqDesc')} />
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div
                key={i}
                className="bg-ivory-50 rounded-2xl border border-forest-100 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-start"
                >
                  <span className="font-bold text-forest-900 text-sm md:text-base">{f.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 text-gold-600 shrink-0 transition-transform duration-300 ${
                      openFaq === i ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === i && (
                  <p className="px-5 pb-5 text-sm text-forest-700/85 leading-relaxed animate-fade-in">
                    {f.a}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
