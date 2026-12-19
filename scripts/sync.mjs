#!/usr/bin/env node
/**
 * Sync daily dual-source verified AI video pricing from https://take.hk/api/
 * into deterministic JSON, CSV, metadata, and README.md benchmark tables.
 *
 * Zero external dependencies (Node >= 20).
 *
 * Usage:
 *   node scripts/sync.mjs                         # fetch live from take.hk and write files
 *   node scripts/sync.mjs --from-disk             # regenerate README/CSV/meta from local data/*.json
 *   node scripts/sync.mjs --check                 # verify committed README/CSV/meta match data/*.json (offline)
 *   node scripts/sync.mjs --fixture <dir> --out <dir>
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import core from '../src/index.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const MODELS_API = process.env.TAKE_MODELS_API || 'https://take.hk/api/models';
const PRICING_API = process.env.TAKE_PRICING_API || 'https://take.hk/api/pricing';
const USER_AGENT = 'take-hk-ai-video-pricing-index/1.0 (+https://github.com/take-hk/ai-video-pricing-index)';

const PLATFORM_NAMES = {
  'aliyun-bailian': 'Aliyun Bailian',
  'bihui-liuguang': 'Bihui Liuguang',
  'dreamina-intl': 'Dreamina (Intl)',
  'fal-ai': 'fal.ai',
  'gemini-api-fast': 'Google Gemini API (Fast)',
  'gemini-api-lite': 'Google Gemini API (Lite)',
  'gemini-api-standard': 'Google Gemini API (Standard)',
  'google-gemini-api': 'Google Gemini API',
  'google-vertex': 'Google Vertex AI',
  'hailuo-ai': 'Hailuo AI',
  'higgsfield': 'Higgsfield (Sub)',
  'higgsfield-api': 'Higgsfield API',
  'invideo-ai': 'Invideo AI',
  'jimeng': 'Jimeng',
  'kaiber': 'Kaiber',
  'kie-ai': 'Kie.ai',
  'kling': 'Kling (Sub)',
  'kling-api': 'Kling Official API',
  'kling-cn': 'Kling CN (Sub)',
  'libtv': 'LibTV',
  'luma': 'Luma Dream Machine',
  'luma-api': 'Luma API',
  'minimax-api': 'MiniMax Official API (Intl)',
  'minimax-api-cn': 'MiniMax Official API (CN)',
  'minimax-hailuo-h3': 'MiniMax Hailuo H3',
  'oiioii': 'OiiOii',
  'openart': 'OpenArt',
  'piapi': 'PiAPI',
  'pika': 'Pika',
  'pixverse': 'PixVerse',
  'pollo-ai': 'Pollo AI',
  'replicate': 'Replicate',
  'runway': 'Runway (Sub)',
  'runway-dev': 'Runway Dev API',
  'sand-ai': 'Sand.ai',
  'segmind': 'Segmind',
  'shinegenai': 'ShineGenAI',
  'siliconflow': 'SiliconFlow',
  'tapnow': 'TapNow',
  'topview': 'Topview',
  'vidmuse': 'VidMuse',
  'vidomuse': 'VidoMuse',
  'viggle-ai': 'Viggle AI',
  'volcengine': 'Volcengine Ark',
  'wavespeed': 'WaveSpeedAI',
  'xiaoyunque': 'Xiaoyunque',
};

export function platformLabel(row) {
  const id = String(row.platform_id || '').trim();
  if (PLATFORM_NAMES[id]) return PLATFORM_NAMES[id];
  if (id) {
    return id
      .split(/[-_]+/)
      .filter(Boolean)
      .map((w) => (['ai', 'api', 'cn', 'intl', 'dev'].includes(w.toLowerCase()) ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)))
      .join(' ');
  }
  return String(row.platform || 'Unknown').trim();
}

export function escMd(s) {
  return String(s == null ? '' : s)
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\|/g, '\\|')
    .replace(/\s+/g, ' ')
    .trim();
}

export function safeUrl(u) {
  const s = String(u || '').trim();
  if (!/^https?:\/\//i.test(s)) return null;
  return s.replace(/\s/g, '%20').replace(/\(/g, '%28').replace(/\)/g, '%29');
}

export function escCsv(val) {
  if (val == null) return '';
  let s = String(val).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, ' ');
  if (/^[=+\t\r@]/.test(s)) s = "'" + s;
  if (/[",\r\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
  return s;
}

export function fmtMoney(currency, val) {
  if (val == null || !Number.isFinite(Number(val))) return '—';
  const n = Number(val);
  const sym = currency === 'CNY' ? '¥' : '$';
  return `${sym}${n.toFixed(2)}`;
}

export function fmtRange(currency, min, max) {
  if (min == null || max == null) return '_verifying_';
  const a = fmtMoney(currency, min);
  const b = fmtMoney(currency, max);
  return a === b ? a : `${a} – ${b}`;
}

async function fetchJsonWithRetry(url, retries = 3) {
  let lastErr;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': USER_AGENT, Accept: 'application/json' },
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) {
        await res.body?.cancel();
        const err = new Error(`HTTP ${res.status} fetching ${url}`);
        if (res.status < 500 && res.status !== 429) throw err; // do not retry 4xx
        throw err;
      }
      return await res.json();
    } catch (err) {
      lastErr = err;
      if (attempt < retries && !/HTTP 4(?!29)/.test(err.message)) {
        await new Promise((r) => setTimeout(r, 800 * attempt));
        continue;
      }
      break;
    }
  }
  throw lastErr;
}

/**
 * Adapt flattened /api/pricing row back into pricing-core.js row shape so we
 * can cross-verify live API numbers directly against src/pricing-core.js.
 */
