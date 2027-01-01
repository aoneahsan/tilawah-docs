import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useAlternatePageUtils } from '@docusaurus/theme-common/internal';
import { useHistorySelector } from '@docusaurus/theme-common';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { say } from '@site/src/data/say';
import styles from './styles.module.css';

function Globe(): ReactNode {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c5 5.2 5 12.8 0 18M12 3c-5 5.2-5 12.8 0 18" />
    </svg>
  );
}

/**
 * The same page in another language: a globe in the header, and a button with the language's own name in the footer.
 * Both open one list of the ten, each in its own script.
 */
export default function LanguageMenu({ named = false }: { readonly named?: boolean }): ReactNode {
  const { i18n } = useDocusaurusContext();
  const { createUrl } = useAlternatePageUtils();
  const place = useHistorySelector(({ location }) => location.search + location.hash);
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();
  const own = i18n.localeConfigs[i18n.currentLocale]?.label ?? '';

  useEffect(() => {
    if (!open) return undefined;
    boxRef.current?.querySelector<HTMLAnchorElement>('[aria-current]')?.focus({ preventScroll: true });
    const away = (event: Event) => {
      if (event.target instanceof Node && !boxRef.current?.contains(event.target)) setOpen(false);
    };
    const key = (event: KeyboardEvent) => {
      const links = [...(boxRef.current?.querySelectorAll('a') ?? [])];
      const at = links.indexOf(document.activeElement as HTMLAnchorElement);
      const to = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: -1 }[event.key];
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      } else if (to !== undefined) {
        event.preventDefault();
        links.at(to % links.length)?.focus();
      }
    };
    document.addEventListener('pointerdown', away);
    document.addEventListener('focusin', away);
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('pointerdown', away);
      document.removeEventListener('focusin', away);
      document.removeEventListener('keydown', key);
    };
  }, [open]);

  return (
    <div ref={boxRef} className={named ? styles.named : styles.box}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.button}
        aria-label={named ? undefined : `${say('Language')}: ${own}`}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((was) => !was)}
      >
        <Globe />
        {named && <span>{own}</span>}
        {named && <span className={styles.chevron} aria-hidden="true" />}
      </button>
      <ul id={listId} className={styles.list} hidden={!open} aria-label={say('Language')}>
        {i18n.locales.map((locale) => {
          const config = i18n.localeConfigs[locale];
          return (
            <li key={locale}>
              <a
                href={createUrl({ locale, fullyQualified: false }) + place}
                lang={config?.htmlLang}
                hrefLang={config?.htmlLang}
                dir={config?.direction}
                aria-current={locale === i18n.currentLocale ? 'true' : undefined}
              >
                {config?.label}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
