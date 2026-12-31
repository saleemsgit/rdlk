import type { Metadata } from 'next';
import { products } from '@/lib/products';
import { formatPrice, store } from '@/lib/store';
import SimpleHeader from '@/components/SimpleHeader';
import MissingContent from '@/components/MissingContent';
import SizeTable from '@/components/SizeTable';

export const metadata: Metadata = {
  title: 'Help',
  description: `Shipping, returns and support for ${store.name}. Free shipping over ${formatPrice(store.freeShippingThreshold)}, ${store.returnWindowDays}-day returns.`,
};

const sized = products.filter((product) => product.sizeChart || product.fitNote);

export default function HelpPage() {
  return <main className="product-page">
    <SimpleHeader />
    <section className="help-content">
      <p className="eyebrow">Help</p>
      <h1>Shipping, returns &amp; support</h1>

      <div className="help-section" id="shipping">
        <h2>Shipping</h2>
        <p>Free shipping on orders over {formatPrice(store.freeShippingThreshold)}. Orders ship within {store.dispatchTime}.</p>
      </div>

      <div className="help-section" id="returns">
        <h2>Returns &amp; exchanges</h2>
        <p>Returns accepted within {store.returnWindowDays} days.</p>
        {store.exchangePolicy ? <p>{store.exchangePolicy}</p> : (
          <MissingContent>your exchange policy: can customers swap sizes, how, and who pays postage? Set <code>exchangePolicy</code> in src/lib/store.ts.</MissingContent>
        )}
      </div>

      {sized.length > 0 ? (
        <div className="help-section" id="sizing">
          <h2>Size guide</h2>
          {sized.map((product) => (
            <div className="help-size" key={product.slug}>
              <h3>{product.name}</h3>
              {product.fitNote && <p>{product.fitNote}</p>}
              {product.sizeChart && <SizeTable chart={product.sizeChart} />}
            </div>
          ))}
        </div>
      ) : (
        <MissingContent>size charts. Once a product has a <code>sizeChart</code> in src/lib/products.ts, it is listed here and on its product page.</MissingContent>
      )}

      {store.supportEmail ? (
        <div className="help-section" id="contact">
          <h2>Contact</h2>
          <p>Questions about an order or sizing? Email <a href={`mailto:${store.supportEmail}`}>{store.supportEmail}</a>.</p>
        </div>
      ) : (
        <MissingContent>a way to reach you. Set <code>supportEmail</code> in src/lib/store.ts, and Contact links appear here, in the footer and in the mobile menu.</MissingContent>
      )}
    </section>
  </main>;
}
