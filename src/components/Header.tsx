import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { AppRoute } from '../types';

interface HeaderProps {
  currentView: AppRoute['view'];
  onNavigate: (route: AppRoute) => void;
}

export function Header({ currentView, onNavigate }: HeaderProps) {
  const { totalCount } = useCart();

  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 md:px-8 py-4 flex items-center justify-between gap-3 sm:gap-6 md:gap-8">
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate({ view: 'home' });
          }}
          className="font-headline text-title-md sm:text-headline-md uppercase tracking-tight text-light-on-surface whitespace-nowrap shrink-0"
        >
          NOVA STREET
        </a>

        <nav
          aria-label="Navigation principale"
          className="flex items-center gap-3 sm:gap-6 text-xs sm:text-body-md font-medium"
        >
          <a
            href="#/"
            aria-current={currentView === 'home' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ view: 'home' });
            }}
            className={`whitespace-nowrap shrink-0 uppercase tracking-wider transition-colors duration-100 underline-offset-4 hover:underline ${
              currentView === 'home'
                ? 'text-light-primary font-bold underline'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Accueil
          </a>
          <a
            href="#/catalogue"
            aria-current={currentView === 'catalogue' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ view: 'catalogue' });
            }}
            className={`whitespace-nowrap shrink-0 uppercase tracking-wider transition-colors duration-100 underline-offset-4 hover:underline ${
              currentView === 'catalogue' || currentView === 'product'
                ? 'text-light-primary font-bold underline'
                : 'text-light-on-surface-variant hover:text-light-on-surface'
            }`}
          >
            Collection
          </a>
        </nav>

        <a
          href="#/panier"
          onClick={(e) => {
            e.preventDefault();
            onNavigate({ view: 'cart' });
          }}
          aria-label={`Voir mon panier (${totalCount} ${totalCount > 1 ? 'articles' : 'article'})`}
          className="relative inline-flex items-center justify-center w-[44px] h-[44px] bg-light-surface-container-lowest text-light-on-surface border border-light-outline rounded-md hover:bg-light-surface-container transition-colors duration-100 shrink-0"
        >
          <ShoppingBag className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
          {totalCount > 0 && (
            <span
              aria-hidden="true"
              className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-[20px] px-1 bg-light-primary text-light-on-primary rounded-sm font-mono text-label-sm tabular-nums"
            >
              {totalCount}
            </span>
          )}
        </a>
      </div>
    </header>
  );
}
