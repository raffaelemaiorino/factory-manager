const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, readdirSync } = require('node:fs');
const path = require('node:path');

const renderer = path.resolve(__dirname, '../src/renderer');

// The renderer loads local copies, so updating the lockfile alone is insufficient.
function checkAsset(local, installed) {
  const read = (file) => {
    const bytes = readFileSync(file);
    return file.endsWith('.woff2') ? bytes : bytes.toString('utf8').replace(/\r\n/g, '\n');
  };
  assert.deepEqual(read(path.join(renderer, local)), read(require.resolve(installed)), local);
}

test('PNG exporter matches the installed html-to-image bundle', () => {
  checkAsset('vendor/html-to-image.js', 'html-to-image/dist/html-to-image.js');
});

test('local Font Awesome styles and fonts match the installed package', () => {
  for (const dir of ['css', 'webfonts']) {
    const folder = `assets/fontawesome/${dir}`;
    for (const name of readdirSync(path.join(renderer, folder))) {
      checkAsset(`${folder}/${name}`, `@fortawesome/fontawesome-free/${dir}/${name}`);
    }
  }
});
