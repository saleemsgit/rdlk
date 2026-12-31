import { useMemo, useSyncExternalStore } from 'react';

export type CartLine = { slug: string; size: string; quantity: number };

const KEY = 'rd-cart';
const EMPTY = '[]';
const listeners = new Set<() => void>();
// Fallback for browsers that block storage (private mode, cookies off): the bag still works for the visit.
let memory = EMPTY;

function readRaw() {
  try {
    return window.localStorage.getItem(KEY) ?? EMPTY;
  } catch {
    return memory;
  }
}

function isLine(value: unknown): value is CartLine {
  if (!value || typeof value !== 'object') return false;
  const line = value as CartLine;
  return typeof line.slug === 'string' && typeof line.size === 'string' && Number.isInteger(line.quantity) && line.quantity > 0;
}

function parse(raw: string): CartLine[] {
  try {
    const data: unknown = JSON.parse(raw);
    // Earlier versions of the site stored a single line object instead of a list.
    return (Array.isArray(data) ? data : [data]).filter(isLine);
  } catch {
    return [];
  }
}

function write(lines: CartLine[]) {
  memory = JSON.stringify(lines);
  try {
    window.localStorage.setItem(KEY, memory);
  } catch {
    // Storage unavailable; the in-memory copy is used instead.
  }
  listeners.forEach((notify) => notify());
}

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY || event.key === null) onChange();
  };
  window.addEventListener('storage', onStorage); // keeps other open tabs in sync
  return () => {
    listeners.delete(onChange);
    window.removeEventListener('storage', onStorage);
  };
}

export function useCart() {
  const raw = useSyncExternalStore(subscribe, readRaw, () => EMPTY);
  return useMemo(() => parse(raw), [raw]);
}

export function useBagCount() {
  return useCart().reduce((count, line) => count + line.quantity, 0);
}

const noopSubscribe = () => () => {};

/** False during the server render and hydration, so pages don't flash an empty bag before storage is read. */
export function useHydrated() {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}

export function addToCart(line: CartLine) {
  const lines = parse(readRaw());
  const existing = lines.find((item) => item.slug === line.slug && item.size === line.size);
  if (existing) existing.quantity += line.quantity;
  else lines.push(line);
  write(lines);
}

export function setLineQuantity(slug: string, size: string, quantity: number) {
  write(
    parse(readRaw())
      .map((line) => (line.slug === slug && line.size === size ? { ...line, quantity } : line))
      .filter((line) => line.quantity > 0),
  );
}
