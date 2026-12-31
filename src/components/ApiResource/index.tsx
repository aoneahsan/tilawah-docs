import type { ReactNode } from 'react';
import api from '@site/static/openapi.json';

/** The tables of one API resource, read from the live API's own description so they can't disagree with it. */
interface Field {
  readonly type?: string | readonly string[];
  readonly format?: string;
  readonly description?: string;
  readonly readOnly?: boolean;
  readonly enum?: readonly string[];
  readonly maxLength?: number;
  readonly items?: { readonly type?: string; readonly format?: string };
}
interface Operation {
  readonly summary?: string;
  readonly security?: readonly Readonly<Record<string, readonly string[]>>[];
  readonly parameters?: readonly { readonly name: string; readonly in: string; readonly schema: Field & { readonly minimum?: number; readonly maximum?: number; readonly default?: number } }[];
}
const paths = api.paths as unknown as Readonly<Record<string, Readonly<Record<string, Operation>>>>;
const schemas = api.components.schemas as unknown as Readonly<
  Record<string, { readonly properties?: Readonly<Record<string, Field>>; readonly required?: readonly string[] }>
>;
const DOES: Readonly<Record<string, string>> = {
  'get-list': 'A page of them',
  'get-one': 'One of them',
  post: 'Make one',
  patch: 'Change one',
  delete: 'Cancel one',
};
/** Names the API itself gives its filters: the field, a dot, and how it is compared. */
const COMPARES: Readonly<Record<string, string>> = { gte: 'on or after', gt: 'after', lt: 'before', lte: 'on or before', eq: 'exactly' };

const schemaName = (resource: string) =>
  resource.split('_').map((part) => part[0]?.toUpperCase() + part.slice(1)).join('');

function kindOf({ type, format, items }: Field): string {
  const types = Array.isArray(type) ? type : [type];
  const base = types.filter((name) => name !== 'null').join(' or ');
  const what = items ? `list of ${items.format ?? items.type}` : (format ?? base);
  return types.includes('null') ? `${what}, or null` : what;
}

function Described({ field }: { readonly field: Field }): ReactNode {
  return (
    <>
      {field.description}
      {field.enum && (
        <>
          {' '}
          {field.enum.map((value, at) => (
            <span key={value}>
              {at > 0 && ', '}
              <code>{value}</code>
            </span>
          ))}
          .
        </>
      )}
      {field.maxLength && ` Up to ${field.maxLength.toLocaleString('en-GB')} characters.`}
    </>
  );
}

export function Calls({ resource }: { readonly resource: string }): ReactNode {
  const rows = [`/v1/${resource}`, `/v1/${resource}/{id}`].flatMap((path) =>
    Object.entries(paths[path] ?? {}).map(([method, operation]) => ({ path, method, operation }))
  );
  if (rows.length === 0) throw new Error(`ApiResource: the API has no resource named ${resource}.`);
  return (
    <table>
      <thead>
        <tr>
          <th scope="col">Call</th>
          <th scope="col">What it does</th>
          <th scope="col">Needs</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ path, method, operation }) => (
          <tr key={method + path}>
            <td>
              <code>
                {method.toUpperCase()} {path}
              </code>
            </td>
            <td>{DOES[method === 'get' ? (path.endsWith('{id}') ? 'get-one' : 'get-list') : method]}</td>
            <td>
              <code>{operation.security?.[0]?.bearer?.join(' ')}</code>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Filters({ resource }: { readonly resource: string }): ReactNode {
  const asked = (paths[`/v1/${resource}`]?.get?.parameters ?? []).filter(({ name }) => name !== 'limit' && name !== 'cursor');
  return (
    <table>
      <thead>
        <tr>
          <th scope="col">Add to the address</th>
          <th scope="col">Meaning</th>
        </tr>
      </thead>
      <tbody>
        {asked.map(({ name, schema }) => {
          const [field, compare = ''] = name.split('.');
          return (
            <tr key={name}>
              <td>
                <code>{name}</code>
              </td>
              <td>
                {name === 'sort' ? (
                  <>
                    The order:
                    {schema.enum?.map((value, at) => (
                      <span key={value}>
                        {at > 0 ? ' or ' : ' '}
                        <code>{value}</code>
                      </span>
                    ))}
                    . A minus turns it round.
                  </>
                ) : (
                  <>
                    <code>{field}</code> {COMPARES[compare]} this value
                  </>
                )}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/** `sent` shows only what a program may send; otherwise everything that comes back. */
export function Fields({ resource, sent = false }: { readonly resource: string; readonly sent?: boolean }): ReactNode {
  const schema = schemas[schemaName(resource) + (sent ? 'Input' : '')];
  if (schema?.properties === undefined) throw new Error(`ApiResource: no fields for ${resource}.`);
  const must = new Set(schema.required ?? []);
  return (
    <table>
      <thead>
        <tr>
          <th scope="col">Field</th>
          <th scope="col">Kind</th>
          <th scope="col">Meaning</th>
        </tr>
      </thead>
      <tbody>
        {Object.entries(schema.properties).map(([name, field]) => (
          <tr key={name}>
            <td>
              <code>{name}</code>
              {sent && must.has(name) && <small> required</small>}
            </td>
            <td>{kindOf(field)}</td>
            <td>
              <Described field={field} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
