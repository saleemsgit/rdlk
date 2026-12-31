export type Review = {
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  /** Size the customer bought, e.g. 'L'. */
  size?: string;
  /** URL of a photo the customer shared. */
  photo?: string;
};

export type SizeChart = {
  /** Column headings after the size, e.g. ['Chest (cm)', 'Length (cm)']. */
  columns: string[];
  /** One row per size: the size first, then one value per column, e.g. ['M', '112', '74']. */
  rows: string[][];
};

export type Product = {
  slug: string;
  name: string;
  price: number;
  tag?: string;
  category: string;
  /** Main photo, used in the product grid and the bag. */
  image: string;
  /** Extra photos for the product page: back, close-up of the fabric, on-body shots. */
  gallery?: string[];
  description: string;
  details: string[];
  /** How the model wears it, e.g. 'Model is 6\'1" and wears L.' */
  fitNote?: string;
  sizeChart?: SizeChart;
  /** Real customer reviews only. */
  reviews?: Review[];
};

export const sizes = ['S', 'M', 'L', 'XL', '2XL'];

export const products: Product[] = [
  { slug: 'rig-oversized-tee', name: 'Rig Oversized Tee', price: 38, tag: 'New', category: 'Tees', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85', description: 'A relaxed heavyweight tee built for hard sessions and easier days. Cut oversized through the body with a graphic that earns its place.', details: ['240gsm cotton jersey', 'Dropped shoulder, oversized fit', 'Screen-printed DD front graphic', 'Machine wash cold'] },
  { slug: 'anchor-heavyweight-hoodie', name: 'Anchor Heavyweight Hoodie', price: 88, category: 'Hoodies', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85', description: 'Our substantial everyday layer. The Anchor is cut from dense fleece with a considered oversized shape and a clean, structured hood.', details: ['480gsm brushed cotton fleece', 'Oversized fit', 'Kangaroo pocket', 'Ribbed cuffs and hem'] },
  { slug: 'session-jogger', name: 'Session Jogger', price: 62, tag: 'New', category: 'Bottoms', image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=900&q=85', description: 'Movement-first training trousers with room where you need it and a tapered finish that stays out of the way.', details: ['Midweight cotton blend', 'Tapered relaxed fit', 'Elastic waist with drawcord', 'Two secure side pockets'] },
  { slug: 'squat-7-short', name: 'Squat 7” Short', price: 44, category: 'Bottoms', image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=900&q=85', description: 'A no-nonsense training short with a seven-inch inseam, built to move through deep squats and long walks home.', details: ['Lightweight stretch nylon', '7 inch inseam', 'Internal drawcord', 'Zipped back pocket'] },
  { slug: 'grip-lifting-tank', name: 'Grip Lifting Tank', price: 32, category: 'Tees', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=85', description: 'A close, clean tank that keeps your shoulders free and your focus where it belongs.', details: ['Soft cotton jersey', 'Athletic fit', 'Curved hem', 'Reflective DD mark'] },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export const averageRating = (reviews: Review[]) =>
  reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length;

export const stars = (rating: number) => '★★★★★'.slice(0, Math.round(rating)).padEnd(5, '☆');
