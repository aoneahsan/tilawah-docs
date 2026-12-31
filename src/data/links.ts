/** Which outside addresses are ours. Ours are followed; everybody else's carries `nofollow`. */
import products from './ecosystem.json';

const OWN_DOMAINS = ['aoneahsan.com', 'zaions.com'];
const OWN_PLACES = [
  'https://github.com/aoneahsan',
  'https://www.linkedin.com/in/aoneahsan',
  ...products.map((product) => product.url),
];

export function isOurs(href: string): boolean {
  const url = new URL(href);
  if (OWN_DOMAINS.some((domain) => url.hostname === domain || url.hostname.endsWith(`.${domain}`))) return true;
  return OWN_PLACES.some((place) => href === place || href.startsWith(`${place.replace(/\/$/, '')}/`));
}

/** The `rel` of a link that leaves this site. */
export const relOf = (href: string) => (isOurs(href) ? 'noopener' : 'noopener noreferrer nofollow');
