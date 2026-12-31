import type { ReactNode } from 'react';
import OriginalFooter from '@theme-original/Footer';
import { MoreFromZaions } from '@site/src/components/Ecosystem';

/** The usual footer, with the other Zaions products ahead of it. */
export default function Footer(): ReactNode {
  return (
    <>
      <MoreFromZaions />
      <OriginalFooter />
    </>
  );
}
