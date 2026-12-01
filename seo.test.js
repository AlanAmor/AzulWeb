const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const html = read('index.html');

test('canonical page, sitemap and robots point to the same public URL', () => {
  const canonical = html.match(/<link rel="canonical" href="([^"]+)">/);
  assert.ok(canonical, 'missing canonical URL');
  const url = new URL(canonical[1]);
  assert.equal(url.protocol, 'https:');
  assert.equal(url.pathname, '/');
  assert.ok(read('robots.txt').split(/\r?\n/).includes(`Sitemap: ${url.href}sitemap.xml`));
  assert.ok(read('sitemap.xml').includes(`<loc>${url.href}</loc>`));
});

test('local business structured data describes the visible cooperative', () => {
  const script = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(script, 'missing structured data');
  const business = JSON.parse(script[1]);
  assert.equal(business['@type'], 'LocalBusiness');
  assert.ok(html.includes(business.name));
  assert.ok(html.includes(business.address.streetAddress));
  assert.ok(html.includes(business.email));
  assert.equal(business.url, html.match(/<link rel="canonical" href="([^"]+)">/)[1]);
});
