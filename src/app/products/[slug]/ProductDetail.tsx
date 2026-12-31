'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { averageRating, sizes, stars, type Product } from '@/lib/products';
import { formatPrice, store } from '@/lib/store';
import { addToCart } from '@/lib/cart';
import SimpleHeader from '@/components/SimpleHeader';
import MissingContent from '@/components/MissingContent';
import ReviewCard from '@/components/ReviewCard';
import SizeTable from '@/components/SizeTable';

export default function ProductDetail({ product }: { product: Product }) {
  const images = [product.image, ...(product.gallery ?? [])];
  const reviews = product.reviews ?? [];
  const rating = reviews.length > 0 ? averageRating(reviews) : 0;
  const hasSizeGuide = Boolean(product.sizeChart || product.fitNote);
  const sizeGuide = useRef<HTMLDetailsElement>(null);

  const [activeImage, setActiveImage] = useState(0);
  const [size, setSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const addToBag = () => {
    addToCart({ slug: product.slug, size, quantity });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  };

  return <>
    <SimpleHeader />
    <div className="product-breadcrumb">{store.currentDrop} / {product.category} / {product.name}</div>
    <section className="product-detail">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="product-detail-image"><img src={images[activeImage]} alt={product.name} /></div>
        {images.length > 1 ? (
          <div className="gallery-thumbs">
            {images.map((src, index) => (
              <button key={src} aria-label={`Show photo ${index + 1} of ${images.length}`} aria-current={index === activeImage} onClick={() => setActiveImage(index)}>
                <img src={src} alt="" />
              </button>
            ))}
          </div>
        ) : (
          <MissingContent>more photos of this product: back, fabric close-up and on-body shots. Add them to <code>gallery</code> in src/lib/products.ts.</MissingContent>
        )}
      </motion.div>

      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="product-info">
        {product.tag && <p className="eyebrow">{product.tag} / {store.currentDrop}</p>}
        <h1>{product.name}</h1>
        {reviews.length > 0 && (
          <a className="rating-link" href="#reviews"><span aria-hidden="true">{stars(rating)}</span> {rating.toFixed(1)} · {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}</a>
        )}
        <p className="product-price">{formatPrice(product.price)}</p>
        <p className="product-description">{product.description}</p>
        <div className="product-rule" />

        <div className="size-heading">
          <span>Size</span>
          {hasSizeGuide && <a href="#size-guide" onClick={() => { if (sizeGuide.current) sizeGuide.current.open = true; }}>Size guide</a>}
        </div>
        <div className="size-grid" role="group" aria-label="Size">
          {sizes.map((item) => <button className={size === item ? 'selected' : ''} aria-pressed={size === item} onClick={() => setSize(item)} key={item}>{item}</button>)}
        </div>
        <div className="quantity-row">
          <span>Quantity</span>
          <div className="quantity">
            <button aria-label="Decrease quantity" onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
            <span aria-live="polite">{quantity}</span>
            <button aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)}>+</button>
          </div>
        </div>
        <button className={`add-button ${added ? 'added' : ''}`} onClick={addToBag}>{added ? 'Added to bag ✓' : `Add to bag — ${formatPrice(product.price * quantity)}`}</button>
        <p className="buy-note">
          {added ? <Link href="/cart">View bag →</Link> : <span>Free shipping over {formatPrice(store.freeShippingThreshold)}</span>}
          <span>{store.returnWindowDays}-day returns</span>
        </p>

        <div className="detail-list">{product.details.map((detail) => <p key={detail}>+ {detail}</p>)}</div>
        {hasSizeGuide ? (
          <details id="size-guide" ref={sizeGuide}>
            <summary>Size & fit</summary>
            {product.fitNote && <p>{product.fitNote}</p>}
            {product.sizeChart && <SizeTable chart={product.sizeChart} />}
          </details>
        ) : (
          <MissingContent>a size chart (measurements for each size) and a fit note such as &ldquo;Model is 6&prime;1&Prime; and wears L&rdquo;. Add <code>sizeChart</code> and <code>fitNote</code> in src/lib/products.ts.</MissingContent>
        )}
        <details>
          <summary>Shipping & returns</summary>
          <p>
            Free shipping over {formatPrice(store.freeShippingThreshold)}. Orders ship within {store.dispatchTime}.
            Returns accepted within {store.returnWindowDays} days. {store.exchangePolicy}
          </p>
          <p><Link href="/help">Shipping, returns and support</Link></p>
        </details>
      </motion.div>
    </section>

    {reviews.length > 0 ? (
      <section id="reviews" className="product-reviews" aria-labelledby="reviews-heading">
        <div className="section-heading">
          <h2 className="display" id="reviews-heading">Reviews</h2>
          <p className="rating-summary"><span aria-hidden="true">{stars(rating)}</span> {rating.toFixed(1)} from {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}</p>
        </div>
        <div className="reviews-grid">
          {reviews.map((review, index) => (
            <ReviewCard review={review} productName={product.name} key={index}>
              {review.name}{review.size && ` — bought size ${review.size}`}
            </ReviewCard>
          ))}
        </div>
      </section>
    ) : (
      <MissingContent className="missing-standalone">real reviews for this product, ideally with customer photos. Add them to <code>reviews</code> in src/lib/products.ts.</MissingContent>
    )}
  </>;
}
