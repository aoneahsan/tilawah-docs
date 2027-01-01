import type { ReactNode } from 'react';
import Translate, { translate } from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { appPage } from '@site/src/data/languages';
import { say } from '@site/src/data/say';
import facts from '@site/src/data/compare-facts.json';
import { relOf } from '@site/src/data/links';

/** The prices and the side-by-side rows of one company, as read on its own pages. The data is the app's, copied whole. */
interface Fact {
  readonly status: string;
  readonly note?: string;
  readonly source: string;
}
interface Price {
  readonly plan: string;
  readonly amount: number;
  readonly currency: string;
  readonly period: string;
  readonly note?: string;
  readonly source: string;
}
interface Rival {
  readonly slug: string;
  readonly name: string;
  readonly line: 'teacher' | 'learner';
  readonly officialUrl: string;
  readonly lastChecked: string;
  readonly prices: readonly Price[];
  readonly features: Readonly<Record<string, Fact>>;
}
const rivals = facts.competitors as unknown as readonly Rival[];
const ours = facts.ours as Readonly<Record<string, Readonly<Record<string, { status: string; note?: string }>>>>;
const labels = facts.labels as Readonly<Record<string, string>>;
const rows = facts.features as Readonly<Record<string, readonly string[]>>;
const SAYS: Readonly<Record<string, string>> = { yes: 'Yes', no: 'No', partial: 'Partly' };
const EACH: Readonly<Record<string, string>> = {
  month: '{price} a month',
  session: '{price} a session',
  hour: '{price} an hour',
  student: '{price} a student each month',
};

const day = (date: string, locale: string) =>
  new Intl.DateTimeFormat(locale === 'en' ? 'en-GB' : `${locale}-u-ca-gregory-nu-latn`, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));

function money({ amount, currency, period }: Price, locale: string): string {
  if (period === 'free') return say('Free');
  const price = new Intl.NumberFormat(locale === 'en' ? 'en-GB' : `${locale}-u-nu-latn`, {
    style: 'currency',
    currency,
    currencyDisplay: 'narrowSymbol',
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
  }).format(amount);
  return EACH[period] ? say(EACH[period]).replace('{price}', () => price) : price;
}

function Out({ href, children }: { readonly href: string; readonly children: ReactNode }): ReactNode {
  return (
    <a href={href} target="_blank" rel={relOf(href)}>
      {children}
    </a>
  );
}

export default function RivalFacts({ slug }: { readonly slug: string }): ReactNode {
  const rival = rivals.find((one) => one.slug === slug);
  const { currentLocale } = useDocusaurusContext().i18n;
  if (rival === undefined) throw new Error(`RivalFacts: ${slug} isn’t in compare-facts.json.`);
  // What their pages don't say is left out of this table and never called a no.
  const stated = (rows[rival.line] ?? []).filter((key) => rival.features[key] && rival.features[key].status !== 'not-stated');
  return (
    <>
      <p>
        <Translate
          id="docs.compare.read"
          values={{
            pages: (
              <Out href={rival.officialUrl}>
                {translate({ id: 'docs.compare.pages', message: '{name}’s own pages' }, { name: rival.name })}
              </Out>
            ),
            day: <time dateTime={rival.lastChecked}>{day(rival.lastChecked, currentLocale)}</time>,
            site: (
              <a href={appPage(`/compare/${slug}`, currentLocale)} target="_blank" rel="noopener">
                tilawah.aoneahsan.com
              </a>
            ),
          }}
        >
          {'Read on {pages} on {day}. If theirs says something else today, go by theirs. The full comparison is on {site}.'}
        </Translate>
      </p>
      <table>
        <caption>{translate({ id: 'docs.compare.costs', message: 'What {name} costs' }, { name: rival.name })}</caption>
        <tbody>
          {rival.prices.map((price) => (
            <tr key={price.plan}>
              <th scope="row">{say(price.plan)}</th>
              <td>
                <Out href={price.source}>{money(price, currentLocale)}</Out>
                {price.note && <small> {say(price.note)}</small>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {stated.length > 0 && (
        <table>
          <caption>{say('What its pages say it has')}</caption>
          <thead>
            <tr>
              <th scope="col">{say('What')}</th>
              <th scope="col">{rival.name}</th>
              <th scope="col">Tilawah</th>
            </tr>
          </thead>
          <tbody>
            {stated.map((key) => {
              const theirs = rival.features[key] as Fact;
              const own = ours[rival.line]?.[key];
              return (
                <tr key={key}>
                  <th scope="row">{say(labels[key] ?? key)}</th>
                  <td>
                    <Out href={theirs.source}>{say(SAYS[theirs.status] ?? '')}</Out>
                    {theirs.note && <small> {say(theirs.note)}</small>}
                  </td>
                  <td>
                    {say(SAYS[own?.status ?? 'no'] ?? '')}
                    {own?.note && <small> {say(own.note)}</small>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </>
  );
}
