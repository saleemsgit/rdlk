// Store-wide facts, kept in one place so every page says the same thing.
// Empty strings are content still to be supplied: the matching section stays hidden on the live
// site until it's filled in (and shows a dashed reminder while running `npm run dev`).
export const store = {
  name: 'Divine Disorder',
  /** The short wordmark used as the logo. */
  shortName: 'DD',
  tagline: 'Training apparel built for the work.',
  currentDrop: 'Drop 07',
  freeShippingThreshold: 99,
  dispatchTime: '1–2 business days',
  returnWindowDays: 30,

  /** Your exchange policy in a sentence or two, e.g. how and when a size can be swapped. */
  exchangePolicy: '',
  /** Where customers can reach a person, e.g. 'support@yourdomain.com'. */
  supportEmail: '',
  /** Full URL, e.g. 'https://www.instagram.com/yourhandle'. */
  instagramUrl: '',
  /** Full URL of your newsletter sign-up page. */
  newsletterUrl: '',
};

export const formatPrice = (amount: number) => `$${amount}`;
