import ComponentTypes from '@theme-original/NavbarItem/ComponentTypes';
import LanguageMenu from '@site/src/components/LanguageMenu';

/** The header's globe stays in the bar on phones, so the drawer doesn't repeat it. */
function LanguageItem({ mobile = false }: { readonly mobile?: boolean }) {
  return mobile ? null : <LanguageMenu />;
}

export default { ...ComponentTypes, 'custom-language': LanguageItem };
