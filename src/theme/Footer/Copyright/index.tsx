import type { ComponentProps, ReactNode } from 'react';
import OriginalCopyright from '@theme-original/Footer/Copyright';
import LanguageMenu from '@site/src/components/LanguageMenu';

/** The footer's last line opens with the language. */
export default function Copyright(props: ComponentProps<typeof OriginalCopyright>): ReactNode {
  return (
    <>
      <LanguageMenu named />
      <OriginalCopyright {...props} />
    </>
  );
}
