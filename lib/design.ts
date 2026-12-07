import 'server-only';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

/** The approved design, as produced by design/import_design.py (public/eko/<version>/manifest.json). */
export type DesignManifest = {
  version: string;
  source: string;
  css: string;
  scripts: string[];
  assets: { logo: string; loginPhoto: string; cap: string };
  body: string;
};

let cached: DesignManifest | null = null;

export async function getDesign(): Promise<DesignManifest> {
  if (cached && process.env.NODE_ENV === 'production') return cached;
  const pub = path.join(process.cwd(), 'public', 'eko');
  const { version } = JSON.parse(await readFile(path.join(pub, 'current.json'), 'utf8'));
  cached = JSON.parse(await readFile(path.join(pub, version, 'manifest.json'), 'utf8')) as DesignManifest;
  return cached;
}
