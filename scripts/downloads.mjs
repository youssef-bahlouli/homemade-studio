// Maps downloads/<project>/<file> to downloads/manifest.json, which the site reads.
// - A project's folder name is its id in src/app/data/projects.ts.
// - releaseBaseUrl in downloads/config.json (a GitHub Release download URL) makes every link
//   point there; when it is empty the site serves the files itself.
// - Projects priced 'license' in projects.ts are sold: their files are never linked, and the build
//   stops unless angular.json also ignores their folder, so they can't end up in the site.
// - With no release files on disk (a fresh clone, a deploy), the committed manifest is kept
//   if it points to a release. Otherwise it is emptied, so no page links to a missing file.
import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { readFile, readdir, stat, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../downloads/', import.meta.url));
const manifestPath = join(root, 'manifest.json');

/** Extension -> system shown to visitors. Keep in step with the assets glob in angular.json. */
const SYSTEMS = {
  apk: 'Android',
  exe: 'Windows',
  msix: 'Windows',
  dmg: 'macOS',
  appimage: 'Linux',
  deb: 'Linux',
  zip: 'All systems',
  pdf: 'Guide',
};

const systemOf = (name) => {
  const ext = name.split('.').pop().toLowerCase();
  if (ext === 'zip') {
    if (/windows|win64|win-x64/i.test(name)) return 'Windows';
    if (/macos/i.test(name)) return 'macOS';
    if (/linux/i.test(name)) return 'Linux';
  }
  return SYSTEMS[ext];
};

const sha256 = (file) =>
  new Promise((resolve, reject) => {
    const hash = createHash('sha256');
    createReadStream(file)
      .on('data', (chunk) => hash.update(chunk))
      .on('end', () => resolve(hash.digest('hex')))
      .on('error', reject);
  });

const config = JSON.parse(await readFile(join(root, 'config.json'), 'utf8'));
const base = (config.releaseBaseUrl ?? '').replace(/\/+$/, '');
if (base && !base.startsWith('https://')) throw new Error('releaseBaseUrl must start with https://');

const source = await readFile(new URL('../src/app/data/projects.ts', import.meta.url), 'utf8');
const paid = new Set(
  source
    .split(/^ {4}id: /m)
    .slice(1)
    .filter((block) => /^ {4}pricing: 'license'/m.test(block))
    .map((block) => block.match(/^'([\w-]+)'/)[1]),
);
const angular = await readFile(new URL('../angular.json', import.meta.url), 'utf8');
for (const id of paid) {
  if (!angular.includes(`"${id}/*"`))
    throw new Error(`${id} is paid: add "${id}/*" to the "ignore" list of downloads in angular.json`);
}

const previous = JSON.parse(await readFile(manifestPath, 'utf8').catch(() => '{"projects":{}}'));
const known = new Map(
  Object.values(previous.projects)
    .flat()
    .map((file) => [`${file.name}:${file.size}:${file.updated}`, file.sha256]),
);

const projects = {};
const seen = new Map();
let count = 0;
let onDisk = 0;

for (const dir of (await readdir(root, { withFileTypes: true })).filter((e) => e.isDirectory())) {
  const files = [];
  for (const name of (await readdir(join(root, dir.name))).sort()) {
    const system = systemOf(name);
    if (!system) {
      if (name !== '.gitkeep') console.warn(`downloads: skipped ${dir.name}/${name} (unknown type)`);
      continue;
    }
    // A GitHub Release has one flat list of files, so names must be unique across projects.
    if (base && seen.has(name)) throw new Error(`${name} is in both ${seen.get(name)} and ${dir.name}`);
    seen.set(name, dir.name);
    onDisk++;
    if (paid.has(dir.name)) continue;

    const path = join(root, dir.name, name);
    const info = await stat(path);
    const updated = info.mtime.toISOString();
    files.push({
      name,
      system,
      size: info.size,
      updated,
      sha256: known.get(`${name}:${info.size}:${updated}`) ?? (await sha256(path)),
      url: base
        ? `${base}/${encodeURIComponent(name)}`
        : `/downloads/${dir.name}/${encodeURIComponent(name)}`,
    });
    count++;
  }
  if (files.length) projects[dir.name] = files;
}

const keep = !onDisk && base;
if (keep) {
  for (const [id, files] of Object.entries(previous.projects)) if (!paid.has(id)) projects[id] = files;
}
{
  const next = JSON.stringify({ projects }, null, 2) + '\n';
  if (next !== JSON.stringify(previous, null, 2) + '\n') await writeFile(manifestPath, next);
  console.log(
    keep
      ? 'downloads: no local files, keeping the committed manifest'
      : `downloads: ${count} file(s) mapped${base ? ' to the release' : ''}`,
  );
}
