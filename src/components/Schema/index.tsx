import Head from '@docusaurus/Head';
import type { ReactNode } from 'react';

/** One block of structured data in the page's head. */
export default function Schema({ data }: { readonly data: object }): ReactNode {
  return (
    <Head>
      <script type="application/ld+json">
        {JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c')}
      </script>
    </Head>
  );
}
