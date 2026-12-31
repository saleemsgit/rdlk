import Link from 'next/link';
import { store } from '@/lib/store';
import BagLink from './BagLink';

/** Header for the product, bag and help pages: way back, logo, bag. */
export default function SimpleHeader({ backHref = '/', backLabel = '← Back' }: { backHref?: string; backLabel?: string }) {
  return (
    <header className="site-header">
      <Link href={backHref} className="back-link">{backLabel}</Link>
      <Link href="/" className="logo" aria-label={`${store.name} home`}>{store.shortName}</Link>
      <BagLink />
    </header>
  );
}
