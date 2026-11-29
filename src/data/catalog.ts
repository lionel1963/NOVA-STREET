import { Product } from '../types';

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_nova_street_1795979722103.jpg',
  alt: 'Collection 01 NOVA STREET — Silhouettes urbaines devant architecture béton',
};

export const PRODUCTS: Product[] = [
  {
    id: 'hoodie-nova',
    name: 'HOODIE NOVA',
    price: 85,
    category: 'hauts',
    categoryLabel: 'HAUTS · COLLECTION 01',
    shortNote: 'Molleton lourd 460 g/m² · Coupe droite · 2 coloris (XS–XL)',
    description:
      'Sweat à capuche urbain en molleton lourd, coupe droite structurée et finitions bord-côte.',
    specs: [
      "Matière : 100% coton épais (donnée d'exemple)",
      'Grammage : 460 g/m² (exemple indicatif)',
      "Prix indicatif : 85 € (tarif d'exemple)",
    ],
    variants: [
      {
        name: 'CHARBON',
        image: '/src/assets/images/product_hoodie_charbon_1795979723346.jpg',
        alt: 'Hoodie Nova Charbon — Molleton lourd coupe structurée',
      },
      {
        name: 'CARMIN',
        image: '/src/assets/images/product_hoodie_carmin_1795979722876.jpg',
        alt: 'Hoodie Nova Carmin — Molleton lourd rouge carmin profond',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 'tee-nova',
    name: 'TEE-SHIRT NOVA',
    price: 42,
    category: 'hauts',
    categoryLabel: 'HAUTS · COLLECTION 01',
    shortNote: 'Jersey coton peigné 260 g/m² · Coupe boxy · Col côtelé (XS–XL)',
    description:
      'Tee-shirt boxy en jersey dense, col rond côtelé épais et tombé structuré pour le quotidien.',
    specs: [
      "Matière : 100% coton peigné (donnée d'exemple)",
      'Grammage : 260 g/m² (exemple indicatif)',
      "Prix indicatif : 42 € (tarif d'exemple)",
    ],
    variants: [
      {
        name: 'CHARBON',
        image: '/src/assets/images/product_tee_nova_1795979724146.jpg',
        alt: 'Tee-Shirt Nova Charbon — Jersey épais coupe boxy',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 'veste-nova',
    name: 'VESTE NOVA',
    price: 125,
    category: 'hauts',
    categoryLabel: 'HAUTS · COLLECTION 01',
    shortNote: 'Toile technique déperlante · Col montant zippé (XS–XL)',
    description:
      'Veste utilitaire urbaine à col montant, fermeture zippée métallique et poches plaquées fonctionnelles.',
    specs: [
      "Matière : Toile technique déperlante (donnée d'exemple)",
      'Doublure : Sergé respirant (exemple indicatif)',
      "Prix indicatif : 125 € (tarif d'exemple)",
    ],
    variants: [
      {
        name: 'CHARBON',
        image: '/src/assets/images/product_veste_nova_1795979724134.jpg',
        alt: 'Veste Nova Charbon — Veste utilitaire structurée à poches plaquées',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 'cargo-nova',
    name: 'CARGO NOVA',
    price: 95,
    category: 'bas',
    categoryLabel: 'BAS · COLLECTION 01',
    shortNote: 'Ripstop coton/nylon 310 g/m² · Coupe ample · Poches soufflet (XS–XL)',
    description:
      'Pantalon cargo ample à poches soufflet latérales, serrage cheville ajustable et coutures renforcées.',
    specs: [
      "Matière : Ripstop coton / nylon (donnée d'exemple)",
      'Grammage : 310 g/m² (exemple indicatif)',
      "Prix indicatif : 95 € (tarif d'exemple)",
    ],
    variants: [
      {
        name: 'CHARBON',
        image: '/src/assets/images/product_cargo_nova_1795979725008.jpg',
        alt: 'Cargo Nova Charbon — Pantalon cargo ample en ripstop',
      },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
];
