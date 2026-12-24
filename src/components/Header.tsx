import { useEffect, useRef, useState } from 'react';
import { Globe, Menu, Search, ShoppingCart, Store, X } from 'lucide-react';
import { CATEGORIES } from '../data';
import { useApp } from '../context/AppContext';
import type { Language } from '../types';

export function Header({ navigate }: { navigate: (path: string) => void }) {
  const { lang, setLang, tr, cartCount, setCartOpen } = useApp();
  const [query, setQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
    setMobileMenu(false);
  };

  const navLinks = [
    { label: tr('home'), path: '/' },
    { label: tr('shop'), path: '/shop' },
    { label: tr('categories'), path: '/categories' },
    { label: tr('contact'), path: '/contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-ivory-50/95 backdrop-blur shadow-sm'
          : 'bg-ivory-50'
      }`}
    >
      <div className="bg-forest-900 text-ivory-100 text-center text-[11px] md:text-xs py-1.5 px-4 tracking-wide">
        {tr('demoBanner')}
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="flex items-center gap-3 md:gap-6 h-16 md:h-20">
          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 -mr-1 text-forest-900 hover:text-gold-600 transition-colors"
            onClick={() => setMobileMenu((v) => !v)}
            aria-label="Menu"
          >
            {mobileMenu ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          {/* Logo */}
          <button
            onClick={() => {
              navigate('/');
              setMobileMenu(false);
            }}
            className="flex items-center gap-2.5 shrink-0"
          >
            <span className="flex items-center justify-center h-10 w-10 md:h-11 md:w-11 rounded-xl bg-forest-800 text-gold-300 shadow-md">
              <Store className="h-5 w-5" />
            </span>
            <span className="text-start leading-tight">
              <span className="block font-display text-lg md:text-xl font-semibold text-forest-900">
                {tr('brand')}
              </span>
              <span className="block text-[10px] md:text-[11px] tracking-[0.2em] text-gold-600 font-semibold">
                {tr('brandLatin')}
              </span>
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6 mx-4">
            {navLinks.map((l) => (
              <button
                key={l.path}
                onClick={() => navigate(l.path)}
                className="text-sm font-semibold text-forest-800 hover:text-gold-600 transition-colors"
              >
                {l.label}
              </button>
            ))}
          </nav>

          {/* Search (desktop) */}
          <form onSubmit={submitSearch} className="hidden md:flex flex-1 max-w-md ms-auto relative">
            <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-forest-400" />
            <input
              ref={searchRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={tr('search')}
              className="w-full rounded-full border border-forest-200 bg-white/80 ps-10 pe-4 py-2.5 text-sm text-forest-900 placeholder:text-forest-400 focus:outline-none focus:ring-2 focus:ring-gold-300 focus:border-gold-300 transition"
            />
          </form>

          {/* Language toggle */}
          <button
            onClick={() => setLang((lang === 'ar' ? 'fr' : 'ar') as Language)}
            className="hidden sm:flex items-center gap-1.5 text-sm font-semibold text-forest-800 hover:text-gold-600 border border-forest-200 rounded-full px-3 py-2 transition-colors hover:border-gold-300"
          >
            <Globe className="h-4 w-4" />
            {lang === 'ar' ? 'FR' : 'ع'}
          </button>

          {/* Cart */}
          <button
            onClick={() => setCartOpen(true)}
            className="relative p-2.5 text-forest-900 hover:text-gold-600 transition-colors"
            aria-label={tr('cart')}
          >
            <ShoppingCart className="h-6 w-6" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -end-0.5 flex items-center justify-center h-5 min-w-5 px-1 rounded-full bg-gold-500 text-white text-[10px] font-bold shadow">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile panel */}
        {mobileMenu && (
          <div className="lg:hidden pb-4 border-t border-forest-100 animate-fade-in">
            <form onSubmit={submitSearch} className="relative mt-4 mb-3 md:hidden">
              <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-forest-400" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={tr('searchShort')}
                className="w-full rounded-full border border-forest-200 bg-white/80 ps-10 pe-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-gold-300"
              />
            </form>
            <nav className="flex flex-col">
              {navLinks.map((l) => (
                <button
                  key={l.path}
                  onClick={() => {
                    navigate(l.path);
                    setMobileMenu(false);
                  }}
                  className="text-start py-2.5 text-sm font-semibold text-forest-800 hover:text-gold-600 transition-colors"
                >
                  {l.label}
                </button>
              ))}
            </nav>
            <div className="mt-2 pt-3 border-t border-forest-100">
              <p className="text-[11px] font-semibold tracking-widest text-gold-600 uppercase mb-2">
                {tr('ourCategories')}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORIES.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      navigate(`/shop?cat=${c.slug}`);
                      setMobileMenu(false);
                    }}
                    className="text-start text-xs font-medium text-forest-700 bg-ivory-200 rounded-lg px-3 py-2 hover:bg-gold-100 transition-colors"
                  >
                    {lang === 'ar' ? c.nameAr : c.nameFr}
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={() => setLang((lang === 'ar' ? 'fr' : 'ar') as Language)}
              className="sm:hidden mt-3 flex items-center gap-2 text-sm font-semibold text-forest-800 border border-forest-200 rounded-full px-4 py-2"
            >
              <Globe className="h-4 w-4" />
              {lang === 'ar' ? 'Français' : 'العربية'}
            </button>
          </div>
        )}
      </div>
    </header>
  );
}
