/** Fails the build when a folder of this computer got into a file people download. */
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

export async function assertNoLocalPaths(outDir: string, siteDir: string): Promise<void> {
  const parts = siteDir.split(/[\\/]/).filter(Boolean).slice(0, 3);
  const needles = ['/', '\\', '\\\\'].map((mark) => parts.join(mark));
  const files = (await readdir(outDir, { recursive: true })).filter((file) => /\.(js|html|json|xml|txt)$/.test(file));
  const found: string[] = [];
  for (const file of files) {
    const text = await readFile(path.join(outDir, file), 'utf8');
    if (needles.some((needle) => text.includes(needle))) found.push(file);
  }
  if (found.length > 0) throw new Error(`local-paths: ${found.slice(0, 5).join(', ')} name a folder of this computer.`);
}
