import { stars, type Review } from '@/lib/products';

export default function ReviewCard({ review, productName, children }: { review: Review; productName: string; children: React.ReactNode }) {
  return (
    <figure className="review">
      {review.photo && <img src={review.photo} alt={`${review.name} wearing the ${productName}`} loading="lazy" />}
      <p className="stars" role="img" aria-label={`${review.rating} out of 5 stars`}>{stars(review.rating)}</p>
      <blockquote>{review.text}</blockquote>
      <figcaption>{children}</figcaption>
    </figure>
  );
}
