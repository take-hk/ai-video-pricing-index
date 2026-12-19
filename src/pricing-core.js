/* pricing-core/v1 — TAKE123 single pricing calculation core (2026-12-12).
   ONE source, injected verbatim between TK-PRICING-CORE markers into
   esa/entry.js (compare SSR + model pages + /api), take123_template.html
   (compare interactive) and the homepage matrix (zh+en). Build assertion
   (pricing_assert.py) hashes all copies and recomputes sampled rows;
   any drift fails the build. Rules: only status=verified, known matching
   resolution, not expired (>7d), not starting-at rows enter a lowest
   judgement; USD/CNY never converted; billing bases (monthly / annual /
   api) never mixed inside one lowest pool — default basis is monthly/API,
   annual is a separately labelled pool. */
var TK_PRICING_CORE_VERSION = 'pricing-core/v1';
function tkStaleLevel(verifiedDate, todayStr) {
  var vd = String(verifiedDate || '').slice(0, 10);
  if (vd.length !== 10 || !todayStr) return 'unknown';
  var age = Math.round((Date.parse(todayStr) - Date.parse(vd)) / 86400000);
  if (!isFinite(age)) return 'unknown';
  return age > 7 ? 'expired' : age > 3 ? 'review' : 'fresh';
}
function tkStartingAt(r) { return !!(r && r.starting_at === true); }
function tkResMatch(rowRes, res) {
  if (!rowRes || !res) return false;
  return String(rowRes).split('/').indexOf(res) >= 0;
}
/* Expand one registry row into priced plan entries at dur seconds.
   billing: 'monthly' (default; per-second rows bill as 'api') or
   'annual' (annual_monthly_price where present, else the plan is
   omitted — never silently falls back to monthly inside annual pool).
   Returns [] for conflict/unverified (no price is ever shown). */
function tkRowPrices(r, dur, billing) {
  var out = [];
  if (!r || r.status === 'conflict' || r.status === 'unverified') return out;
  dur = Number(dur) > 0 ? Number(dur) : 5;
  if (r.per_second) {
    var lab = r.per_second_labels || {};
    ['entry', 'main'].forEach(function (k) {
      var ps = r.per_second[k];
      if (ps != null && isFinite(ps) && ps > 0)
        out.push({ r: r, tier_key: k, tier: null, plan: lab[k] || '',
          billing: 'api', per_second: ps, p: ps * dur });
    });
    return out;
  }
  if (r.credits_per_5s == null || !(Number(r.credits_per_5s) > 0)) return out;
  [['tier_entry', 'entry'], ['tier_main', 'main'], ['tier_best', 'best']].forEach(function (pair) {
    var t = r[pair[0]];
    if (!t || !(Number(t.credits_month) > 0)) return;
    var tp, bill;
    if (billing === 'annual') {
      /* annual-named plans store the annual monthly-equivalent in
         monthly_price; plain monthly plans without an annual price
         are omitted from the annual pool, never substituted */
      var annualNamed = /年付|annual/i.test(t.name || '');
      tp = t.annual_monthly_price != null ? t.annual_monthly_price
        : annualNamed ? t.monthly_price : null;
      if (tp == null) return;
      bill = 'annual';
    } else {
      /* annual-named plans store annual monthly-equivalent in
         monthly_price; never show them in the monthly pool */
      if (/年付|annual/i.test(t.name || '')) return;
      if (t.monthly_price == null) return;
      tp = t.monthly_price; bill = 'monthly';
    }
    if (!isFinite(tp) || !(tp > 0)) return;
    out.push({ r: r, tier_key: pair[1], tier: t, plan: t.name || '',
      billing: bill, tprice: tp,
      credits_needed: r.credits_per_5s * dur / 5,
      p: r.credits_per_5s * (dur / 5) * tp / t.credits_month });
  });
  return out;
}
function tkElig(r, x, res, todayStr, billing) {
  /* annual-derived per-second prices never enter the monthly pool */
  if (r && r.billing_basis === 'annual_derived' && billing !== 'annual') return false;
  if (x && x.tier && billing !== 'annual' && /年付|annual/i.test(x.tier.name || '')) return false;
  return !!(r && x && r.status === 'verified' && tkResMatch(r.resolution, res) &&
    tkStaleLevel(r.verified_date, todayStr) !== 'expired' &&
    tkStaleLevel(r.verified_date, todayStr) !== 'unknown' &&
    !tkStartingAt(r) && isFinite(x.p) && x.p > 0);
}
function tkComparabilityKey(r, res, billing) {
  return [r.brand || r.model_id || '', r.version || '', res || '',
    r.currency || '', billing || 'monthly'].join('|');
}
/* Lowest per currency inside ONE comparability pool. */
function tkLowest(rows, dur, res, billing, todayStr) {
  var min = {};
  (rows || []).forEach(function (r) {
    tkRowPrices(r, dur, billing).forEach(function (x) {
      if (!tkElig(r, x, res, todayStr, billing)) return;
      if (billing === 'annual' && x.billing === 'api') return;
      if (min[r.currency] == null || x.p < min[r.currency].p) min[r.currency] = x;
    });
  });
  return min;
}
/* ---- cost solver (B5): four quantities kept apart ----
   consumption (credits/seconds actually burned, waste-adjusted),
   minimum purchase combination (whole plans/packs you must buy),
   cash paid, effective cost per usable clip. Anything the registry
   does not state (tax, fees, minimum top-up, credit expiry) is listed
   in excludes, never invented. r = waste rate in [0,1). */