export function adaptApiRowForCore(r) {
  const adapted = { ...r };
  if (r.per_second_entry != null || r.per_second_main != null) {
    adapted.per_second = {
      entry: r.per_second_entry,
      main: r.per_second_main,
    };
  }
  return adapted;
}

export function validatePayloads(modelsPayload, pricingPayload, { minRows = 1 } = {}) {
  if (!modelsPayload || !Array.isArray(modelsPayload.models) || modelsPayload.models.length === 0) {
    throw new Error('Invalid /api/models payload: missing models[]');
  }
  if (!pricingPayload || !Array.isArray(pricingPayload.rows) || pricingPayload.rows.length < minRows) {
    throw new Error(`Invalid /api/pricing payload: expected at least ${minRows} rows`);
  }
  if (pricingPayload.calc_version && pricingPayload.calc_version !== core.TK_PRICING_CORE_VERSION) {
    throw new Error(`calc_version drift: API=${pricingPayload.calc_version}, local=${core.TK_PRICING_CORE_VERSION}`);
  }

  for (const m of modelsPayload.models) {
    if (!m.slug || !m.name) throw new Error(`Malformed model entry: ${JSON.stringify(m)}`);
    if (!m.url_en || !/^https:\/\/take\.hk\/en\/models\//.test(m.url_en)) {
      throw new Error(`Invalid model url_en for ${m.slug}: ${m.url_en}`);
    }
    if (m.usd_min != null && (!Number.isFinite(m.usd_min) || m.usd_min <= 0)) {
      throw new Error(`Invalid usd_min for ${m.slug}: ${m.usd_min}`);
    }
    if (m.cny_min != null && (!Number.isFinite(m.cny_min) || m.cny_min <= 0)) {
      throw new Error(`Invalid cny_min for ${m.slug}: ${m.cny_min}`);
    }
  }

  // Cross-verify verified non-floor rows against src/pricing-core.js
  let checked = 0;
  for (const r of pricingPayload.rows) {
    if (!['USD', 'CNY'].includes(r.currency)) {
      throw new Error(`Unexpected currency "${r.currency}" on ${r.brand}/${r.platform_id}`);
    }
    if (r.status !== 'verified' || r.meter === 'floor' || r.recheck || r.variant || r.starting_at) {
      continue;
    }
    if (r.per_clip_5s_main == null && r.per_clip_5s_entry == null) continue;
    const computed = core.tkRowPrices(adaptApiRowForCore(r), 5, 'monthly');
    for (const key of ['entry', 'main', 'best']) {
      const apiVal = r[`per_clip_5s_${key}`];
      if (apiVal == null) continue;
      const match = computed.find((x) => x.tier_key === key);
      if (!match) continue;
      if (Math.abs(match.p - apiVal) > 0.02) {
        throw new Error(
          `pricing-core mismatch on ${r.brand} ${r.version} ${r.platform_id} (${key}): core=${match.p.toFixed(4)} vs api=${apiVal}`
        );
      }
      checked++;
    }
  }
  return { crossVerifiedPrices: checked };
}

