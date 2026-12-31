/**
 * Ejected from @docusaurus/theme-classic 3.10.2 for one change: a guide may give the tab a longer name than its heading
 * (`title_meta`), as a post already can. Drop it when the theme reads that field for guides too.
 */
import React, { type ReactNode } from 'react';
import { PageMetadata } from '@docusaurus/theme-common';
import { useDoc } from '@docusaurus/plugin-content-docs/client';

export default function DocItemMetadata(): ReactNode {
  const { metadata, frontMatter, assets } = useDoc();
  const { title_meta: tab } = frontMatter as { title_meta?: string };
  return (
    <PageMetadata
      title={tab ?? metadata.title}
      description={metadata.description}
      keywords={frontMatter.keywords}
      image={assets.image ?? frontMatter.image}
    />
  );
}
