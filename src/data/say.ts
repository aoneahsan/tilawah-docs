import { translate } from '@docusaurus/Translate';

/** A word that comes from data (the API's own description, a product's line, a competitor's plan). Its English is its key. */
export const say = (message: string): string => translate({ message });
