import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/catalog';
import { AppRoute } from '../types';
import { ResilientImage } from '../components/ResilientImage';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <main className="flex-1 max-w-[1280px] w-full mx-auto px-6 md:px-8 py-12 flex flex-col gap-12">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-5 min-w-0 flex flex-col gap-4">
          <span className="font-mono text-label-sm uppercase text-light-primary tracking-wider">
            COLLECTION 01 · MODE URBAINE
          </span>
          <h1 className="font-display text-display-lg-mobile lg:text-display-lg uppercase text-light-on-surface text-balance">
            Le style urbain, autrement.
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
            NOVA STREET lance sa première collection de vêtements et accessoires urbains.
            Découvre des coupes structurées et une boutique pensée pour aller à l&apos;essentiel.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#/catalogue"
              onClick={(e) => {
                e.preventDefault();
                onNavigate({ view: 'catalogue' });
              }}
              className="w-full sm:w-auto max-w-full inline-flex items-center justify-center text-center min-h-[52px] sm:min-h-[64px] px-5 sm:px-10 md:px-12 py-3 sm:py-4 bg-light-primary text-light-on-primary border border-light-outline rounded-md uppercase tracking-wide sm:tracking-wider hover:bg-light-primary-container transition-colors duration-100"
            >
              <span className="font-title text-title-md sm:text-title-lg sm:whitespace-nowrap">
                DÉCOUVRIR LA COLLECTION
              </span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 relative aspect-[4/3] bg-light-surface-container-low border border-light-outline rounded-sm overflow-hidden">
          <ResilientImage
            src={HERO_IMAGE.src}
            alt={HERO_IMAGE.alt}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            width={1200}
            height={896}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Brand Presentation Section */}
      <section className="p-6 md:p-8 bg-light-surface-container-low border border-light-outline rounded-sm flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-4 flex flex-col gap-1">
            <span className="font-mono text-label-sm uppercase text-light-primary tracking-wider">
              À PROPOS DE LA MARQUE
            </span>
            <h2 className="font-title text-title-lg uppercase text-light-on-surface">
              L&apos;univers NOVA STREET
            </h2>
          </div>
          <div className="md:col-span-8 flex flex-col gap-3">
            <p className="font-body text-body-md text-light-on-surface text-pretty">
              NOVA STREET est une jeune marque indépendante issue de la scène urbaine, créée autour
              d&apos;un vestiaire direct et lisible. Pour son lancement, Collection 01 réunit quatre
              pièces complémentaires — hoodie, tee-shirt, veste utilitaire et pantalon cargo —
              pensées pour composer une silhouette cohérente au quotidien.
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Chaque modèle met l&apos;accent sur le volume, la tenue du vêtement et la précision
              des coupes. Ce prototype présente l&apos;ensemble du parcours — accueil, catalogue
              filtrable, fiche produit et panier indicatif — avec des visuels et prix d&apos;exemple,
              sans création de compte ni paiement.
            </p>
          </div>
        </div>

        <div className="border-t border-light-outline pt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-label-sm uppercase text-light-on-surface font-semibold">
              01. Vestiaire essentiel
            </span>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Quatre pièces complémentaires (hauts et bas) déclinées du XS au XL, avec suivi des
              variantes sur chaque fiche.
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-mono text-label-sm uppercase text-light-on-surface font-semibold">
              02. Coupes &amp; matières détaillées
            </span>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Coupes droite, boxy, utilitaire ou ample, accompagnées d&apos;indications claires de
              grammage et de texture.
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <span className="font-mono text-label-sm uppercase text-light-on-surface font-semibold">
              03. Parcours transparent
            </span>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              Navigation directe vers le catalogue et le panier indicatif, sans friction ni promesse
              commerciale non vérifiée.
            </p>
          </div>
        </div>

        <div className="border-t border-light-outline-variant pt-4 flex justify-end">
          <a
            href="#/catalogue"
            onClick={(e) => {
              e.preventDefault();
              onNavigate({ view: 'catalogue' });
            }}
            className="inline-flex items-center gap-2 font-label text-label-lg uppercase text-light-primary hover:underline underline-offset-4 whitespace-nowrap"
          >
            <span>Accéder au catalogue</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
}
