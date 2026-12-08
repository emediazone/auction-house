import assert from 'node:assert/strict';
import { access } from 'node:fs/promises';
import { createElement as h } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { createServer } from 'vite';

const server = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' });
try {
  const { lots } = await server.ssrLoadModule('/src/data/lots.ts');
  const { LotsPage } = await server.ssrLoadModule('/src/pages/LotsPage.tsx');
  const { ArtworkPage } = await server.ssrLoadModule('/src/pages/ArtworkPage.tsx');
  const { LotDetailPage } = await server.ssrLoadModule('/src/pages/LotDetailPage.tsx');
  const props = { watchedLotIds: [], onQuickView() {}, onInquiry() {}, onToggleWatch() {} };
  const render = (path, pattern, page) => renderToStaticMarkup(
    h(MemoryRouter, { initialEntries: [path] },
      h(Routes, {}, h(Route, { path: pattern, element: h(page, props) }))),
  );
  const catalogue = render('/lots', '/lots', LotsPage);
  const gallery = render('/artwork', '/artwork', ArtworkPage);
  for (const key of ['lotNumber', 'id', 'slug']) {
    assert.equal(new Set(lots.map(lot => lot[key])).size, lots.length, key);
  }
  for (const lot of lots) {
    const path = '/lots/' + lot.slug;
    assert.ok(catalogue.includes('href="' + path + '"'), path);
    await access('public' + lot.image);
    const preview = lot.image.replace('/images/', '/images/previews/').replace(/\.[^.]+$/, '.jpg');
    await access('public' + preview);
    assert.ok(gallery.includes('src="' + preview + '"'), preview);
    assert.ok(gallery.includes('href="' + path + '"'), path);
    assert.ok(gallery.includes('href="' + lot.image + '"'), lot.image);
    const page = render(path, '/lots/:slug', LotDetailPage);
    assert.ok(page.includes('Lot ' + lot.lotNumber + '</p>'), path);
    assert.ok(page.includes('src="' + lot.image + '"'), lot.image);
    assert.ok(page.includes('House Disclaimer'), path);
    if (lot.slug === 'achilles-heel-insert') assert.ok(page.includes('Just wear it.'));
    if (lot.slug === 'socrates-exercise-regimen') assert.ok(page.includes('Walk around. Ask questions.'));
  }
  console.log('Checked ' + lots.length + ' catalogue and gallery entries, detail pages, previews and full-size plates.');
} finally {
  await server.close();
}