function modelUrlForRow(r, models) {
  const byBrandVer = models.find((m) => m.brand === r.brand && String(m.version || '') === String(r.version || ''));
  if (byBrandVer) return { name: byBrandVer.name, url: byBrandVer.url_en, slug: byBrandVer.slug };
  const byBrand = models.find((m) => m.brand === r.brand);
  if (byBrand) return { name: `${r.brand_name || byBrand.name} ${r.version || ''}`.trim(), url: byBrand.url_en, slug: byBrand.slug };
  return { name: `${r.brand_name || r.brand} ${r.version || ''}`.trim(), url: 'https://take.hk/en/models/', slug: '' };
}

function rowBestPrice(r, dur) {
  const prefix = dur === 15 ? 'per_clip_15s_' : 'per_clip_5s_';
  const vals = ['main', 'entry', 'best']
    .map((k) => ({ tier: k, val: r[prefix + k] }))
    .filter((x) => x.val != null && Number.isFinite(Number(x.val)) && Number(x.val) > 0);
  if (!vals.length) return null;
  vals.sort((a, b) => a.val - b.val);
  return vals[0];
}

function isLowestEligibleRow(r) {
  return (
    r.status === 'verified' &&
    r.stale !== 'expired' &&
    r.meter !== 'floor' &&
    !r.recheck &&
    !r.variant &&
    r.starting_at !== true &&
    r.billing_basis !== 'annual_derived' &&
    Boolean(r.resolution)
  );
}

export function buildCsv(modelsPayload, pricingPayload) {
  const models = modelsPayload.models;
  const header = [
    'model_slug',
    'model_name',
    'brand',
    'version',
    'platform_id',
    'platform_name',
    'currency',
    'meter',
    'resolution',
    'status',
    'stale',
    'verified_date',
    'starting_at',
    'per_clip_5s_entry',
    'per_clip_5s_main',
    'per_clip_5s_best',
    'per_clip_15s_entry',
    'per_clip_15s_main',
    'per_clip_15s_best',
    'source_url',
    'take_model_url',
  ];
  const verifiedRows = [...pricingPayload.rows]
    .filter((r) => r.status === 'verified')
    .sort((a, b) =>
      `${a.brand}|${a.version}|${a.currency}|${a.meter}|${a.platform_id}|${a.resolution}`.localeCompare(
        `${b.brand}|${b.version}|${b.currency}|${b.meter}|${b.platform_id}|${b.resolution}`
      )
    );

  const lines = [header.join(',')];
  for (const r of verifiedRows) {
    const m = modelUrlForRow(r, models);
    const cols = [
      m.slug,
      m.name,
      r.brand,
      r.version,
      r.platform_id,
      platformLabel(r),
      r.currency,
      r.meter,
      r.resolution || '',
      r.status,
      r.stale || '',
      r.verified_date || '',
      r.starting_at ? 'true' : 'false',
      r.per_clip_5s_entry ?? '',
      r.per_clip_5s_main ?? '',
      r.per_clip_5s_best ?? '',
      r.per_clip_15s_entry ?? '',
      r.per_clip_15s_main ?? '',
      r.per_clip_15s_best ?? '',
      safeUrl(r.source_url) || '',
      m.url,
    ];
    lines.push(cols.map(escCsv).join(','));
  }
  return lines.join('\n') + '\n';
}

