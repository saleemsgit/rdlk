'use client';

import { useEffect, useState, type SubmitEvent } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { products, type Product } from '@/lib/products';
import { formatPrice, store } from '@/lib/store';
import BagLink from '@/components/BagLink';
import MissingContent from '@/components/MissingContent';
import ReviewCard from '@/components/ReviewCard';

const collectionImages: Record<string, string> = {
  Hoodies: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1200&q=85',
  Tees: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=85',
  Bottoms: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=1200&q=85',
  Accessories: 'https://images.unsplash.com/photo-1517832207067-4db24a2ae47c?auto=format&fit=crop&w=1200&q=85',
};
// Only collections that have products get a tile, so no tile leads to an empty grid.
// Accessories reappears automatically once an accessory is added to products.ts.
const collections = Object.keys(collectionImages).filter((name) => products.some((product) => product.category === name));
const filters = ['All', 'New drop', ...collections, 'Under $50'];
const reviews = products.flatMap((product) => (product.reviews ?? []).map((review) => ({ ...review, product })));

function matchesFilter(product: Product, filter: string) {
  if (filter === 'New drop') return product.tag === 'New';
  if (filter === 'Under $50') return product.price < 50;
  if (filter === 'All') return true;
  return product.category === filter;
}

export default function Home() {
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const [liked, setLiked] = useState<string[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => event.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  const search = query.trim().toLowerCase();
  const visibleProducts = products.filter((product) =>
    matchesFilter(product, filter) &&
    (!search || `${product.name} ${product.category}`.toLowerCase().includes(search)));
  const heading = search ? `Results for “${query.trim()}”` : filter === 'All' ? 'All products' : filter;

  // Used by every shop link: the href scrolls to the grid, this picks what the grid shows.
  const shop = (nextFilter: string) => {
    setFilter(nextFilter);
    setQuery('');
    setMenuOpen(false);
  };
  const submitSearch = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    setQuery(String(new FormData(event.currentTarget).get('q') ?? ''));
    setFilter('All');
    setMenuOpen(false);
    document.getElementById('featured')?.scrollIntoView();
  };
  const toggleLike = (name: string) => setLiked((current) => current.includes(name) ? current.filter((item) => item !== name) : [...current, name]);

  return (
    <main id="top" className="min-h-screen overflow-hidden bg-ink text-paper">
      <div className="utility-bar">
        <span>Free shipping over {formatPrice(store.freeShippingThreshold)}</span>
        <span className="accent">{store.currentDrop} — shipping Friday</span>
        <Link href="/help">Help</Link>
      </div>

      <header className="site-header">
        <nav className="hidden gap-8 md:flex" aria-label="Shop">
          {filters.slice(1, -1).map((item) => <a href="#featured" onClick={() => shop(item)} key={item}>{item}</a>)}
        </nav>
        <button className="icon-button md:hidden" aria-label="Open menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>☰</button>
        <a href="#top" className="logo" aria-label={`${store.name} home`}>{store.shortName}</a>
        <nav className="flex gap-6">
          <Link href="/help" className="hidden md:block">Help</Link>
          <BagLink />
        </nav>
      </header>

      {menuOpen && (
        <div className="mobile-menu-backdrop" onClick={() => setMenuOpen(false)}>
          <aside className="mobile-menu" aria-label="Menu" onClick={(event) => event.stopPropagation()}>
            <button className="icon-button" aria-label="Close menu" onClick={() => setMenuOpen(false)}>×</button>
            <form role="search" onSubmit={submitSearch}>
              <input className="mobile-search" type="search" name="q" defaultValue={query} placeholder="What are you looking for?" aria-label="Search products" />
            </form>
            <p className="menu-heading">Shop</p>
            {filters.map((item) => (
              <a className="menu-link" href="#featured" onClick={() => shop(item)} key={item}>
                {item === 'All' ? 'All products' : item}<span aria-hidden="true">›</span>
              </a>
            ))}
            <p className="menu-heading">Help</p>
            <Link className="menu-link" href="/help#shipping">Shipping<span aria-hidden="true">›</span></Link>
            <Link className="menu-link" href="/help#returns">Returns & exchanges<span aria-hidden="true">›</span></Link>
            {store.supportEmail && <Link className="menu-link" href="/help#contact">Contact us<span aria-hidden="true">›</span></Link>}
            <small className="mobile-menu-footer">© 2026 {store.name}. Built for the work.</small>
          </aside>
        </div>
      )}

      <div className="ticker" aria-hidden="true">
        {Array(2).fill(['For the culture', `${store.currentDrop} live`, 'Built for the work', `Free shipping over ${formatPrice(store.freeShippingThreshold)}`]).flat().map((item, index) => <span key={index}>{item}</span>)}
      </div>

      <motion.section initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .8 }} className="hero">
        <video className="hero-video" autoPlay muted loop playsInline poster="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2200&q=90" aria-label="Athlete training in a dark gym">
          <source src="/videos/sample-video.mp4" type="video/mp4" />
        </video>
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25, duration: .7 }} className="hero-copy">
          <p className="eyebrow">For the culture / {store.currentDrop} live</p>
          <h1>Outwork<br />everyone</h1>
          <p className="hero-sub">{store.tagline} Drops monthly.</p>
          <a className="text-link" href="#featured" onClick={() => shop('All')}>Shop {store.currentDrop} <span>↗</span></a>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .6, duration: .6 }} className="hero-trust">
          <span>Free shipping over {formatPrice(store.freeShippingThreshold)}</span>
          <span>{store.returnWindowDays}-day returns</span>
        </motion.div>
      </motion.section>

      <section id="collections" className="collection-grid">
        {collections.map((name, index) => (
          <motion.a initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .08 }} className="collection" href="#featured" onClick={() => shop(name)} key={name}>
            <img src={collectionImages[name]} alt="" />
            <div><h2>{name}</h2><span>See collection ↗</span></div>
          </motion.a>
        ))}
      </section>

      <section id="featured" className="featured light-panel section-pad">
        <div className="section-heading">
          <div><p className="eyebrow">{store.currentDrop}</p><h2 className="display">{heading}</h2></div>
          <div className="filter-row">
            {filters.map((item) => <button className={!search && filter === item ? 'active' : ''} aria-pressed={!search && filter === item} onClick={() => shop(item)} key={item}>{item}</button>)}
          </div>
        </div>
        {visibleProducts.length === 0 && <p className="empty-state">Nothing matches that yet.</p>}
        <div className="product-grid">
          {visibleProducts.map((product, index) => (
            <motion.article initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .06 }} className="product" key={product.slug}>
              <Link href={`/products/${product.slug}`} className="product-image">
                <img src={product.image} alt={product.name} loading="lazy" />
                {product.tag && <span className="tag">{product.tag}</span>}
              </Link>
              <div className="product-meta">
                <Link href={`/products/${product.slug}`}><h3>{product.name}</h3></Link>
                <span>{formatPrice(product.price)}</span>
              </div>
              <button className="wishlist" aria-label={`Save ${product.name}`} aria-pressed={liked.includes(product.name)} onClick={() => toggleLike(product.name)}>{liked.includes(product.name) ? '♥' : '♡'}</button>
            </motion.article>
          ))}
        </div>
        {(search || filter !== 'All') && <button className="text-link centered" onClick={() => shop('All')}>View all products <span>↗</span></button>}
      </section>

      {reviews.length > 0 ? (
        <section className="reviews light-panel section-pad" aria-labelledby="reviews-heading">
          <p className="eyebrow">Reviews</p>
          <h2 className="display" id="reviews-heading">What lifters say</h2>
          <div className="reviews-grid">
            {reviews.slice(0, 3).map((review, index) => (
              <ReviewCard review={review} productName={review.product.name} key={index}>
                {review.name} — <Link href={`/products/${review.product.slug}`}>{review.product.name}</Link>
              </ReviewCard>
            ))}
          </div>
        </section>
      ) : (
        <MissingContent className="missing-standalone">real customer reviews and photos. Add them to <code>reviews</code> on each product in src/lib/products.ts. A &ldquo;What lifters say&rdquo; section appears here, and on each product page, once you do.</MissingContent>
      )}

      <motion.section initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .2 }} transition={{ duration: .7 }} className="standard">
        <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=2200&q=90" alt="Team training together in a gym" loading="lazy" />
        <div>
          <p className="eyebrow">The {store.name} standard</p>
          <h2 className="display">Tested<br />under load</h2>
          <p>Every fit goes through eight weeks of training before it ships. If it fails in the gym, it never leaves the sample room.</p>
          <a className="text-link" href="#collections">Shop collections <span>→</span></a>
        </div>
      </motion.section>

      <motion.footer initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .65 }} className="footer light-panel section-pad">
        <div><div className="logo">{store.shortName}</div><p>{store.name}. {store.tagline}<br />Drops monthly.</p></div>
        <div className="footer-links">
          <div><span>Shop</span><a href="#featured" onClick={() => shop('New drop')}>New in</a><a href="#featured" onClick={() => shop('All')}>All products</a><a href="#collections">Collections</a></div>
          <div>
            <span>Help</span>
            <Link href="/help#shipping">Shipping</Link>
            <Link href="/help#returns">Returns & exchanges</Link>
            {products.some((product) => product.sizeChart) && <Link href="/help#sizing">Size guide</Link>}
            {store.supportEmail && <Link href="/help#contact">Contact</Link>}
          </div>
          {(store.instagramUrl || store.newsletterUrl) ? (
            <div>
              <span>Join</span>
              {store.instagramUrl && <a href={store.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>}
              {store.newsletterUrl && <a href={store.newsletterUrl} target="_blank" rel="noopener noreferrer">Newsletter</a>}
            </div>
          ) : (
            <MissingContent>your Instagram and newsletter links (<code>instagramUrl</code> and <code>newsletterUrl</code> in src/lib/store.ts).</MissingContent>
          )}
        </div>
        <small>© 2026 {store.name}</small>
      </motion.footer>
    </main>
  );
}
