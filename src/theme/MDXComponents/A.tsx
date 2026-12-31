import type { ComponentProps } from 'react';
import OriginalLink from '@theme-original/MDXComponents/A';
import { relOf } from '@site/src/data/links';

/** A link in a page's own text: ours is followed, everybody else's isn't. */
export default function DocsLink(props: ComponentProps<typeof OriginalLink>) {
  return props.href && /^https?:/.test(props.href) ? (
    <OriginalLink {...props} rel={relOf(props.href)} />
  ) : (
    <OriginalLink {...props} />
  );
}