export function buildReadme(modelsPayload, pricingPayload, meta) {
  const models = modelsPayload.models;
  const rows = pricingPayload.rows;
  const updated = pricingPayload.updated || modelsPayload.updated || 'unknown';

  // Table 1: 9-Model Benchmark Summary
  const summaryLines = [
    '| Model | Spec | USD / Clip | CNY / Clip | Verified Plans | Status | Live Page |',
    '|---|---|---:|---:|---:|---|---|',
  ];
  for (const m of models) {
    const statusBadge = m.status === 'verified' && m.plans > 0 ? 'verified' : 'verifying (0 price)';
    summaryLines.push(
      `| **[${escMd(m.name)}](${m.url_en})** | ${escMd(m.spec || '15s 1080p')} | ${fmtRange('USD', m.usd_min, m.usd_max)} | ${fmtRange('CNY', m.cny_min, m.cny_max)} | ${m.plans || 0} | ${statusBadge} | [Compare →](${m.url_en}) |`
    );
  }

  // Table 2: Lowest Verified Per-Clip Rate by Pool (currency x meter x model)
  const poolSpecs = [
    { currency: 'USD', meter: 'api', title: 'USD · Direct API (Pay-As-You-Go)' },
    { currency: 'USD', meter: 'sub', title: 'USD · Subscription Derived (Monthly Basis)' },
    { currency: 'CNY', meter: 'api', title: 'CNY · Direct API (Pay-As-You-Go)' },
    { currency: 'CNY', meter: 'sub', title: 'CNY · Subscription Derived (Monthly Basis)' },
  ];

  const poolSections = [];
  for (const pool of poolSpecs) {
    const eligible = rows.filter(
      (r) => r.currency === pool.currency && r.meter === pool.meter && isLowestEligibleRow(r)
    );
    // Group by brand + version + resolution -> pick lowest 15s clip price
    const byKey = new Map();
    for (const r of eligible) {
      const best15 = rowBestPrice(r, 15);
      const best5 = rowBestPrice(r, 5);
      if (!best15 || !best5) continue;
      const m = modelUrlForRow(r, models);
      const k = `${m.slug || r.brand}|${r.version}|${r.resolution}`;
      const prev = byKey.get(k);
      if (!prev || best15.val < prev.best15.val) {
        byKey.set(k, { r, m, best5, best15 });
      }
    }
    const winners = [...byKey.values()].sort((a, b) => a.best15.val - b.best15.val);
    if (!winners.length) continue;

    const tbl = [
      `### ${pool.title}`,
      '',
      '| Model | Resolution | Lowest Platform | 5s Clip | 15s Clip | Tier | Verified | Source |',
      '|---|---|---|---:|---:|---|---|---|',
    ];
    for (const { r, m, best5, best15 } of winners) {
      const src = safeUrl(r.source_url);
      const srcCell = src ? `[Official](${src})` : '—';
      tbl.push(
        `| [${escMd(m.name)}](${m.url}) | ${escMd(r.resolution)} | ${escMd(platformLabel(r))} | ${fmtMoney(r.currency, best5.val)} | **${fmtMoney(r.currency, best15.val)}** | \`${best15.tier}\` | ${escMd(r.verified_date || '—')} | ${srcCell} |`
      );
    }
    poolSections.push(tbl.join('\n'));
  }

  // Table 3: Full verified matrix (inside collapsible details for clean scannability + full crawlability)
  const verifiedRows = [...rows]
    .filter((r) => r.status === 'verified' && (r.per_clip_5s_main != null || r.per_clip_5s_entry != null))
    .sort((a, b) =>
      `${a.currency}|${a.brand}|${a.version}|${a.meter}|${a.platform_id}|${a.resolution}`.localeCompare(
        `${b.currency}|${b.brand}|${b.version}|${b.meter}|${b.platform_id}|${b.resolution}`
      )
    );

  const fullLines = [
    '| Model | Platform | Pool | Res | 5s (Main / Entry) | 15s (Main / Entry) | Verified | Source |',
    '|---|---|---|---|---:|---:|---|---|',
  ];
  for (const r of verifiedRows) {
    const m = modelUrlForRow(r, models);
    const p5 = r.per_clip_5s_main != null ? fmtMoney(r.currency, r.per_clip_5s_main) : fmtMoney(r.currency, r.per_clip_5s_entry);
    const p15 = r.per_clip_15s_main != null ? fmtMoney(r.currency, r.per_clip_15s_main) : fmtMoney(r.currency, r.per_clip_15s_entry);
    const src = safeUrl(r.source_url);
    fullLines.push(
      `| [${escMd(m.name)}](${m.url}) | ${escMd(platformLabel(r))} | ${r.currency} · ${r.meter} | ${escMd(r.resolution || 'n/a')} | ${p5} | ${p15} | ${escMd(r.verified_date || '—')} | ${src ? `[Link](${src})` : '—'} |`
    );
  }

  return `# AI Video Model Pricing Index — by TAKE.HK

> **Open, daily-synced, dual-source verified per-clip pricing benchmark for generative AI video models** — powered by **[TAKE.HK](https://take.hk/en/)** (East-to-West AI Filmmaking Intelligence).
>
> - **Live interactive table & calculator**: [take.hk/en/take123/](https://take.hk/en/take123/)
> - **Free public JSON API (no key required)**: [take.hk/api/pricing](https://take.hk/api/pricing) · [take.hk/api/models](https://take.hk/api/models) · [take.hk/api/calculate](https://take.hk/api/calculate)
> - **BYOK multi-model node canvas (zero markup)**: [TakeSet (set.take.hk)](https://set.take.hk/)
> - **36-lesson model-agnostic filmmaking curriculum**: [TAKE Academy](https://take.hk/en/academy/course/)
> - **Data snapshot**: \`${updated}\` · **Tracked models**: \`${meta.models_count}\` · **Registry rows**: \`${meta.rows_total}\` (\`${meta.rows_verified}\` verified) · **Calculation core**: \`${meta.calc_version}\` (SHA-256 \`${meta.pricing_core_sha256_16}\`)

---

## Why This Index Exists

AI video platforms hide true per-clip costs behind opaque credit packs, mixed annual/monthly headlines, and inconsistent resolutions. This repository publishes:

1. **Daily verified price snapshots** in JSON ([\`data/pricing.json\`](./data/pricing.json), [\`data/models.json\`](./data/models.json)) and CSV ([\`data/pricing-verified.csv\`](./data/pricing-verified.csv)), automatically synced from [TAKE.HK](https://take.hk/api/pricing).
2. **The exact open-source cost solver** ([\`src/pricing-core.js\`](./src/pricing-core.js)) used in production on TAKE.HK and TakeSet — MIT licensed, zero dependencies, fully unit-tested.
3. **Strict comparability rules** ([\`METHODOLOGY.md\`](./METHODOLOGY.md)):
   - **USD and CNY pools are never converted** into each other.
   - **API list prices, monthly subscriptions, annual-equivalent plans, and "starting at" floor prices are never mixed** in a single lowest-price judgement.
   - **7-day freshness rule**: rows not re-verified within 7 days are excluded from ranges and lowest badges.
   - **Zero hallucinated figures**: conflicting or unverified models (e.g., draft entries) stay \`verifying\` with no fabricated price.

---

## 1. Tracked Models — Verified Per-Clip Price Ranges

All ranges reflect \`status=verified\` rows re-checked within 7 days at each model's primary specification (monthly/API basis; annual-only rates excluded).

${summaryLines.join('\n')}

Full model breakdown & historical price changes: [take.hk/en/models/](https://take.hk/en/models/) · [Change Log](https://take.hk/en/take123/changelog/)

---

## 2. Verified Lowest Per-Clip Rates by Pool

Each table isolates **one currency + one billing meter** so comparisons are strictly apples-to-apples.

${poolSections.join('\n\n')}

---

## 3. Full Verified Pricing Matrix (${verifiedRows.length} Priced Rows)

Machine-readable exports: [\`data/pricing-verified.csv\`](./data/pricing-verified.csv) · [\`data/pricing.json\`](./data/pricing.json) · [Live API](https://take.hk/api/pricing)

<details>
<summary>Expand all ${verifiedRows.length} verified priced rows (USD &amp; CNY, API &amp; Subscription)</summary>

${fullLines.join('\n')}

</details>

---

## 4. Quick Start: Open Cost Solver & Public API

### Fetch Live Prices via \`curl\`

\`\`\`bash
curl -s https://take.hk/api/models | jq '.models[] | {name, spec, usd_min, usd_max, url_en}'
\`\`\`

### Recompute Real Production Cost in Node.js (with Waste Rate & Whole Packs)

\`\`\`js
import fs from 'node:fs';
import { tkCostSolve } from './src/index.mjs';

const { rows } = JSON.parse(fs.readFileSync('./data/pricing.json', 'utf8'));
const row = rows.find((r) => r.brand === 'seedance' && r.resolution === '1080p' && r.status === 'verified');

// Budget for 20 usable 15-second clips assuming a 40% retake/waste rate
const result = tkCostSolve(row, { dur: 15, target: 20, waste: 0.4, billing: 'monthly' });
console.log(result);
\`\`\`

See runnable examples in [\`examples/cost_solver_demo.mjs\`](./examples/cost_solver_demo.mjs) and [\`examples/fetch_pricing.py\`](./examples/fetch_pricing.py).

---

## 5. Verification & Local Development

\`\`\`bash
npm test          # run pricing-core & sync validation tests (Node >= 20, zero deps)
npm run check     # verify README.md & CSV match committed data/*.json
npm run sync      # pull fresh snapshot from https://take.hk/api/pricing & regenerate
\`\`\`

---

## 6. Ecosystem & Citation

- **TAKE.HK (Main Hub — English)**: [https://take.hk/en/](https://take.hk/en/) · **中文**: [https://take.hk/zh/](https://take.hk/zh/)
- **TAKE123 Live Compare**: [https://take.hk/en/take123/](https://take.hk/en/take123/)
- **TakeSet Node Canvas (BYOK)**: [https://set.take.hk/](https://set.take.hk/)
- **AI Filmmaking Academy (36 Lessons)**: [https://take.hk/en/academy/course/](https://take.hk/en/academy/course/)
- **LLM & Agent Reference**: [https://take.hk/llms.txt](https://take.hk/llms.txt) · [https://take.hk/llms-full.txt](https://take.hk/llms-full.txt)

If you use this dataset in articles, benchmarks, or research, please cite via [\`CITATION.cff\`](./CITATION.cff) and link back to the relevant model page on \`https://take.hk/en/models/\`.

---

*Licensed under the [MIT License](./LICENSE). Independent benchmark maintained by TAKE.HK — sorting is strictly by verified price and independent of commercial arrangements.*
`;
}