function tkCostSolve(r, opts) {
  opts = opts || {};
  var dur = Number(opts.dur == null ? 5 : opts.dur);
  var target = Math.floor(Number(opts.target == null ? 1 : opts.target));
  var waste = Number(opts.waste || 0);
  var billing = opts.billing === 'annual' ? 'annual' : 'monthly';
  var base = { calc_version: TK_PRICING_CORE_VERSION,
    snapshot_hash: opts.snapshot_hash || null,
    assumptions: { dur_s: dur, target_usable: target, waste_rate: waste,
      billing: billing, linear_per_second: true },
    excludes: ['tax', 'payment_fees', 'credit_expiry'],
    status: r ? r.status : null, currency: r ? r.currency : null,
    verified_date: r ? (r.verified_date || null) : null };
  if (!(dur > 0 && dur <= 3600)) { base.error = 'dur_out_of_range'; return base; }
  if (!(target >= 1 && target <= 1000000)) { base.error = 'target_out_of_range'; return base; }
  if (!(waste >= 0 && waste <= 0.99)) { base.error = 'waste_rate_out_of_range'; return base; }
  if (!r || r.status !== 'verified') { base.error = 'not_verified_no_price'; return base; }
  var generations = Math.ceil(target / (1 - waste));
  base.consumption = { generations: generations, usable: target };
  var options = tkRowPrices(r, dur, billing).map(function (x) {
    var o = { tier_key: x.tier_key, plan: x.plan, billing: x.billing,
      amortised_per_clip: x.p, amortised_total: x.p * generations };
    if (x.billing === 'api') {
      o.consumption_seconds = dur * generations;
      o.minimum_purchase = null;
      o.minimum_purchase_note = 'api_minimum_topup_not_in_registry';
      o.cash_paid = o.amortised_total;
      o.excludes = ['api_minimum_topup'];
    } else {
      var need = x.credits_needed * generations;
      var packs = Math.max(1, Math.ceil(need / x.tier.credits_month));
      o.consumption_credits = need;
      o.minimum_purchase = { plans: packs, plan_name: x.plan,
        credits_each: x.tier.credits_month,
        credits_total: packs * x.tier.credits_month,
        credits_leftover: packs * x.tier.credits_month - need,
        basis_zh: x.billing === 'annual'
          ? '按单月内跑完全部条数需购 ' + packs + ' 个年付席位估算，不含跨月分摊'
          : '按单月内跑完全部条数需购 ' + packs + ' 个月付席位估算，不含跨月分摊',
        basis_en: x.billing === 'annual'
          ? 'Estimated as ' + packs + ' annual seat(s) needed to run all clips within a single month; no cross-month spreading'
          : 'Estimated as ' + packs + ' monthly seat(s) needed to run all clips within a single month; no cross-month spreading' };
      /* annual billing: cash is 12 monthly-equivalents up front */
      o.cash_paid = packs * x.tprice * (x.billing === 'annual' ? 12 : 1);
      o.cash_note = x.billing === 'annual' ? 'annual_upfront_12x' : 'monthly_plan';
    }
    o.effective_per_usable = o.cash_paid / target;
    return o;
  });
  base.options = options;
  if (!options.length) base.error = 'no_priced_plan_at_basis';
  return base;
}
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { TK_PRICING_CORE_VERSION: TK_PRICING_CORE_VERSION,
    tkStaleLevel: tkStaleLevel, tkStartingAt: tkStartingAt,
    tkResMatch: tkResMatch, tkRowPrices: tkRowPrices, tkElig: tkElig,
    tkComparabilityKey: tkComparabilityKey, tkLowest: tkLowest,
    tkCostSolve: tkCostSolve };
}
