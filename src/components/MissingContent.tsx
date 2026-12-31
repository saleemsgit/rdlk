/**
 * A dashed reminder shown only while running `npm run dev`, marking where store content still needs
 * to be added. It renders nothing in production, so visitors never see it.
 */
export default function MissingContent({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  if (process.env.NODE_ENV === 'production') return null;
  return <p className={`missing-content ${className}`}><strong>To add:</strong> {children}</p>;
}
