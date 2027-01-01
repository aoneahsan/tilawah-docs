/**
 * Builds the guides one language after the other, each in a process of its own. The search plugin sets itself up once a
 * process: in a single run every language after the first would be indexed as English, and its search would find nothing.
 * `node plugins/build-languages.mts ja ur` builds only those two, into the pages that are there.
 */
import { spawnSync } from 'node:child_process';
import LANGUAGES from '../src/data/language-names.json' with { type: 'json' };

const asked = process.argv.slice(2);
// English comes first: its build empties the folder the others stand in.
for (const locale of Object.keys(LANGUAGES).filter((tag) => asked.length === 0 || asked.includes(tag))) {
  const { status } = spawnSync(process.execPath, ['node_modules/@docusaurus/core/bin/docusaurus.mjs', 'build', '--locale', locale], {
    stdio: 'inherit',
    env: { ...process.env, NODE_OPTIONS: '--no-experimental-webstorage' },
  });
  if (status !== 0) throw new Error(`build-languages: ${locale} did not build.`);
}