export function generateArtifacts(modelsPayload, pricingPayload, { minRows = 1 } = {}) {
  const { crossVerifiedPrices } = validatePayloads(modelsPayload, pricingPayload, { minRows });
  const coreSrc = fs.readFileSync(path.join(ROOT, 'src/pricing-core.js'), 'utf8').trim();
  const coreSha16 = crypto.createHash('sha256').update(coreSrc).digest('hex').slice(0, 16);

  const canonicalModels = {
    schema: modelsPayload.schema || 'take-api-models/v1',
    updated: modelsPayload.updated || null,
    count: modelsPayload.models.length,
    note: modelsPayload.note || '',
    models: modelsPayload.models,
  };
  const canonicalPricing = {
    schema: pricingPayload.schema || 'take-api-pricing/v1',
    calc_version: pricingPayload.calc_version || core.TK_PRICING_CORE_VERSION,
    updated: pricingPayload.updated || null,
    count: pricingPayload.rows.length,
    total: pricingPayload.total ?? pricingPayload.rows.length,
    note: pricingPayload.note || '',
    rows: pricingPayload.rows,
  };

  const modelsJson = JSON.stringify(canonicalModels, null, 2) + '\n';
  const pricingJson = JSON.stringify(canonicalPricing, null, 2) + '\n';
  const dataHash = crypto.createHash('sha256').update(modelsJson + '\0' + pricingJson).digest('hex').slice(0, 16);

  const byStatus = {};
  const byCurrency = {};
  const byMeter = {};
  for (const r of canonicalPricing.rows) {
    byStatus[r.status || 'unknown'] = (byStatus[r.status || 'unknown'] || 0) + 1;
    byCurrency[r.currency || 'unknown'] = (byCurrency[r.currency || 'unknown'] || 0) + 1;
    byMeter[r.meter || 'unknown'] = (byMeter[r.meter || 'unknown'] || 0) + 1;
  }

  const meta = {
    schema: 'take-pricing-index-meta/v1',
    source_models_api: 'https://take.hk/api/models',
    source_pricing_api: 'https://take.hk/api/pricing',
    updated: canonicalPricing.updated || canonicalModels.updated || null,
    calc_version: canonicalPricing.calc_version,
    pricing_core_sha256_16: coreSha16,
    snapshot_sha256_16: dataHash,
    models_count: canonicalModels.models.length,
    rows_total: canonicalPricing.rows.length,
    rows_verified: byStatus.verified || 0,
    cross_verified_prices: crossVerifiedPrices,
    counts_by_status: byStatus,
    counts_by_currency: byCurrency,
    counts_by_meter: byMeter,
  };

  const metaJson = JSON.stringify(meta, null, 2) + '\n';
  const csv = buildCsv(canonicalModels, canonicalPricing);
  const readme = buildReadme(canonicalModels, canonicalPricing, meta);

  return {
    'data/models.json': modelsJson,
    'data/pricing.json': pricingJson,
    'data/pricing-verified.csv': csv,
    'data/snapshot-meta.json': metaJson,
    'README.md': readme,
    meta,
  };
}

