import { notFound } from 'next/navigation';
import { getProduct } from '@/lib/products';
import ProductDetail from './ProductDetail';

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const product = getProduct((await params).slug);
  if (!product) notFound();
  return <main className="product-page"><ProductDetail product={product} /></main>;
}
