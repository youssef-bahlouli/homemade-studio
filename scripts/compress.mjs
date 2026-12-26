// Writes .br and .gz copies of the text files in the build, so the server never compresses on request.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { brotliCompress, constants, gzip } from 'node:zlib';

const root = fileURLToPath(new URL('../dist/studio/browser/', import.meta.url));
const br = promisify(brotliCompress);
const gz = promisify(gzip);

const files = (await readdir(root, { recursive: true })).filter(
  (f) => /\.(html|js|css|svg|json|txt)$/.test(f) && !/^downloads[\\/]/.test(f),
);
await Promise.all(
  files.map(async (file) => {
    const path = join(root, file);
    const data = await readFile(path);
    if (data.length < 1024) return;
    const options = { params: { [constants.BROTLI_PARAM_QUALITY]: 11 } };
    await Promise.all([
      br(data, options).then((out) => writeFile(`${path}.br`, out)),
      gz(data, { level: 9 }).then((out) => writeFile(`${path}.gz`, out)),
    ]);
  }),
);
console.log(`compress: ${files.length} file(s) checked`);
