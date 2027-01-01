import { translate } from '@docusaurus/Translate';
import SearchBar from '@theme-original/SearchBar';
import { useEffect, useRef, type ReactNode } from 'react';

/** The search box, named in the reader's language: the plugin writes its accessible name in English. */
export default function NamedSearchBar(props: Record<string, unknown>): ReactNode {
  const boxRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    boxRef.current?.querySelector('input')?.setAttribute('aria-label', translate({ id: 'theme.SearchBar.label', message: 'Search' }));
  });
  return (
    <div ref={boxRef}>
      <SearchBar {...props} />
    </div>
  );
}
