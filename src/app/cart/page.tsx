'use client';

import Link from 'next/link';
import { products } from '@/lib/products';
import { setLineQuantity, useCart, useHydrated } from '@/lib/cart';
import { formatPrice, store } from '@/lib/store';
import SimpleHeader from '@/components/SimpleHeader';

export default function CartPage() {
  const hydrated = useHydrated();
  const lines = useCart().flatMap((line) => {
    const product = products.find((item) => item.slug === line.slug);
    return product ? [{ ...line, product }] : []; // drop items that are no longer sold
  });
  const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
  const toFreeShipping = store.freeShippingThreshold - subtotal;

  return <main className="product-page cart-page">
    <SimpleHeader backLabel="← Continue shopping" />
    <section className="cart-content">
      <p className="eyebrow">Your selection</p>
      <h1>Your bag</h1>
      {!hydrated ? null : lines.length === 0 ? (
        <div className="empty-bag">
          <p>Your bag is empty.</p>
          <Link className="text-link" href="/#featured">Shop {store.currentDrop} <span>↗</span></Link>
        </div>
      ) : <>
        {lines.map((line) => (
          <div className="cart-line" key={`${line.slug}-${line.size}`}>
            <Link href={`/products/${line.slug}`}><img src={line.product.image} alt={line.product.name} /></Link>
            <div>
              <h2><Link href={`/products/${line.slug}`}>{line.product.name}</Link></h2>
              <p>Size {line.size} · {formatPrice(line.product.price)}</p>
              <button className="remove" onClick={() => setLineQuantity(line.slug, line.size, 0)}>Remove</button>
            </div>
            <div className="cart-line-actions">
              <div className="quantity">
                <button aria-label={`Decrease quantity of ${line.product.name}`} onClick={() => setLineQuantity(line.slug, line.size, line.quantity - 1)}>−</button>
                <span aria-live="polite">{line.quantity}</span>
                <button aria-label={`Increase quantity of ${line.product.name}`} onClick={() => setLineQuantity(line.slug, line.size, line.quantity + 1)}>+</button>
              </div>
              <strong>{formatPrice(line.product.price * line.quantity)}</strong>
            </div>
          </div>
        ))}
        <div className="cart-total"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div>
        <p className="shipping-progress">
          {toFreeShipping > 0 ? `Add ${formatPrice(toFreeShipping)} more for free shipping` : 'Free shipping unlocked'}
        </p>
        <button className="add-button">Checkout securely</button>
        <p className="cart-note">
          Taxes and shipping calculated at checkout. {store.returnWindowDays}-day returns. <Link href="/help">Help</Link>
        </p>
      </>}
    </section>
  </main>;
}
