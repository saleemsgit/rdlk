'use client';

import Link from 'next/link';
import { useBagCount, useHydrated } from '@/lib/cart';

export default function BagLink() {
  const count = useBagCount();
  const hydrated = useHydrated();
  return <Link href="/cart">{hydrated ? `Bag (${count})` : 'Bag'}</Link>;
}
