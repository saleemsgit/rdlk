export type Product = {
  slug: string;
  name: string;
  price: number;
  tag?: string;
  category: string;
  image: string;
  description: string;
  details: string[];
};

export const products: Product[] = [
  { slug: 'rig-oversized-tee', name: 'Rig Oversized Tee', price: 38, tag: 'New', category: 'Tees', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85', description: 'A relaxed heavyweight tee built for hard sessions and easier days. Cut oversized through the body with a graphic that earns its place.', details: ['240gsm cotton jersey', 'Dropped shoulder, oversized fit', 'Screen-printed RD front graphic', 'Machine wash cold'] },
  { slug: 'anchor-heavyweight-hoodie', name: 'Anchor Heavyweight Hoodie', price: 88, category: 'Hoodies', image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85', description: 'Our substantial everyday layer. The Anchor is cut from dense fleece with a considered oversized shape and a clean, structured hood.', details: ['480gsm brushed cotton fleece', 'Oversized fit', 'Kangaroo pocket', 'Ribbed cuffs and hem'] },
  { slug: 'session-jogger', name: 'Session Jogger', price: 62, tag: 'New', category: 'Bottoms', image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=900&q=85', description: 'Movement-first training trousers with room where you need it and a tapered finish that stays out of the way.', details: ['Midweight cotton blend', 'Tapered relaxed fit', 'Elastic waist with drawcord', 'Two secure side pockets'] },
  { slug: 'squat-7-short', name: 'Squat 7” Short', price: 44, category: 'Bottoms', image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=900&q=85', description: 'A no-nonsense training short with a seven-inch inseam, built to move through deep squats and long walks home.', details: ['Lightweight stretch nylon', '7 inch inseam', 'Internal drawcord', 'Zipped back pocket'] },
  { slug: 'grip-lifting-tank', name: 'Grip Lifting Tank', price: 32, category: 'Tees', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=85', description: 'A close, clean tank that keeps your shoulders free and your focus where it belongs.', details: ['Soft cotton jersey', 'Athletic fit', 'Curved hem', 'Reflective RD mark'] },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