function parseArgs(argv) {
  const opts = { check: false, fromDisk: false, fixture: null, out: ROOT };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--check') opts.check = true;
    else if (a === '--from-disk') opts.fromDisk = true;
    else if (a === '--fixture') opts.fixture = path.resolve(argv[++i]);
    else if (a === '--out') opts.out = path.resolve(argv[++i]);
    else throw new Error(`Unknown flag: ${a}`);
  }
  return opts;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  let modelsPayload, pricingPayload;
  const minRows = opts.fixture ? 1 : 50;

  if (opts.fixture) {
    modelsPayload = JSON.parse(fs.readFileSync(path.join(opts.fixture, 'models.json'), 'utf8'));
    pricingPayload = JSON.parse(fs.readFileSync(path.join(opts.fixture, 'pricing.json'), 'utf8'));
  } else if (opts.fromDisk || opts.check) {
    modelsPayload = JSON.parse(fs.readFileSync(path.join(opts.out, 'data/models.json'), 'utf8'));
    pricingPayload = JSON.parse(fs.readFileSync(path.join(opts.out, 'data/pricing.json'), 'utf8'));
  } else {
    [modelsPayload, pricingPayload] = await Promise.all([
      fetchJsonWithRetry(MODELS_API),
      fetchJsonWithRetry(PRICING_API),
    ]);
  }

  const artifacts = generateArtifacts(modelsPayload, pricingPayload, { minRows });
  const files = ['data/models.json', 'data/pricing.json', 'data/pricing-verified.csv', 'data/snapshot-meta.json', 'README.md'];

  if (opts.check) {
    const drifted = [];
    for (const rel of files) {
      const full = path.join(opts.out, rel);
      const cur = fs.existsSync(full) ? fs.readFileSync(full, 'utf8') : null;
      if (cur !== artifacts[rel]) drifted.push(rel);
    }
    if (drifted.length) {
      console.error('DRIFT detected in:', drifted.join(', '));
      process.exit(1);
    }
    console.log(`OK: all ${files.length} files match snapshot ${artifacts.meta.snapshot_sha256_16} (updated ${artifacts.meta.updated}, ${artifacts.meta.cross_verified_prices} prices cross-verified)`);
    return;
  }

  fs.mkdirSync(path.join(opts.out, 'data'), { recursive: true });
  for (const rel of files) {
    fs.writeFileSync(path.join(opts.out, rel), artifacts[rel], 'utf8');
  }
  console.log(
    `Synced snapshot=${artifacts.meta.snapshot_sha256_16} updated=${artifacts.meta.updated} models=${artifacts.meta.models_count} rows=${artifacts.meta.rows_total} verified=${artifacts.meta.rows_verified} crossVerified=${artifacts.meta.cross_verified_prices}`
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error('[sync] FAILED:', err.message || err);
    process.exit(1);
  });
}
