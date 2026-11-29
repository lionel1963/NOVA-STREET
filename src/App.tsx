import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { CartProvider } from './context/CartContext';
import { PRODUCTS } from './data/catalog';
import { CartPage } from './pages/CartPage';
import { CataloguePage } from './pages/CataloguePage';
import { HomePage } from './pages/HomePage';
import { ProductPage } from './pages/ProductPage';
import { AppRoute } from './types';

function parseRouteFromHash(): AppRoute {
  const normalized = window.location.hash.replace(/^#\/?/, '').replace(/\/+$/, '');
  if (normalized === 'catalogue') {
    return { view: 'catalogue' };
  }
  if (normalized === 'panier') {
    return { view: 'cart' };
  }
  if (normalized.startsWith('produit/')) {
    const productId = normalized.slice('produit/'.length);
    if (PRODUCTS.some((p) => p.id === productId)) {
      return { view: 'product', productId };
    }
  }
  return { view: 'home' };
}

function routeToHash(route: AppRoute): string {
  switch (route.view) {
    case 'home':
      return '#/';
    case 'catalogue':
      return '#/catalogue';
    case 'product':
      return `#/produit/${route.productId}`;
    case 'cart':
      return '#/panier';
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseRouteFromHash());

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = (nextRoute: AppRoute) => {
    const targetHash = routeToHash(nextRoute);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  };

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col justify-between bg-light-surface text-light-on-surface">
        <Header currentView={route.view} onNavigate={navigate} />

        {route.view === 'home' && <HomePage onNavigate={navigate} />}
        {route.view === 'catalogue' && <CataloguePage onNavigate={navigate} />}
        {route.view === 'product' && (
          <ProductPage productId={route.productId} onNavigate={navigate} />
        )}
        {route.view === 'cart' && <CartPage onNavigate={navigate} />}

        <Footer />
      </div>
    </CartProvider>
  );
}
