import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Price, formatTnd } from './shared';

export function CartDrawer() {
  const {
    isCartOpen,
    setCartOpen,
    cart,
    updateQty,
    removeFromCart,
    clearCart,
    cartTotal,
    getProduct,
    tr,
    lang,
  } = useApp();

  if (!isCartOpen) return null;

  const hasItems = cart.length > 0;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-forest-950/50 backdrop-blur-sm animate-fade-in"
        onClick={() => setCartOpen(false)}
      />

      {/* Panel */}
      <aside
        className={`absolute top-0 bottom-0 start-0 w-full max-w-md bg-ivory-50 shadow-2xl flex flex-col animate-slide-in-right`}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-forest-100">
          <h2 className="font-display text-xl font-semibold text-forest-900 flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-gold-600" />
            {tr('cart')}
          </h2>
          <button
            onClick={() => setCartOpen(false)}
            className="p-2 rounded-full hover:bg-ivory-200 text-forest-700 transition-colors"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {!hasItems ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center px-8 gap-3">
            <span className="flex items-center justify-center h-20 w-20 rounded-full bg-ivory-200 text-forest-400">
              <ShoppingBag className="h-9 w-9" />
            </span>
            <p className="font-semibold text-forest-900 text-lg">{tr('cartEmpty')}</p>
            <p className="text-sm text-forest-600/80 leading-relaxed">{tr('cartEmptyHint')}</p>
            <button
              onClick={() => setCartOpen(false)}
              className="mt-2 rounded-full bg-forest-800 text-ivory-100 px-6 py-2.5 text-sm font-semibold hover:bg-forest-700 transition-colors"
            >
              {tr('continueShopping')}
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {cart.map((item) => {
                const p = getProduct(item.productId);
                if (!p) return null;
                const name = lang === 'ar' ? p.nameAr : p.nameFr;
                return (
                  <div
                    key={item.productId}
                    className="flex gap-3 bg-white rounded-2xl border border-forest-100 p-3 shadow-sm"
                  >
                    <img
                      src={p.image}
                      alt={name}
                      className="h-20 w-20 rounded-xl object-cover shrink-0"
                      loading="lazy"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-forest-900 leading-snug line-clamp-2">
                        {name}
                      </p>
                      <p className="text-sm font-bold text-gold-700 mt-1">
                        <Price value={p.priceTnd} size="sm" />
                      </p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-1 rounded-full border border-forest-200 bg-ivory-100">
                          <button
                            onClick={() => updateQty(item.productId, item.quantity - 1)}
                            className="p-1.5 text-forest-700 hover:text-gold-600 transition-colors"
                            aria-label="Decrease"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-6 text-center text-sm font-bold text-forest-900">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQty(item.productId, item.quantity + 1)}
                            className="p-1.5 text-forest-700 hover:text-gold-600 transition-colors"
                            aria-label="Increase"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.productId)}
                          className="p-1.5 text-forest-400 hover:text-red-600 transition-colors"
                          aria-label={tr('remove')}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              <button
                onClick={clearCart}
                className="w-full text-xs font-semibold text-forest-500 hover:text-red-600 transition-colors py-1"
              >
                {tr('clearCart')}
              </button>
            </div>

            <div className="border-t border-forest-100 px-5 py-4 space-y-3 bg-ivory-100">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-forest-700">{tr('subtotal')}</span>
                <span className="font-display text-xl font-bold text-forest-900">
                <Price value={cartTotal} size="md" />
                </span>
              </div>
              <p className="text-[11px] text-forest-500 leading-relaxed">{tr('priceDemoNote')}</p>
              <button
                type="button"
                disabled
                aria-disabled="true"
                className="block w-full text-center rounded-full bg-forest-800/60 border border-forest-700 text-ivory-100/70 px-6 py-3.5 text-sm font-bold cursor-not-allowed"
              >
                {tr('checkout')}
              </button>
              <p className="text-[11px] text-center text-forest-500">{tr('noRealOrders')}</p>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export function Toast() {
  const { toast } = useApp();
  if (!toast) return null;
  return (
    <div className="fixed bottom-6 inset-x-0 z-[60] flex justify-center px-4 pointer-events-none">
      <div className="animate-fade-up rounded-full bg-forest-900 text-ivory-100 text-sm font-semibold px-5 py-3 shadow-xl flex items-center gap-2 max-w-full">
        <span className="h-2 w-2 rounded-full bg-gold-400 shrink-0" />
        <span className="truncate">{toast}</span>
      </div>
    </div>
  );
}
