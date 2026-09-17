'use client';

import Link from 'next/link';
import { useSyncExternalStore } from 'react';
import { products } from '@/lib/products';

const defaultCart = JSON.stringify({ slug: products[0].slug, size: 'M', quantity: 1 });

export default function CartPage() {
  const cartSnapshot = useSyncExternalStore(
    (onStoreChange) => { window.addEventListener('storage', onStoreChange); return () => window.removeEventListener('storage', onStoreChange); },
    () => window.localStorage.getItem('rd-cart') ?? defaultCart,
    () => defaultCart,
  );
  const cart = JSON.parse(cartSnapshot) as { slug: string; size: string; quantity: number };
  const item = products.find((product) => product.slug === cart.slug) ?? products[0];
  const total = item.price * cart.quantity;
  return <main className="product-page cart-page">
    <header className="site-header product-header"><Link href="/" className="back-link">← Continue shopping</Link><Link href="/" className="logo">RD</Link><span>Bag ({cart.quantity})</span></header>
    <section className="cart-content"><p className="eyebrow">Your selection</p><h1>Your bag</h1><div className="cart-line"><img src={item.image} alt={item.name} /><div><h2>{item.name}</h2><p>Black / {cart.size}</p><span>${item.price}</span></div><span>Qty {cart.quantity}</span><strong>${total}</strong></div><div className="cart-total"><span>Subtotal</span><strong>${total}</strong></div><button className="add-button">Checkout securely</button><p className="cart-note">Taxes and shipping calculated at checkout. Free shipping over $99.</p></section>
  </main>;
}
