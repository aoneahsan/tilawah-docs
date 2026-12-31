/** Every place Tilawah is released: the only file here that holds a surface's address. Android joins when its Play page is public. */
export const APP = 'https://tilawah.aoneahsan.com';
export const SITE = 'https://tilawah-docs.aoneahsan.com';

export interface Platform {
  readonly id: 'web' | 'docs';
  readonly name: string;
  readonly href: string;
  /** The day the address was last seen answering with this product. */
  readonly verified: string;
}

export const PLATFORMS: readonly Platform[] = [
  { id: 'web', name: 'In your browser', href: APP, verified: '2026-12-31' },
  { id: 'docs', name: 'These guides', href: SITE, verified: '2026-12-31' },
];
