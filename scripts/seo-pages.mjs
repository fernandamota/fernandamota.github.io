import { mkdir, readFile, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const routes = JSON.parse(await readFile(new URL('src/seo/routes.json', root), 'utf8'));
const home = await readFile(new URL('dist/index.html', root), 'utf8');
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;');

// GitHub Pages serves these routes directly with HTTP 200 and a noindex instruction,
// without requiring a crawler to execute the 404 redirect or the React application.
for (const [path, page] of Object.entries(routes)) {
    if (path === '/') continue;
    let html = home
        .replace(/<title>[^<]*<\/title>/, `<title>${escape(page.title)}</title>`)
        .replace(/(<link rel="canonical" href=")[^"]+("[^>]*>)/, `$1${page.canonical}$2`)
        .replace(/\s*<script id="professional-data" type="application\/ld\+json">[\s\S]*?<\/script>/, '');
    for (const [key, value] of Object.entries({
        robots: page.robots, description: page.description,
        'og:title': page.title, 'og:description': page.description, 'og:url': page.canonical,
        'twitter:title': page.title, 'twitter:description': page.description, 'twitter:url': page.canonical,
    })) {
        const attribute = key.startsWith('og:') ? 'property' : 'name';
        html = html.replace(new RegExp(`(<meta ${attribute}="${key}" content=")[^"]*("[^>]*>)`), `$1${escape(value)}$2`);
    }
    const directory = new URL(`dist${path}/`, root);
    await mkdir(directory, { recursive: true });
    await writeFile(new URL('index.html', directory), html);
    console.log(`SEO: ${path}/ → ${page.robots}`);
}
