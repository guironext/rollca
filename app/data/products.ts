import { Product } from '../types';

export const initialProducts: Product[] = [
  // Jus
  {
    id: '1',
    name: 'Jus de Bissap',
    description: 'Jus naturel de bissap, rafraîchissant et riche en vitamine C',
    price: 2500,
    image: '/images/bissap.jpg',
    category: 'jus',
  },
  {
    id: '2',
    name: 'Jus de Gingembre',
    description: 'Jus de gingembre bio, énergisant et bénéfique pour la santé',
    price: 3000,
    image: '/images/gingembre.jpg',
    category: 'jus',
  },
  {
    id: '3',
    name: 'Jus de Tamarin',
    description: 'Jus naturel de tamarin, doux et désaltérant',
    price: 2500,
    image: '/images/tamarin.jpg',
    category: 'jus',
  },
  {
    id: '4',
    name: 'Jus de Baobab',
    description: 'Jus de baobab bio, riche en antioxydants',
    price: 3500,
    image: '/images/baobab.jpg',
    category: 'jus',
  },
  // Repas
  {
    id: '5',
    name: 'Attiéké avec Poisson',
    description: 'Attiéké traditionnel accompagné de poisson braisé',
    price: 5000,
    image: '/images/attieke.jpg',
    category: 'repas',
  },
  {
    id: '6',
    name: 'Alloco',
    description: 'Bananes plantains frites, croustillantes et savoureuses',
    price: 3000,
    image: '/images/alloco.jpg',
    category: 'repas',
  },
  {
    id: '7',
    name: 'Kedjenou de Poulet',
    description: 'Poulet mijoté aux légumes, spécialité ivoirienne',
    price: 6000,
    image: '/images/kedjenou.jpg',
    category: 'repas',
  },
  {
    id: '8',
    name: 'Garba',
    description: 'Thiof frit avec attiéké, plat populaire ivoirien',
    price: 4500,
    image: '/images/garba.jpg',
    category: 'repas',
  },
];
