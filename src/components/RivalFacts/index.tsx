import type { ReactNode } from 'react';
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
  month: ' a month',
  session: ' a session',
  hour: ' an hour',
  student: ' a student each month',
  flat: '',
};

const day = (date: string) =>
  new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`));

const money = ({ amount, currency, period }: Price) =>
  period === 'free'
    ? 'Free'
    : new Intl.NumberFormat('en-GB', {
        style: 'currency',
        currency,
        currencyDisplay: 'narrowSymbol',
        minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
      }).format(amount) + (EACH[period] ?? '');

function Out({ href, children }: { readonly href: string; readonly children: ReactNode }): ReactNode {
  return (
    <a href={href} target="_blank" rel={relOf(href)}>
      {children}
    </a>
  );
}

export default function RivalFacts({ slug }: { readonly slug: string }): ReactNode {
  const rival = rivals.find((one) => one.slug === slug);
  if (rival === undefined) throw new Error(`RivalFacts: ${slug} isn’t in compare-facts.json.`);
  // What their pages don't say is left out of this table and never called a no.
  const stated = (rows[rival.line] ?? []).filter((key) => rival.features[key] && rival.features[key].status !== 'not-stated');
  return (
    <>
      <p>
        Read on <Out href={rival.officialUrl}>{rival.name}’s own pages</Out> on{' '}
        <time dateTime={rival.lastChecked}>{day(rival.lastChecked)}</time>. If theirs says something else today, go by
        theirs. The full comparison is on{' '}
        <a href={`https://tilawah.aoneahsan.com/compare/${slug}`} target="_blank" rel="noopener">
          tilawah.aoneahsan.com
        </a>
        .
      </p>
      <table>
        <caption>What {rival.name} costs</caption>
        <tbody>
          {rival.prices.map((price) => (
            <tr key={price.plan}>
              <th scope="row">{price.plan}</th>
              <td>
                <Out href={price.source}>{money(price)}</Out>
                {price.note && <small> {price.note}</small>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {stated.length > 0 && (
        <table>
          <caption>What its pages say it has</caption>
          <thead>
            <tr>
              <th scope="col">What</th>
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
                  <th scope="row">{labels[key]}</th>
                  <td>
                    <Out href={theirs.source}>{SAYS[theirs.status]}</Out>
                    {theirs.note && <small> {theirs.note}</small>}
                  </td>
                  <td>
                    {SAYS[own?.status ?? 'no']}
                    {own?.note && <small> {own.note}</small>}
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
