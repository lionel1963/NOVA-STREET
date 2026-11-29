import { useRef, useState, type KeyboardEvent } from 'react';
import { PRODUCTS } from '../data/catalog';
import { AppRoute, ProductCategory } from '../types';
import { ResilientImage } from '../components/ResilientImage';

type FilterType = 'all' | ProductCategory;

interface CataloguePageProps {
  onNavigate: (route: AppRoute) => void;
}

const FILTERS: { value: FilterType; label: string; announcement: string }[] = [
  { value: 'all', label: 'TOUT', announcement: 'Tout' },
  { value: 'hauts', label: 'HAUTS', announcement: 'Hauts' },
  { value: 'bas', label: 'BAS', announcement: 'Bas' },
];

export function CataloguePage({ onNavigate }: CataloguePageProps) {
  const [filter, setFilter] = useState<FilterType>('all');
  const filterRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const visibleProducts =
    filter === 'all' ? PRODUCTS : PRODUCTS.filter((p) => p.category === filter);

  const activeFilterObj = FILTERS.find((f) => f.value === filter) ?? FILTERS[0];

  const handleFilterKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const nextIndex = (index + 1) % FILTERS.length;
      setFilter(FILTERS[nextIndex].value);
      filterRefs.current[nextIndex]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prevIndex = (index - 1 + FILTERS.length) % FILTERS.length;
      setFilter(FILTERS[prevIndex].value);
      filterRefs.current[prevIndex]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      setFilter(FILTERS[0].value);
      filterRefs.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      const lastIndex = FILTERS.length - 1;
      setFilter(FILTERS[lastIndex].value);
      filterRefs.current[lastIndex]?.focus();
    }
  };

  return (
    <main className="flex-1 max-w-[1280px] w-full mx-auto px-6 md:px-8 py-8 flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-light-outline pb-4">
        <div className="flex flex-col gap-1">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-light-on-surface">
            LA COLLECTION
          </h1>
          <p className="font-mono text-label-sm text-light-on-surface-variant">
            FILTRE ACTIF : {activeFilterObj.label} · {visibleProducts.length} PIÈCE
            {visibleProducts.length > 1 ? 'S' : ''} · VISUELS ET PRIX FICTIFS D&apos;EXEMPLE
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex items-center gap-2" role="group" aria-label="Filtrer par catégorie">
          {FILTERS.map((f, index) => {
            const active = filter === f.value;
            return (
              <button
                key={f.value}
                ref={(el) => {
                  filterRefs.current[index] = el;
                }}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(f.value)}
                onKeyDown={(e) => handleFilterKeyDown(e, index)}
                className={`min-h-[44px] px-4 py-2 border border-light-outline rounded-md font-label text-label-lg uppercase transition-colors duration-100 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-light-secondary text-light-on-secondary underline underline-offset-4'
                    : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        Filtre actif : {activeFilterObj.announcement}. {visibleProducts.length} pièce
        {visibleProducts.length > 1 ? 's' : ''} affichée
        {visibleProducts.length > 1 ? 's' : ''}.
      </p>

      {/* 4-Column Product Grid */}
      <section
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch"
        aria-label="Produits de la collection"
      >
        {visibleProducts.map((product, index) => {
          const primaryVariant = product.variants[0];
          const productHref = `#/produit/${product.id}`;

          return (
            <article
              key={product.id}
              className="h-full bg-light-surface-container-lowest border border-light-outline rounded-md flex flex-col justify-between overflow-hidden transition-transform duration-150 hover:-translate-y-0.5"
            >
              <a
                href={productHref}
                tabIndex={-1}
                aria-hidden="true"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ view: 'product', productId: product.id });
                }}
                className="relative aspect-[3/4] w-full bg-light-surface-container-low border-b border-light-outline overflow-hidden block"
              >
                <ResilientImage
                  src={primaryVariant.image}
                  alt={primaryVariant.alt}
                  loading={index >= 2 ? 'lazy' : 'eager'}
                  decoding="async"
                  width={896}
                  height={1200}
                  className="w-full h-full object-cover"
                />
              </a>

              <div className="p-4 flex flex-col gap-1.5 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <h2 className="font-title text-title-md uppercase text-light-on-surface">
                    <a
                      href={productHref}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate({ view: 'product', productId: product.id });
                      }}
                      className="hover:underline underline-offset-4"
                    >
                      {product.name}
                    </a>
                  </h2>
                  <span className="font-mono text-mono-price tabular-nums text-light-on-surface whitespace-nowrap">
                    {product.price} €
                  </span>
                </div>
                <span className="font-mono text-label-sm text-light-on-surface-variant">
                  {product.categoryLabel}
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty pt-1">
                  {product.shortNote}
                </p>
              </div>

              <footer className="px-4 pb-4">
                <a
                  href={productHref}
                  aria-label={`Voir le produit ${product.name}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate({ view: 'product', productId: product.id });
                  }}
                  className="w-full inline-flex items-center justify-center min-h-[44px] px-3 py-2 bg-light-secondary text-light-on-secondary border border-light-outline rounded-md font-label text-label-lg uppercase hover:bg-light-primary hover:text-light-on-primary transition-colors duration-100 whitespace-nowrap"
                >
                  VOIR LE PRODUIT
                </a>
              </footer>
            </article>
          );
        })}
      </section>
    </main>
  );
}
