import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, Ruler, X } from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../data/catalog';
import { AppRoute, SizeOption } from '../types';

interface ProductPageProps {
  productId: string;
  onNavigate: (route: AppRoute) => void;
}

const FIT_NOTES: Record<string, string> = {
  'hoodie-nova': 'Coupe droite structurée.',
  'tee-nova': 'Coupe boxy avec épaules tombantes.',
  'veste-nova': 'Coupe utilitaire droite prévue pour se superposer.',
  'cargo-nova': 'Coupe ample avec serrage cheville ajustable.',
};

export function ProductPage({ productId, onNavigate }: ProductPageProps) {
  const { addToCart } = useCart();
  const product = PRODUCTS.find((p) => p.id === productId) ?? PRODUCTS[0];

  const [selectedColor, setSelectedColor] = useState<string>(product.variants[0].name);
  const [selectedSize, setSelectedSize] = useState<SizeOption | null>(null);
  const [sizeError, setSizeError] = useState<boolean>(false);
  const [addedFeedback, setAddedFeedback] = useState<string | null>(null);
  const [descOpen, setDescOpen] = useState<boolean>(true);
  const [specsOpen, setSpecsOpen] = useState<boolean>(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState<boolean>(false);

  const sizeGuideTriggerRef = useRef<HTMLButtonElement | null>(null);
  const sizeGuideDialogRef = useRef<HTMLDivElement | null>(null);
  const sizeGuideCloseRef = useRef<HTMLButtonElement | null>(null);

  const closeSizeGuide = useCallback(() => {
    setSizeGuideOpen(false);
    requestAnimationFrame(() => {
      sizeGuideTriggerRef.current?.focus();
    });
  }, []);

  useEffect(() => {
    setSelectedColor(product.variants[0].name);
    setSelectedSize(null);
    setSizeError(false);
    setAddedFeedback(null);
    setDescOpen(true);
    setSpecsOpen(false);
    setSizeGuideOpen(false);
  }, [product.id, product.variants]);

  useEffect(() => {
    if (!sizeGuideOpen) return;

    const focusTimer = requestAnimationFrame(() => {
      sizeGuideCloseRef.current?.focus();
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeSizeGuide();
        return;
      }

      if (e.key === 'Tab' && sizeGuideDialogRef.current) {
        const focusable = Array.from(
          sizeGuideDialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [sizeGuideOpen, closeSizeGuide]);

  const activeVariant =
    product.variants.find((v) => v.name === selectedColor) ?? product.variants[0];

  const handleSelectSize = (size: SizeOption) => {
    setSelectedSize(size);
    setSizeError(false);
  };

  const handleAdd = () => {
    if (!selectedSize) {
      setSizeError(true);
      setAddedFeedback(null);
      return;
    }
    addToCart(product, activeVariant.name, selectedSize);
    setSizeError(false);
    setAddedFeedback(`Ajouté au panier (${selectedSize} · ${activeVariant.name})`);
  };

  return (
    <main className="flex-1 max-w-[1280px] w-full mx-auto px-6 md:px-8 py-8 flex flex-col gap-6">
      <div className="flex items-center justify-start">
        <a
          href="#/catalogue"
          onClick={(e) => {
            e.preventDefault();
            onNavigate({ view: 'catalogue' });
          }}
          className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 bg-light-secondary text-light-on-secondary border border-light-outline rounded-md font-label text-label-lg uppercase hover:bg-light-primary hover:text-light-on-primary transition-colors duration-100 whitespace-nowrap shrink-0"
        >
          RETOUR AU CATALOGUE
        </a>
      </div>

      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Photo + Thumbnail Switcher */}
        <div className="lg:col-span-7 grid grid-cols-12 gap-3">
          <div className="col-span-2 flex flex-col gap-2">
            {product.variants.map((variant) => {
              const isSelected = variant.name === activeVariant.name;
              return (
                <button
                  key={variant.name}
                  type="button"
                  onClick={() => setSelectedColor(variant.name)}
                  aria-label={`Vue ${variant.name}`}
                  aria-pressed={isSelected}
                  className={`overflow-hidden aspect-[3/4] cursor-pointer transition-colors duration-100 ${
                    isSelected
                      ? 'border border-light-outline rounded-md'
                      : 'border border-light-outline-variant rounded-sm opacity-80 hover:opacity-100'
                  }`}
                >
                  <ResilientImage
                    src={variant.image}
                    alt={variant.alt}
                    loading="lazy"
                    decoding="async"
                    width={896}
                    height={1200}
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>

          <div className="col-span-10 relative aspect-[3/4] bg-light-surface-container-low border border-light-outline rounded-md overflow-hidden">
            <ResilientImage
              src={activeVariant.image}
              alt={activeVariant.alt}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              width={896}
              height={1200}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right Modular Inspector + CTA */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="flex flex-col gap-4 p-6 bg-light-surface-container-lowest border border-light-outline rounded-md">
          <div className="flex items-baseline justify-between gap-3">
            <h1 className="font-headline text-headline-md uppercase text-light-on-surface">
              {product.name}
            </h1>
            <span className="font-mono text-mono-price tabular-nums text-light-on-surface whitespace-nowrap">
              {product.price} €
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <span className="font-mono text-label-sm uppercase text-light-on-surface-variant">
              COULEUR : <strong className="text-light-on-surface">{activeVariant.name}</strong>
            </span>
            <div
              className="flex flex-wrap items-center gap-2"
              role="group"
              aria-label="Sélectionner une couleur"
            >
              {product.variants.map((variant) => {
                const isSelected = variant.name === activeVariant.name;
                return (
                  <button
                    key={variant.name}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedColor(variant.name)}
                    className={`inline-flex items-center gap-1 min-h-[44px] px-3 py-1 border border-light-outline rounded-md font-label text-body-md font-bold transition-colors duration-100 whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'bg-light-secondary text-light-on-secondary'
                        : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
                    }`}
                  >
                    {variant.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector + Size Guide Trigger */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-title text-title-md text-light-on-surface">
                Taille{' '}
                {selectedSize && (
                  <span className="font-mono text-label-sm text-light-on-surface-variant uppercase">
                    · {selectedSize}
                  </span>
                )}
              </span>
              <button
                ref={sizeGuideTriggerRef}
                type="button"
                aria-haspopup="dialog"
                aria-expanded={sizeGuideOpen}
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1.5 min-h-[36px] font-mono text-label-sm uppercase text-light-on-surface-variant hover:text-light-primary underline underline-offset-4 whitespace-nowrap cursor-pointer"
              >
                <Ruler className="w-4 h-4" aria-hidden="true" />
                <span>Guide des tailles</span>
              </button>
            </div>

            <div
              className={`grid grid-cols-5 gap-2 p-1 rounded-md ${
                sizeError ? 'ring-2 ring-light-error' : ''
              }`}
              role="group"
              aria-label="Sélectionner une taille"
              aria-describedby={!selectedSize ? 'size-selection-help' : undefined}
            >
              {product.sizes.map((size) => {
                const isSelected = size === selectedSize;
                return (
                  <button
                    key={size}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectSize(size)}
                    className={`min-h-[44px] border border-light-outline rounded-md font-label text-label-lg transition-colors duration-100 cursor-pointer ${
                      isSelected
                        ? 'bg-light-secondary text-light-on-secondary'
                        : 'bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>

            {!selectedSize && (
              <p
                id="size-selection-help"
                role={sizeError ? 'alert' : undefined}
                className={`font-body text-body-md ${
                  sizeError
                    ? 'text-light-error font-semibold'
                    : 'text-light-on-surface-variant'
                }`}
              >
                {sizeError
                  ? 'Erreur : veuillez choisir une taille avant d\u2019ajouter au panier.'
                  : 'Veuillez choisir une taille'}
              </p>
            )}
          </div>

          {addedFeedback && (
            <div
              role="status"
              className="p-3 bg-light-surface-container-low border border-light-outline rounded-md flex items-center justify-between gap-2"
            >
              <span className="font-body text-body-md font-medium text-success">
                {addedFeedback}
              </span>
              <a
                href="#/panier"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate({ view: 'cart' });
                }}
                className="font-label text-label-lg uppercase text-light-primary underline whitespace-nowrap shrink-0"
              >
                Voir panier
              </a>
            </div>
          )}

          <div className="flex flex-col border-t border-light-outline">
            <div className="border-b border-light-outline py-3">
              <button
                type="button"
                aria-expanded={descOpen}
                aria-controls="product-description-panel"
                onClick={() => setDescOpen((prev) => !prev)}
                className="w-full flex items-center justify-between cursor-pointer font-title text-title-md uppercase text-left"
              >
                <span>Description</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-150 ${
                    descOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {descOpen && (
                <p
                  id="product-description-panel"
                  className="mt-2 font-body text-body-md text-light-on-surface-variant"
                >
                  {product.description}
                </p>
              )}
            </div>

            <div className="py-3">
              <button
                type="button"
                aria-expanded={specsOpen}
                aria-controls="product-specs-panel"
                onClick={() => setSpecsOpen((prev) => !prev)}
                className="w-full flex items-center justify-between cursor-pointer font-title text-title-md uppercase text-left"
              >
                <span>Caractéristiques (exemple)</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-150 ${
                    specsOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {specsOpen && (
                <div id="product-specs-panel" className="mt-2 flex flex-col gap-2">
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Données techniques d&apos;exemple présentées à titre indicatif en attente de
                    validation atelier.
                  </p>
                  <ul className="flex flex-col gap-1 font-mono text-label-sm text-light-on-surface-variant">
                    {product.specs.map((spec) => (
                      <li key={spec}>· {spec}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className="w-full inline-flex items-center justify-center min-h-[48px] px-8 py-3 bg-light-primary text-light-on-primary border border-light-outline rounded-md font-label text-label-lg uppercase tracking-wider hover:bg-light-primary-container transition-colors duration-100 whitespace-nowrap cursor-pointer"
          >
            AJOUTER AU PANIER
          </button>
        </div>
      </section>

      {/* Size Guide Modal (No fabricated measurements) */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={closeSizeGuide}
        >
          <div
            ref={sizeGuideDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="size-guide-title"
            aria-describedby="size-guide-description"
            className="w-full max-w-lg bg-light-surface-container-lowest border border-light-outline rounded-md p-6 flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-light-outline pb-3">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-label-sm uppercase text-light-primary">
                  GUIDE DES TAILLES · {product.name}
                </span>
                <h2
                  id="size-guide-title"
                  className="font-headline text-headline-md uppercase text-light-on-surface"
                >
                  Repères de coupe
                </h2>
              </div>
              <button
                ref={sizeGuideCloseRef}
                type="button"
                aria-label="Fermer le guide des tailles"
                onClick={closeSizeGuide}
                className="inline-flex items-center justify-center w-[40px] h-[40px] border border-light-outline rounded-md hover:bg-light-surface-container cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <p id="size-guide-description" className="font-body text-body-md text-light-on-surface">
              {FIT_NOTES[product.id] ?? 'Coupe structurée.'} Les mesures exactes par taille (en
              centimètres) ne sont pas encore publiées et seront ajoutées dès validation des fiches
              techniques définitives.
            </p>

            <div className="border border-light-outline rounded-md overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-light-surface-container-low border-b border-light-outline font-mono text-label-sm uppercase text-light-on-surface">
                    <th className="px-4 py-2.5">Taille</th>
                    <th className="px-4 py-2.5">Mesures atelier</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-outline-variant font-body text-body-md">
                  {product.sizes.map((size) => (
                    <tr key={size}>
                      <td className="px-4 py-2.5 font-mono font-semibold text-light-on-surface">
                        {size}
                      </td>
                      <td className="px-4 py-2.5 text-light-on-surface-variant">
                        Mesures en cm à confirmer (choisir votre taille habituelle)
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={closeSizeGuide}
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2 bg-light-secondary text-light-on-secondary border border-light-outline rounded-md font-label text-label-lg uppercase hover:bg-light-primary hover:text-light-on-primary transition-colors duration-100 cursor-pointer"
              >
                FERMER
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
