'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import type { Product } from '@/lib/products';

const sizes = ['S', 'M', 'L', 'XL', '2XL'];

export default function ProductDetail({ product }: { product: Product }) {
  const [size, setSize] = useState('M');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const addToBag = () => {
    window.localStorage.setItem('rd-cart', JSON.stringify({ slug: product.slug, size, quantity }));
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  };

  return <>
    <header className="site-header product-header"><Link href="/" className="back-link">← Back</Link><Link href="/" className="logo">RD</Link><Link href="/cart">Bag (2)</Link></header>
    <div className="product-breadcrumb">Drop 07 / {product.category} / {product.name}</div>
    <section className="product-detail">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="product-detail-image"><img src={product.image} alt={product.name} /></motion.div>
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="product-info">
        {product.tag && <p className="eyebrow">{product.tag} / Drop 07</p>}
        <h1>{product.name}</h1><p className="product-price">${product.price}</p><p className="product-description">{product.description}</p>
        <div className="product-rule" /><div className="size-heading"><span>Size</span><a href="#size-guide">Size guide</a></div>
        <div className="size-grid">{sizes.map((item) => <button className={size === item ? 'selected' : ''} onClick={() => setSize(item)} key={item}>{item}</button>)}</div>
        <div className="quantity-row"><span>Quantity</span><div className="quantity"><button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button><span>{quantity}</span><button onClick={() => setQuantity(quantity + 1)}>+</button></div></div>
        <button className={`add-button ${added ? 'added' : ''}`} onClick={addToBag}>{added ? 'Added to bag ✓' : `Add to bag — $${product.price * quantity}`}</button>
        <div className="detail-list">{product.details.map((detail) => <p key={detail}>+ {detail}</p>)}</div>
        <details><summary>Shipping & returns</summary><p>Free shipping over $99. Orders ship within 1–2 business days. Returns accepted within 30 days.</p></details>
      </motion.div>
    </section>
  </>;
}
