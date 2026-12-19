import { cpSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const output = 'netlify-dist';
mkdirSync(output, { recursive: true });
cpSync('image', join(output, 'image'), { recursive: true });

for (const filename of ['index.html', 'reservation_complete.html']) {
  const source = readFileSync(filename, 'utf8');

  // Netlify is used for client review. Keep live tracking out of its copies.
  const preview = source.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, script => {
    if (script.includes('googletagmanager.com/gtag/') || script.includes("gtag('config'")) {
      return '';
    }
    return script;
  });

  writeFileSync(join(output, filename), preview, 'utf8');
}
