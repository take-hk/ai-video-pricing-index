'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');

let mod;
async function loadSync() {
  if (!mod) mod = await import('../scripts/sync.mjs');
  return mod;
}

const sampleModels = {
  schema: 'take-api-models/v1',
  updated: '2026-12-19',
  count: 2,
  models: [
    {
      slug: 'seedance-2-5',
      name: 'Seedance 2.5',
      brand: 'seedance',
      version: '2.5',
      spec: '15s 1080p',
      status: 'verified',
      usd_min: 5.73,
      usd_max: 16.89,
      cny_min: null,
      cny_max: null,
      plans: 2,
      url: 'https://take.hk/models/seedance-2-5/',
      url_en: 'https://take.hk/en/models/seedance-2-5/',
    },
    {
      slug: 'happywan',
      name: 'HappyWan',
      brand: 'happywan',
      version: '1.0',
      spec: '15s 1080p',
      status: 'verifying',
      usd_min: null,
      usd_max: null,
      cny_min: null,
      cny_max: null,
      plans: 0,
      url: 'https://take.hk/models/happywan/',
      url_en: 'https://take.hk/en/models/happywan/',
    },
  ],
};

const samplePricing = {
  schema: 'take-api-pricing/v1',
  calc_version: 'pricing-core/v1',
  updated: '2026-12-19',
  count: 3,
  total: 3,
  rows: [
    {
      brand: 'seedance',
      brand_name: 'Seedance',
      version: '2.5',
      platform: 'fal.ai',
      platform_id: 'fal-ai',
      currency: 'USD',
      resolution: '1080p',
      status: 'verified',
      verified_date: '2026-12-18',
      stale: 'fresh',
      source_url: 'https://fal.ai/pricing',
      per_second_entry: 0.4,
      per_second_main: 0.4,
      meter: 'api',
      starting_at: false,
      recheck: false,
      variant: null,
      per_clip_5s_entry: 2.0,
      per_clip_5s_main: 2.0,
      per_clip_15s_entry: 6.0,
      per_clip_15s_main: 6.0,
    },
    {
      brand: 'seedance',
      brand_name: 'Seedance',
      version: '2.5',
      platform: '即梦',
      platform_id: 'jimeng',
      currency: 'CNY',
      resolution: '1080p',
      status: 'verified',
      verified_date: '2026-12-18',
      stale: 'fresh',
      source_url: 'https://jimeng.jianying.com/pricing',
      credits_per_5s: 20,
      tier_main: { name: 'Plus', monthly_price: 69, credits_month: 1000 },
      meter: 'sub',
      starting_at: false,
      recheck: false,
      variant: null,
      per_clip_5s_main: 1.38,
      per_clip_15s_main: 4.14,
    },
    {
      brand: 'happywan',
      brand_name: 'HappyWan',
      version: '1.0',
      platform: 'HappyWan',
      platform_id: 'happywan',
      currency: 'USD',
      resolution: '1080p',
      status: 'conflict',
      verified_date: '2026-12-18',
      stale: 'fresh',
      source_url: 'javascript:alert(1)',
      meter: 'api',
      starting_at: false,
      recheck: true,
      variant: null,
      per_clip_5s_main: null,
      per_clip_15s_main: null,
    },
  ],
};

describe('sync.mjs artifact generation & safety guards', () => {
  it('generates deterministic README, CSV, and metadata with model backlinks', async () => {
    const { generateArtifacts } = await loadSync();
    const a1 = generateArtifacts(sampleModels, samplePricing, { minRows: 1 });
    const a2 = generateArtifacts(sampleModels, samplePricing, { minRows: 1 });
    assert.equal(a1['README.md'], a2['README.md']);
    assert.equal(a1['data/pricing-verified.csv'], a2['data/pricing-verified.csv']);
    assert.equal(a1['data/snapshot-meta.json'], a2['data/snapshot-meta.json']);

    const md = a1['README.md'];
    assert.match(md, /https:\/\/take\.hk\/en\/models\/seedance-2-5\//);
    assert.match(md, /https:\/\/take\.hk\/en\/models\/happywan\//);
    assert.match(md, /HappyWan.*verifying \(0 price\)/);
    assert.match(md, /USD · Direct API/);
    assert.match(md, /CNY · Subscription Derived/);
    assert.doesNotMatch(md, /javascript:/i);
    assert.equal(a1.meta.cross_verified_prices, 3);
  });

  it('rejects pricing-core drift between live API and src/pricing-core.js', async () => {
    const { validatePayloads } = await loadSync();
    const bad = structuredClone(samplePricing);
    bad.rows[0].per_clip_5s_main = 9.99; // contradicts per_second_main=0.4 (5s = 2.00)
    assert.throws(() => validatePayloads(sampleModels, bad, { minRows: 1 }), /pricing-core mismatch/);
  });

  it('neutralizes markdown table injection, bad URLs, and CSV formula cells', async () => {
    const { escMd, safeUrl, escCsv } = await loadSync();
    assert.equal(escMd('Foo | Bar\nBaz'), 'Foo \\| Bar Baz');
    assert.equal(safeUrl('javascript:alert(1)'), null);
    assert.equal(safeUrl('https://example.com/a (b)'), 'https://example.com/a%20%28b%29');
    assert.equal(escCsv('=SUM(A1:A2)'), "'=SUM(A1:A2)");
    assert.equal(escCsv('hello, "world"'), '"hello, ""world"""');
  });
});
