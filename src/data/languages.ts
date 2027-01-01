import languages from './language-names.json';

interface Language {
  label: string;
  htmlLang: string;
  direction?: 'rtl';
}

/** The ten languages of these guides, in the order Tilawah itself lists them. The first one has no prefix in its addresses. */
export const LANGUAGES = languages as Record<keyof typeof languages, Language>;

const APP = 'https://tilawah.aoneahsan.com';

/** A public page of Tilawah itself, in the reader's language. */
export const appPage = (path: string, locale: string) => `${APP}${locale === 'en' ? '' : `/${locale}`}${path}`;
