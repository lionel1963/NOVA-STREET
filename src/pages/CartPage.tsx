import { useState } from 'react';
import { FileText, ShoppingBag } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { useCart } from '../context/CartContext';
import { AppRoute } from '../types';

interface CartPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function CartPage({ onNavigate }: CartPageProps) {
  const { items, totalCount, subtotal, updateQty, removeItem, clearCart } = useCart();
  const [showSummary, setShowSummary] = useState<boolean>(false);

  const handleRemoveItem = (
    productId: string,
    color: string,
    size: (typeof items)[number]['size']
  ) => {
    if (items.length <= 1) {
      setShowSummary(false);
    }
    removeItem(productId, color, size);
  };

  return (
    <main className="flex-1 max-w-[1280px] w-full mx-auto px-6 md:px-8 py-8 flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-light-outline pb-4">
        <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg uppercase text-light-on-surface">
          MON PANIER
        </h1>
        <span className="font-mono text-label-sm text-light-on-surface-variant">
          PANIER INDICATIF · SANS COMMANDE NI PAIEMENT
        </span>
      </div>

      {items.length === 0 ? (
        <section
          aria-live="polite"
          className="p-12 bg-light-surface-container-lowest border border-light-outline rounded-md flex flex-col items-center text-center gap-4"
        >
          <ShoppingBag
            className="w-12 h-12 text-light-on-surface-variant stroke-[1.5]"
            aria-hidden="true"
          />
          <h2 className="font-headline text-headline-md uppercase text-light-on-surface">
            Votre panier est vide.
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant">
            Découvrez nos pièces et sélectionnez vos articles.
          </p>
          <a
            href="#/catalogue"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ view: 'catalogue' });
            }}
            className="inline-flex items-center justify-center min-h-[48px] px-8 py-3 bg-light-primary text-light-on-primary border border-light-outline rounded-md font-label text-label-lg uppercase tracking-wider hover:bg-light-primary-container transition-colors duration-100 whitespace-nowrap"
          >
            DÉCOUVRIR LA COLLECTION
          </a>
        </section>
      ) : showSummary ? (
        <section
          aria-live="polite"
          className="p-6 md:p-8 bg-light-surface-container-lowest border border-light-outline rounded-md flex flex-col gap-6"
        >
          <div className="flex items-start gap-3">
            <span className="inline-flex items-center justify-center w-10 h-10 bg-light-secondary text-light-on-secondary rounded-md shrink-0">
              <FileText className="w-5 h-5 stroke-[1.75]" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-md uppercase text-light-on-surface">
                Récapitulatif indicatif (sans commande)
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Estimation à titre d&apos;exemple uniquement : aucune commande n&apos;a été passée,
                aucun paiement n&apos;est demandé et aucun compte n&apos;est requis.
              </p>
            </div>
          </div>

          <div className="border-t border-b border-light-outline py-4 flex flex-col gap-3">
            {items.map((item) => (
              <div
                key={`${item.productId}-${item.color}-${item.size}`}
                className="flex items-baseline justify-between gap-4 font-body text-body-md"
              >
                <span>
                  {item.quantity} × {item.name} ({item.size} · {item.color})
                </span>
                <span className="font-mono tabular-nums font-semibold whitespace-nowrap">
                  {item.price * item.quantity} €
                </span>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-4 pt-3 border-t border-light-outline-variant">
              <span className="font-title text-title-md uppercase">
                Total indicatif ({items.length}{' '}
                {items.length > 1 ? 'références' : 'référence'} · {totalCount}{' '}
                {totalCount > 1 ? 'articles' : 'article'})
              </span>
              <span className="font-mono text-mono-price tabular-nums whitespace-nowrap">
                {subtotal} €
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowSummary(false)}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 bg-light-secondary text-light-on-secondary border border-light-outline rounded-md font-label text-label-lg uppercase hover:bg-light-primary hover:text-light-on-primary transition-colors duration-100 whitespace-nowrap cursor-pointer"
            >
              MODIFIER MON PANIER
            </button>
            <a
              href="#/catalogue"
              onClick={(e) => {
                e.preventDefault();
                setShowSummary(false);
                onNavigate({ view: 'catalogue' });
              }}
              className="inline-flex items-center justify-center min-h-[48px] px-6 py-3 bg-light-surface-container-lowest text-light-on-surface border border-light-outline rounded-md font-label text-label-lg uppercase hover:bg-light-surface-container transition-colors duration-100 whitespace-nowrap"
            >
              RETOUR AU CATALOGUE
            </a>
          </div>
        </section>
      ) : (
        <>
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 flex flex-col gap-3">
              {items.map((item) => (
                <article
                  key={`${item.productId}-${item.color}-${item.size}`}
                  className="p-4 bg-light-surface-container-lowest border border-light-outline rounded-md flex flex-col sm:flex-row sm:items-center gap-4"
                >
                  <a
                    href={`#/produit/${item.productId}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate({ view: 'product', productId: item.productId });
                    }}
                    aria-label={`Voir la fiche de ${item.name}`}
                    className="w-[104px] aspect-[3/4] bg-light-surface-container-low border border-light-outline rounded-md overflow-hidden shrink-0 block"
                  >
                    <ResilientImage
                      src={item.image}
                      alt={`${item.name} — ${item.color}`}
                      loading="lazy"
                      decoding="async"
                      width={896}
                      height={1200}
                      className="w-full h-full object-cover"
                    />
                  </a>

                  <div className="flex-1 flex flex-col gap-1">
                    <a
                      href={`#/produit/${item.productId}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate({ view: 'product', productId: item.productId });
                      }}
                      className="font-title text-title-lg uppercase text-left text-light-on-surface hover:underline w-fit"
                    >
                      {item.name}
                    </a>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Taille : {item.size} · Couleur : {item.color} · Prix unitaire indicatif :{' '}
                      {item.price} €
                    </p>
                    <div className="flex flex-wrap items-center gap-4 mt-2">
                      <div className="inline-flex items-center border border-light-outline rounded-md">
                        <button
                          type="button"
                          onClick={() => updateQty(item.productId, item.color, item.size, -1)}
                          disabled={item.quantity <= 1}
                          aria-label={`Diminuer la quantité de ${item.name}`}
                          className="w-[40px] h-[40px] flex items-center justify-center hover:bg-light-surface-container font-mono disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                        >
                          -
                        </button>
                        <span className="px-4 font-mono text-body-md tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.productId, item.color, item.size, 1)}
                          aria-label={`Augmenter la quantité de ${item.name}`}
                          className="w-[40px] h-[40px] flex items-center justify-center hover:bg-light-surface-container font-mono cursor-pointer"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        aria-label={`Retirer ${item.name} (${item.size} · ${item.color}) du panier`}
                        onClick={() => handleRemoveItem(item.productId, item.color, item.size)}
                        className="min-h-[44px] px-2 font-label text-label-lg text-light-error underline whitespace-nowrap cursor-pointer"
                      >
                        Retirer l&apos;article
                      </button>
                    </div>
                  </div>

                  <span className="font-mono text-mono-price tabular-nums text-light-on-surface self-end sm:self-center whitespace-nowrap">
                    {item.price * item.quantity} €
                  </span>
                </article>
              ))}
            </div>

            <aside className="lg:col-span-4 flex flex-col gap-3">
              <a
                href="#/catalogue"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ view: 'catalogue' });
                }}
                className="w-full inline-flex items-center justify-center text-center min-h-[44px] px-3 py-2 bg-light-secondary text-light-on-secondary border border-light-outline rounded-md font-label text-label-lg uppercase hover:bg-light-primary hover:text-light-on-primary transition-colors duration-100"
              >
                POURSUIVRE LA DÉCOUVERTE DU CATALOGUE
              </a>
              <button
                type="button"
                onClick={() => {
                  setShowSummary(false);
                  clearCart();
                }}
                className="w-full inline-flex items-center justify-center min-h-[44px] px-3 py-2 bg-light-surface-container-lowest text-light-on-surface border border-light-outline rounded-md font-label text-label-lg uppercase hover:bg-light-surface-container transition-colors duration-100 cursor-pointer"
              >
                VIDER LE PANIER
              </button>
            </aside>
          </section>

          <div className="mt-auto pt-4 flex flex-col items-end gap-3">
            <section className="w-full lg:w-[400px] p-6 bg-light-surface-container-low border border-light-outline rounded-md flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-4 font-mono text-label-sm text-light-on-surface-variant">
                <span>
                  {items.length} {items.length > 1 ? 'références' : 'référence'} · {totalCount}{' '}
                  {totalCount > 1 ? 'articles' : 'article'}
                </span>
                <span>PRIX INDICATIFS</span>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-t border-light-outline-variant pt-2">
                <span className="font-title text-title-md uppercase text-light-on-surface">
                  Sous-total indicatif
                </span>
                <span className="font-mono text-mono-price tabular-nums text-light-on-surface">
                  {subtotal} €
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Calculé sur l&apos;ensemble des articles du panier. Aucun tunnel de commande ni
                paiement n&apos;est actif sur cette maquette.
              </p>
            </section>

            <button
              type="button"
              onClick={() => setShowSummary(true)}
              className="w-full lg:w-[400px] inline-flex items-center justify-center min-h-[48px] px-6 py-3 bg-light-primary text-light-on-primary border border-light-outline rounded-md font-label text-label-lg uppercase tracking-wider hover:bg-light-primary-container transition-colors duration-100 whitespace-nowrap cursor-pointer"
            >
              RÉCAPITULATIF INDICATIF
            </button>
          </div>
        </>
      )}
    </main>
  );
}
