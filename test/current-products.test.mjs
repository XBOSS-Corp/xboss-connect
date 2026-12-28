import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { loadCatalog, productInfoUrl, productStartUrl, findProduct, searchProducts } from '../src/catalog.mjs';
import { previousPage } from '../scripts/previous-products.mjs';

const { products } = await loadCatalog();
const guide = JSON.parse(await readFile(new URL('../docs/product-tools.ko.json', import.meta.url), 'utf8'));

test('each live product can be found by exact slug, title and the associated start URL', () => {
  for (const p of products) {
    assert.equal(findProduct(products, p.slug), p);
    assert.equal(findProduct(products, p.name), p);
    assert.ok(searchProducts(products, p.name, { limit: 500 }).includes(p), p.name);
    assert.equal(new URL(new URL(productStartUrl(p)).searchParams.get('returnTo')).searchParams.get('product'), p.slug);
    assert.equal(decodeURIComponent(new URL(productInfoUrl(p)).pathname), '/service-products/' + p.slug);
    assert.equal(previousPage(p.slug), null);
  }
});

test('agent guide and installed catalog cannot disagree about the primary tool', () => {
  const byUrl = new Map(guide.products.map(x => [decodeURI(x.url), x]));
  assert.equal(byUrl.size, guide.products.length);
  assert.equal(byUrl.size, products.length);
  for (const p of products) {
    const g = byUrl.get(decodeURI(p.url));
    assert.equal(g.name, p.name);
    assert.equal(g.primary_tool, p.mcp.enabled ? p.mcp.name : null);
    if (p.action.startsWith('mcp_bundle.')) {
      assert.equal(g.primary_tool, null);
      assert.equal('xlsx_option' in g, false);
    }
  }
});

test('old links are navigation only and do not resolve to filing actions', async () => {
  for (const kind of ['acqs', 'los']) {
    const slug = 'edi-fourinsure-b1-member-qualification-' + kind + '-save';
    assert.throws(() => findProduct(products, slug));
    const text = await readFile(new URL('../docs/products/' + slug + '.md', import.meta.url), 'utf8');
    assert.equal(text.replace(/\r\n/g, '\n'), previousPage(slug));
    assert.doesNotMatch(text, /--execute|__.*__|https?:/);
  }
  assert.equal(previousPage('unexpected-entry'), null);
});

test('Korean task queries point to matching source products, never a synthetic API', () => {
  for (const [query,slug] of [
    ['은행 입금', 'woori-bank-accounts-transaction-history-search'],
    ['홈택스 전자세금계산서', '전자세금계산서-목록'],
    ['고용보험 가입정보','comwel-info-workplace-insurance-enrollment-search'],
    ['법인세 분기','corporate-tax-pack-quarter-v1-generate'],
    ['Google 측정','google-measurement-audit'],
    ['정부24 사업자등록증명원','gov24-business-registration-certificate-issue'],
    ['급여명세서','register-xlsx'],
  ]) assert.ok(searchProducts(products,query).some(p => p.slug === slug), query);
});
