import { useEffect, useState } from 'react';
import { Clock, Globe, MapPin, MessageCircle, Send, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { SectionHeading } from '../components/shared';

export function ContactPage() {
  const { tr, lang } = useApp();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const items = [
    { icon: MapPin, label: tr('contactPending') },
    { icon: Clock, label: tr('noRealOrders') },
    { icon: Globe, label: tr('intlShipping') },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-16">
      <SectionHeading title={tr('contact')} desc={tr('contactPending')} />

      <div className="grid md:grid-cols-2 gap-8 items-stretch">
        {/* Info card */}
        <div className="bg-forest-950 text-ivory-100 rounded-3xl p-8 md:p-10 flex flex-col justify-between gap-8">
          <div className="space-y-5">
            {items.map((item) => (
              <div key={item.label} className="flex items-start gap-3.5">
                <span className="flex items-center justify-center h-10 w-10 rounded-xl bg-forest-800 text-gold-300 shrink-0">
                  <item.icon className="h-5 w-5" />
                </span>
                <p className="text-sm leading-relaxed pt-2">{item.label}</p>
              </div>
            ))}
            <div className="flex items-start gap-3.5">
              <span className="flex items-center justify-center h-10 w-10 rounded-xl bg-forest-800 text-gold-300 shrink-0">
                <MessageCircle className="h-5 w-5" />
              </span>
              <p className="text-sm leading-relaxed pt-2">{tr('whatsappSupport')}</p>
            </div>
          </div>
          <button
            type="button"
            disabled
            aria-disabled="true"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-800/60 border border-forest-700 px-8 py-3.5 text-sm font-bold text-ivory-100/70 cursor-not-allowed"
          >
            <MessageCircle className="h-4 w-4" />
            {tr('whatsappDemo')}
          </button>
        </div>

        {/* Message form (demo only) */}
        <div className="bg-white rounded-3xl border border-forest-100 p-8 md:p-10 shadow-sm">
          <h3 className="font-display text-xl font-semibold text-forest-900 mb-6 flex items-center gap-2">
            <Send className="h-5 w-5 text-gold-600" />
            {tr('contact')}
          </h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              window.alert(tr('noRealOrders'));
            }}
            className="space-y-4"
          >
            {[
              { label: langKey('name'), type: 'text' },
              { label: langKey('phone'), type: 'tel' },
            ].map((f) => (
              <div key={f.label}>
                <label className="block text-xs font-bold text-forest-700 mb-1.5">{f.label}</label>
                <input
                  type={f.type}
                  required
                  className="w-full rounded-xl border border-forest-200 bg-ivory-50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold-300"
                />
              </div>
            ))}
            <div>
              <label className="block text-xs font-bold text-forest-700 mb-1.5">
                {langKey('message')}
              </label>
              <textarea
                rows={4}
                required
                className="w-full rounded-xl border border-forest-200 bg-ivory-50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold-300 resize-none"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-forest-800 px-6 py-3.5 text-sm font-bold text-ivory-100 hover:bg-forest-700 transition-colors"
            >
              {tr('contact')}
            </button>
            <p className="text-[11px] text-forest-500 leading-relaxed text-center flex items-center justify-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
              {tr('noRealOrders')}
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

// Small helper to keep the demo form labels localized without expanding the translation table
function langKey(key: 'name' | 'phone' | 'message'): string {
  const map = {
    name: { ar: 'الاسم', fr: 'Nom' },
    phone: { ar: 'الهاتف', fr: 'Téléphone' },
    message: { ar: 'الرسالة', fr: 'Message' },
  };
  const lang = document.documentElement.lang === 'fr' ? 'fr' : 'ar';
  return map[key][lang];
}
