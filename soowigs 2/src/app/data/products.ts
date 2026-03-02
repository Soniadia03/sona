export interface Product {
  id: number
  name: string
  type: string
  price: number
  badge?: 'Nouveau' | 'Populaire' | 'Sur commande' | 'Bestseller'
  collection: string
  description: string
  available: boolean
}

export interface Collection {
  id: string
  name: string
  description: string
  comingSoon?: boolean
}

export const collections: Collection[] = [
  {
    id: 'meches',
    name: 'Perruques Mèches',
    description: 'Nos mèches signature soigneusement confectionnées',
  },
  {
    id: 'naturel-meches',
    name: 'Cheveux Naturels + Mèches',
    description: 'Le meilleur des deux mondes pour un rendu naturel',
  },
  {
    id: 'extensions',
    name: 'Extensions & Boules',
    description: 'Bientôt disponible',
    comingSoon: true,
  },
  {
    id: 'raw',
    name: 'Raw & Indian Hair',
    description: 'Prévente disponible',
    comingSoon: true,
  },
]

export const products: Product[] = [
  {
    id: 1,
    name: 'Knotless Box Braids',
    type: 'Perruque Mèches',
    price: 45000,
    badge: 'Nouveau',
    collection: 'meches',
    description: 'Box braids sans nœuds ultra-légères, look naturel garanti.',
    available: true,
  },
  {
    id: 2,
    name: 'Bohemian Boho Braids',
    type: 'Cheveux Naturels + Mèches',
    price: 55000,
    badge: 'Populaire',
    collection: 'naturel-meches',
    description: 'Mèches bohèmes avec cheveux naturels pour un effet wavy romantique.',
    available: true,
  },
  {
    id: 3,
    name: 'Ghana Weaving Wig',
    type: 'Perruque Mèches',
    price: 40000,
    badge: 'Nouveau',
    collection: 'meches',
    description: 'Style Ghana weaving élégant, parfait pour toutes les occasions.',
    available: true,
  },
  {
    id: 4,
    name: 'Locs Dreadlock Wig',
    type: 'Perruque Mèches',
    price: 50000,
    collection: 'meches',
    description: 'Locs bien définies, texture authentique et durable.',
    available: true,
  },
  {
    id: 5,
    name: 'Curly Crochet Braids',
    type: 'Cheveux Naturels + Mèches',
    price: 60000,
    badge: 'Sur commande',
    collection: 'naturel-meches',
    description: 'Crochet braids avec boucles naturelles, volume et légèreté.',
    available: true,
  },
  {
    id: 6,
    name: 'Fulani Braids Wig',
    type: 'Perruque Mèches',
    price: 48000,
    badge: 'Nouveau',
    collection: 'meches',
    description: 'Style Fulani traditionnel revisité avec accessories dorés.',
    available: true,
  },
  {
    id: 7,
    name: 'Butterfly Locs',
    type: 'Perruque Mèches',
    price: 52000,
    badge: 'Bestseller',
    collection: 'meches',
    description: 'Butterfly locs tendance, texture distressed ultra stylée.',
    available: true,
  },
  {
    id: 8,
    name: 'Passion Twist',
    type: 'Cheveux Naturels + Mèches',
    price: 47000,
    collection: 'naturel-meches',
    description: 'Passion twist romantiques, look doux et naturel.',
    available: true,
  },
]

export const formatPrice = (price: number): string => {
  return price.toLocaleString('fr-FR') + ' FCFA'
}
