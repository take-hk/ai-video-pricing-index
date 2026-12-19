'use strict';
const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const core = require('../src/pricing-core.js');

const T = '2026-12-12';
const row = (o) => Object.assign({
  brand: 'seedance', version: '2.5', platform_name: 'P', currency: 'USD',
  resolution: '1080p', credits_per_5s: 80, status: 'verified',
  verified_date: '2026-12-12',
  tier_main: { name: 'Plus', monthly_price: 59, annual_monthly_price: 35,
    credits_month: 1200 },
}, o || {});
const round2 = (x) => Math.round(x * 100) / 100;

describe('currency pools never mix', () => {
  it('lowest is per-currency; a cheaper CNY row never wins the USD pool', () => {
    const usd = row();
    const cny = row({ currency: 'CNY', platform_name: 'CN',
      tier_main: { name: 'Plus', monthly_price: 10, credits_month: 1200 } });
    const low = core.tkLowest([usd, cny], 5, '1080p', 'monthly', T);
    assert.equal(round2(low.USD.p), 3.93);
    assert.equal(low.USD.r.platform_name, 'P');
    assert.equal(round2(low.CNY.p), 0.67);
    assert.equal(low.CNY.r.platform_name, 'CN');
  });

  it('comparability key separates currency and billing basis', () => {
    assert.notEqual(
      core.tkComparabilityKey(row(), '1080p', 'monthly'),
      core.tkComparabilityKey(row({ currency: 'CNY' }), '1080p', 'monthly'));
    assert.notEqual(
      core.tkComparabilityKey(row(), '1080p', 'monthly'),
      core.tkComparabilityKey(row(), '1080p', 'annual'));
  });
});

describe('annual never enters the monthly pool', () => {
  it('annual pool prices from annual_monthly_price, monthly from monthly', () => {
    assert.equal(round2(core.tkRowPrices(row(), 5, 'monthly')[0].p), 3.93);
    const annual = core.tkRowPrices(row(), 5, 'annual');
    assert.equal(annual.length, 1);
    assert.equal(annual[0].billing, 'annual');
    assert.equal(round2(annual[0].p), 2.33);
  });

  it('annual-named plan is ineligible in monthly, eligible in annual', () => {
    const r = row({ tier_main: { name: 'Plus 年付', monthly_price: 35,
      credits_month: 1200 } });
    const x = core.tkRowPrices(r, 5, 'monthly')[0];
    assert.equal(core.tkElig(r, x, '1080p', T, 'monthly'), false);
    const xa = core.tkRowPrices(r, 5, 'annual')[0];
    assert.equal(core.tkElig(r, xa, '1080p', T, 'annual'), true);
  });

  it('annual_derived rows and API rows stay out of the wrong pool', () => {
    const derived = row({ billing_basis: 'annual_derived' });
    const xd = core.tkRowPrices(derived, 5, 'monthly')[0];
    assert.equal(core.tkElig(derived, xd, '1080p', T, 'monthly'), false);
    const api = row({ per_second: { entry: 0.1 }, credits_per_5s: null });
    assert.equal(core.tkLowest([api], 5, '1080p', 'annual', T).USD, undefined);
    assert.equal(round2(core.tkLowest([api], 5, '1080p', 'monthly', T).USD.p), 0.5);
  });

  it('a plan with no annual price is omitted from annual, not substituted', () => {
    const r = row({ tier_main: { name: 'Plus', monthly_price: 59,
      credits_month: 1200 } });
    assert.equal(core.tkRowPrices(r, 5, 'annual').length, 0);
  });
});

describe('7-day staleness rule', () => {
  it('age 7 days is still eligible, age 8 is expired', () => {
    const d7 = row({ verified_date: '2026-12-05' });
    const d8 = row({ verified_date: '2026-12-04' });
    assert.equal(core.tkStaleLevel('2026-12-05', T), 'review');
    assert.equal(core.tkStaleLevel('2026-12-04', T), 'expired');
    assert.equal(core.tkElig(d7, core.tkRowPrices(d7, 5)[0], '1080p', T), true);
    assert.equal(core.tkElig(d8, core.tkRowPrices(d8, 5)[0], '1080p', T), false);
  });

  it('unknown verified date is never eligible; stale cheap row loses', () => {
    const unknown = row({ verified_date: '' });
    assert.equal(core.tkStaleLevel('', T), 'unknown');
    assert.equal(core.tkElig(unknown, core.tkRowPrices(unknown, 5)[0], '1080p', T), false);
    const staleCheap = row({ verified_date: '2026-12-01',
      tier_main: { name: 'Cheap', monthly_price: 1, credits_month: 99999 } });
    assert.equal(round2(core.tkLowest([row(), staleCheap], 5, '1080p', 'monthly', T).USD.p), 3.93);
  });
});

