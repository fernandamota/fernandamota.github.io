import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = path => readFile(new URL(`../${path}`, import.meta.url), 'utf8');
const get = (html, regex) => html.match(regex)?.[1];
const base = 'https://fernandamota.github.io/';

test('home exposes Portuguese, canonical, robots and verified Person data without JS', async () => {
  const html = await read('dist/index.html');
  assert.match(html, /<html lang="pt-BR">/);
  assert.equal(get(html, /<link rel="canonical" href="([^"]+)"/), base);
  assert.equal(get(html, /<meta name="robots" content="([^"]+)"/), 'index, follow');
  const graph = JSON.parse(get(html, /<script id="professional-data" type="application\/ld\+json">([\s\S]*?)<\/script>/));
  assert.equal(graph['@context'], 'https://schema.org');
  assert.deepEqual(graph, JSON.parse(await read('src/seo/professional.json')));
  const config = JSON.parse(await read('src/seo/routes.json'))['/'];
  assert.equal(get(html, /<title>(.*?)<\/title>/), config.title);
  assert.equal(get(html, /<meta name="description" content="([^"]+)"/), config.description);
  const person = graph['@graph'].find(node => node['@type'] === 'Person');
  assert.equal(person.name, 'Fernanda Mota');
  assert.equal(person.identifier.value, '02/21789');
  assert.equal(person.telephone, '+5581981297306');
  assert.equal(person.address, undefined, 'do not invent a street address');
  assert.ok(person.sameAs.includes('https://instagram.com/fernandamotapsi'));
});

for (const path of ['client-contact', 'gerar-contrato']) {
  test(`${path} exposes noindex before JavaScript and retains the app entry point`, async () => {
    const html = await read(`dist/${path}/index.html`);
    assert.equal(get(html, /<meta name="robots" content="([^"]+)"/), 'noindex, follow');
    assert.equal(get(html, /<link rel="canonical" href="([^"]+)"/), `${base}${path}/`);
    assert.match(html, /<div id="root"><\/div>/);
    assert.match(html, /src="\/assets\/index-[^"]+\.js"/);
    assert.doesNotMatch(html, /id="professional-data"/);
  });
}

test('sitemap includes only home; robots allows discovery of noindex', async () => {
  const sitemap = await read('dist/sitemap.xml');
  assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]), [base]);
  assert.doesNotMatch(await read('dist/robots.txt'), /Disallow:\s*\/(client-contact|gerar-contrato)/);
});
