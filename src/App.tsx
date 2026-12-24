import { useCallback, useEffect, useState } from 'react';
import { AppProvider } from './context/AppContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CartDrawer, Toast } from './components/CartDrawer';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductPage } from './pages/ProductPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { ContactPage } from './pages/ContactPage';

function parsePath(): { path: string; query: URLSearchParams } {
  const hash = window.location.hash.slice(1) || '/';
  const [path, search] = hash.split('?');
  return { path: path || '/', query: new URLSearchParams(search ?? '') };
}

function Shell() {
  const [route, setRoute] = useState(parsePath);

  useEffect(() => {
    const onHash = () => setRoute(parsePath());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const navigate = useCallback((to: string) => {
    window.location.hash = to;
    window.scrollTo(0, 0);
  }, []);

  const { path, query } = route;

  const page = (() => {
    if (path === '/' || path === '') return <HomePage navigate={navigate} />;
    if (path === '/shop')
      return (
        <ShopPage
          navigate={navigate}
          initialQuery={query.get('q') ?? ''}
          initialCategory={query.get('cat') ?? 'all'}
        />
      );
    if (path.startsWith('/product/'))
      return <ProductPage productId={path.replace('/product/', '')} navigate={navigate} />;
    if (path === '/categories') return <CategoriesPage navigate={navigate} />;
    if (path === '/contact') return <ContactPage />;
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <p className="font-display text-3xl font-bold text-forest-900 mb-4">404</p>
        <button
          onClick={() => navigate('/')}
          className="rounded-full bg-forest-800 text-ivory-100 px-8 py-3 text-sm font-bold hover:bg-forest-700 transition-colors"
        >
          Home
        </button>
      </div>
    );
  })();

  return (
    <div className="min-h-screen flex flex-col">
      <Header navigate={navigate} />
      <main className="flex-1">{page}</main>
      <Footer navigate={navigate} />
      <CartDrawer />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
