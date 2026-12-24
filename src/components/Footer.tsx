import { Clock, Globe, MapPin, MessageCircle, Store } from 'lucide-react';
import { CATEGORIES } from '../data';
import { useApp } from '../context/AppContext';

export function Footer({ navigate }: { navigate: (path: string) => void }) {
  const { tr, lang, openDemoNotice } = useApp();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-950 text-ivory-100/90">
      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-14 pb-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="flex items-center justify-center h-10 w-10 rounded-xl bg-forest-800 text-gold-300">
                <Store className="h-5 w-5" />
              </span>
              <span className="leading-tight">
                <span className="block font-display text-lg font-semibold text-ivory-100">
                  {tr('brand')}
                </span>
                <span className="block text-[10px] tracking-[0.2em] text-gold-400 font-semibold">
                  {tr('brandLatin')}
                </span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-ivory-100/70">{tr('footerAbout')}</p>
            <div className="flex items-center gap-2 mt-4">
              <button
                type="button"
                onClick={openDemoNotice}
                className="flex items-center gap-1.5 rounded-full bg-forest-800 hover:bg-gold-600 hover:text-forest-950 transition-colors px-4 py-2 text-xs font-bold"
              >
                <MessageCircle className="h-4 w-4" />
                {tr('whatsappDemo')}
              </button>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-bold tracking-widest text-gold-400 uppercase mb-4">
              {tr('quickLinks')}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: tr('home'), path: '/' },
                { label: tr('shop'), path: '/shop' },
                { label: tr('categories'), path: '/categories' },
                { label: tr('contact'), path: '/contact' },
              ].map((l) => (
                <li key={l.path}>
                  <button
                    onClick={() => navigate(l.path)}
                    className="text-ivory-100/70 hover:text-gold-300 transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-bold tracking-widest text-gold-400 uppercase mb-4">
              {tr('ourCategories')}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {CATEGORIES.map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => navigate(`/shop?cat=${c.slug}`)}
                    className="text-ivory-100/70 hover:text-gold-300 transition-colors text-start"
                  >
                    {lang === 'ar' ? c.nameAr : c.nameFr}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold tracking-widest text-gold-400 uppercase mb-4">
              {tr('contactInfo')}
            </h3>
            <div className="rounded-2xl border border-forest-800 bg-forest-900/60 p-4">
              <ul className="space-y-3 text-sm text-ivory-100/70">
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 mt-0.5 text-gold-400 shrink-0" />
                  <span>{tr('contactPending')}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Globe className="h-4 w-4 mt-0.5 text-gold-400 shrink-0" />
                  <span>{tr('intlShipping')}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MessageCircle className="h-4 w-4 mt-0.5 text-gold-400 shrink-0" />
                  <span>{tr('whatsappSupport')}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 mt-0.5 text-gold-400 shrink-0" />
                  <span>{tr('noRealOrders')}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-forest-800/60 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-ivory-100/50">
          <p>
            © {year} DAR SMART — {tr('rightsReserved')}
          </p>
          <p className="flex items-center gap-1.5">
            {tr('madeWith')}
            <span className="text-gold-400">•</span>
            {tr('topNote')}
          </p>
        </div>
      </div>
    </footer>
  );
}