describe('exact resolution matching & non-verified exclusion', () => {
  it('exact and multi-resolution rows match; other/unknown do not', () => {
    assert.equal(core.tkResMatch('1080p', '1080p'), true);
    assert.equal(core.tkResMatch('720p/1080p', '1080p'), true);
    assert.equal(core.tkResMatch('720p', '1080p'), false);
    assert.equal(core.tkResMatch('', '1080p'), false);
    assert.equal(core.tkResMatch(null, '1080p'), false);
  });

  it('a cheaper 720p row never wins the 1080p lowest', () => {
    const cheap720 = row({ resolution: '720p',
      tier_main: { name: 'Cheap', monthly_price: 1, credits_month: 99999 } });
    assert.equal(round2(core.tkLowest([row(), cheap720], 5, '1080p', 'monthly', T).USD.p), 3.93);
    assert.ok(core.tkLowest([row(), cheap720], 5, '720p', 'monthly', T).USD.p < 0.01);
  });

  it('pending / starting-at / conflict / unverified rows never price as lowest', () => {
    for (const bad of [{ status: 'pending' }, { starting_at: true }]) {
      const r = row(Object.assign({ tier_main: { name: 'Cheap',
        monthly_price: 1, credits_month: 99999 } }, bad));
      assert.equal(round2(core.tkLowest([row(), r], 5, '1080p', 'monthly', T).USD.p), 3.93);
    }
    assert.equal(core.tkRowPrices(row({ status: 'conflict' }), 5).length, 0);
    assert.equal(core.tkRowPrices(row({ status: 'unverified' }), 5).length, 0);
  });
});

describe('real-cost solver (tkCostSolve)', () => {
  it('waste-adjusted generations round up: ceil(target / (1 - waste))', () => {
    assert.equal(core.tkCostSolve(row(), { target: 3, waste: 0 }).consumption.generations, 3);
    assert.equal(core.tkCostSolve(row(), { target: 3, waste: 0.5 }).consumption.generations, 6);
    assert.equal(core.tkCostSolve(row(), { target: 10, waste: 0.3 }).consumption.generations, 15);
    assert.equal(core.tkCostSolve(row(), { target: 1, waste: 0.99 }).consumption.generations, 100);
  });

  it('whole plans round up; cash paid and effective-per-usable stay apart', () => {
    const cs = core.tkCostSolve(row(), { target: 16, waste: 0 });
    assert.equal(cs.options[0].minimum_purchase.plans, 2);
    assert.equal(cs.options[0].cash_paid, 118);
    assert.equal(cs.options[0].effective_per_usable, 118 / 16);
    assert.equal(round2(cs.options[0].amortised_per_clip), 3.93);
  });

  it('rejects out-of-range inputs and unverified rows cleanly', () => {
    assert.equal(core.tkCostSolve(row(), { target: 0 }).error, 'target_out_of_range');
    assert.equal(core.tkCostSolve(row(), { target: -5 }).error, 'target_out_of_range');
    assert.equal(core.tkCostSolve(row(), { waste: 1 }).error, 'waste_rate_out_of_range');
    assert.equal(core.tkCostSolve(row(), { waste: -0.1 }).error, 'waste_rate_out_of_range');
    assert.equal(core.tkCostSolve(row({ status: 'pending' }), {}).error, 'not_verified_no_price');
  });

  it('entry===main per-second keeps both tiers & annual wording is single-month seat', () => {
    const api = row({ per_second: { entry: 0.5, main: 0.5 }, credits_per_5s: null });
    const xs = core.tkRowPrices(api, 5, 'monthly');
    assert.deepEqual(xs.map((x) => x.tier_key), ['entry', 'main']);
    const cs = core.tkCostSolve(row(), { target: 16, waste: 0, billing: 'annual' });
    assert.match(cs.options[0].minimum_purchase.basis_en, /annual seat\(s\) needed to run all clips within a single month/);
  });
});

it('pricing-core.js matches production TAKE.HK SHA-256 fingerprint', () => {
  const src = fs.readFileSync(path.join(__dirname, '../src/pricing-core.js'), 'utf8').trim();
  const sha16 = crypto.createHash('sha256').update(src).digest('hex').slice(0, 16);
  assert.equal(sha16, '537b0624484b592d');
});
