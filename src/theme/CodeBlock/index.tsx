import type CodeBlockType from '@theme/CodeBlock';
import { lazy, Suspense, type ComponentProps, type ReactNode } from 'react';

const Coloured = lazy(() => import('./Coloured'));

/** A code sample. The library that colours it is heavy, so only a page with a sample asks for it (see `noEarlyPrism`). */
export default function CodeBlock(props: ComponentProps<typeof CodeBlockType>): ReactNode {
  return (
    <Suspense fallback={<pre>{props.children}</pre>}>
      <Coloured {...props} />
    </Suspense>
  );
}
