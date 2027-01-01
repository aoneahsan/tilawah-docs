/** The ten languages of these guides, in the order Tilawah itself lists them. The first one has no prefix in its addresses. */
export const LANGUAGES = {
  en: { label: 'English', htmlLang: 'en-GB' },
  'zh-Hans': { label: '简体中文', htmlLang: 'zh-Hans' },
  hi: { label: 'हिन्दी', htmlLang: 'hi' },
  es: { label: 'Español', htmlLang: 'es' },
  ar: { label: 'العربية', htmlLang: 'ar', direction: 'rtl' },
  fr: { label: 'Français', htmlLang: 'fr' },
  'pt-BR': { label: 'Português', htmlLang: 'pt-BR' },
  ru: { label: 'Русский', htmlLang: 'ru' },
  ja: { label: '日本語', htmlLang: 'ja' },
  ur: { label: 'اردو', htmlLang: 'ur', direction: 'rtl' },
} as const;

const APP = 'https://tilawah.aoneahsan.com';

/** A public page of Tilawah itself, in the reader's language. */
export const appPage = (path: string, locale: string) => `${APP}${locale === 'en' ? '' : `/${locale}`}${path}`;
