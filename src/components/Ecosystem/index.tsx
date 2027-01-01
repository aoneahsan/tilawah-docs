import Link from '@docusaurus/Link';
import { translate } from '@docusaurus/Translate';
import { useQueryString } from '@docusaurus/theme-common';
import { useEffect, useRef, useState, type FocusEvent, type ReactNode } from 'react';
import products from '@site/src/data/ecosystem.json';
import { say } from '@site/src/data/say';
import styles from './styles.module.css';

type Product = (typeof products)[number];
const VIEWS = { grid: 'Cards', list: 'List', table: 'Table' } as const;
type View = keyof typeof VIEWS;
const SLIDE_MS = 10_000;
const mainOnes = products
  .filter((product) => product.main !== null)
  .sort((a, b) => Number(a.main) - Number(b.main));
const shown = mainOnes.length > 0 ? mainOnes : products;

function Visit({ product }: { readonly product: Product }): ReactNode {
  return (
    <a href={product.url} target="_blank" rel="noopener">
      {translate({ id: 'docs.ecosystem.visit', message: 'Visit {name}' }, { name: product.visit })}
      <span className="sr-only"> {say('(opens in a new tab)')}</span>
    </a>
  );
}

function Card({ product }: { readonly product: Product }): ReactNode {
  return (
    <article className={styles.card}>
      <img src={`/ecosystem/${product.id}.svg`} width={44} height={44} alt="" loading="lazy" />
      <div>
        <h3>
          <Link to={`/ecosystem/${product.id}`}>{product.name}</Link>
        </h3>
        <p>{say(product.line)}</p>
        <p className={styles.where}>
          <Visit product={product} />
        </p>
      </div>
    </article>
  );
}

/** `/ecosystem`: all of them, as cards, a list or a table. The choice stays in the address. */
export default function Directory(): ReactNode {
  const [asked, setAsked] = useQueryString('view');
  const view: View = asked === 'list' || asked === 'table' ? asked : 'grid';
  return (
    <>
      <div className={styles.views} role="group" aria-label={say('View')}>
        {(Object.keys(VIEWS) as View[]).map((key) => (
          <button key={key} type="button" aria-pressed={view === key} onClick={() => setAsked(key === 'grid' ? '' : key)}>
            {say(VIEWS[key])}
          </button>
        ))}
      </div>
      {view === 'table' ? (
        <table>
          <thead>
            <tr>
              <th scope="col">{say('Product')}</th>
              <th scope="col">{say('What it’s for')}</th>
              <th scope="col">{say('On')}</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <th scope="row">
                  <Link to={`/ecosystem/${product.id}`}>{product.name}</Link>
                </th>
                <td>{say(product.line)}</td>
                <td>{product.runs.map(say).join(' · ')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className={view === 'grid' ? styles.grid : styles.list}>
          {products.map((product) => (
            <Card key={product.id} product={product} />
          ))}
        </div>
      )}
    </>
  );
}

/** Before every footer: his main products, in his order, three at a time where there is room. */
export function MoreFromZaions(): ReactNode {
  const [first, setFirst] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const stillRef = useRef(true);
  useEffect(() => {
    stillRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);
  const move = (by: number) => setFirst((at) => (at + by + shown.length) % shown.length);
  useEffect(() => {
    if (paused || held) return undefined;
    const timer = window.setTimeout(() => {
      if (!stillRef.current && !document.hidden) move(1);
    }, SLIDE_MS);
    return () => window.clearTimeout(timer);
  }, [first, paused, held]);
  const onBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setHeld(false);
  };
  return (
    <section
      className={styles.more}
      aria-labelledby="more-from-zaions"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocusCapture={() => setHeld(true)}
      onBlurCapture={onBlur}
    >
      <div className="container">
        <h2 id="more-from-zaions">{say('More from Zaions')}</h2>
        <p>{say('Tilawah is one of the things Ahsan Mahmood and Zaions make. These are the others.')}</p>
        <div className={styles.stage}>
          {shown.map((product, at) => (
            <div key={product.id} className={styles.slide} data-place={(at - first + shown.length) % shown.length}>
              <Card product={product} />
            </div>
          ))}
        </div>
        <div className={styles.controls}>
          <button type="button" onClick={() => move(-1)} aria-label={say('Earlier products')}>
            ‹
          </button>
          <span>
            {translate({ id: 'docs.ecosystem.place', message: '{at} of {count}' }, { at: first + 1, count: shown.length })}
          </span>
          <button type="button" onClick={() => move(1)} aria-label={say('Later products')}>
            ›
          </button>
          <button type="button" onClick={() => setPaused((was) => !was)}>
            {say(paused ? 'Play' : 'Pause')}
          </button>
          <Link to="/ecosystem">{say('See all products from Zaions')}</Link>
        </div>
      </div>
    </section>
  );
}
