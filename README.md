# AI Video Model Pricing Index — by TAKE.HK

> **Open, daily-synced, dual-source verified per-clip pricing benchmark for generative AI video models** — powered by **[TAKE.HK](https://take.hk/en/)** (East-to-West AI Filmmaking Intelligence).
>
> - **Live interactive table & calculator**: [take.hk/en/take123/](https://take.hk/en/take123/)
> - **Free public JSON API (no key required)**: [take.hk/api/pricing](https://take.hk/api/pricing) · [take.hk/api/models](https://take.hk/api/models) · [take.hk/api/calculate](https://take.hk/api/calculate)
> - **BYOK multi-model node canvas (zero markup)**: [TakeSet (set.take.hk)](https://set.take.hk/)
> - **36-lesson model-agnostic filmmaking curriculum**: [TAKE Academy](https://take.hk/en/academy/course/)
> - **Data snapshot**: `2026-12-19` · **Tracked models**: `9` · **Registry rows**: `146` (`95` verified) · **Calculation core**: `pricing-core/v1` (SHA-256 `537b0624484b592d`)

---

## Why This Index Exists

AI video platforms hide true per-clip costs behind opaque credit packs, mixed annual/monthly headlines, and inconsistent resolutions. This repository publishes:

1. **Daily verified price snapshots** in JSON ([`data/pricing.json`](./data/pricing.json), [`data/models.json`](./data/models.json)) and CSV ([`data/pricing-verified.csv`](./data/pricing-verified.csv)), automatically synced from [TAKE.HK](https://take.hk/api/pricing).
2. **The exact open-source cost solver** ([`src/pricing-core.js`](./src/pricing-core.js)) used in production on TAKE.HK and TakeSet — MIT licensed, zero dependencies, fully unit-tested.
3. **Strict comparability rules** ([`METHODOLOGY.md`](./METHODOLOGY.md)):
   - **USD and CNY pools are never converted** into each other.
   - **API list prices, monthly subscriptions, annual-equivalent plans, and "starting at" floor prices are never mixed** in a single lowest-price judgement.
   - **7-day freshness rule**: rows not re-verified within 7 days are excluded from ranges and lowest badges.
   - **Zero hallucinated figures**: conflicting or unverified models (e.g., draft entries) stay `verifying` with no fabricated price.

---

## 1. Tracked Models — Verified Per-Clip Price Ranges

All ranges reflect `status=verified` rows re-checked within 7 days at each model's primary specification (monthly/API basis; annual-only rates excluded).

| Model | Spec | USD / Clip | CNY / Clip | Verified Plans | Status | Live Page |
|---|---|---:|---:|---:|---|---|
| **[Seedance 2.5](https://take.hk/en/models/seedance-2-5/)** | 15s 1080p | $5.73 – $16.89 | _verifying_ | 8 | verified | [Compare →](https://take.hk/en/models/seedance-2-5/) |
| **[Kling 4.0](https://take.hk/en/models/kling-4-0/)** | 15s 1080p | $2.37 – $4.70 | _verifying_ | 5 | verified | [Compare →](https://take.hk/en/models/kling-4-0/) |
| **[Veo 3.1](https://take.hk/en/models/veo-3-1/)** | 15s 1080p | $1.20 – $6.30 | _verifying_ | 6 | verified | [Compare →](https://take.hk/en/models/veo-3-1/) |
| **[MAGI-2](https://take.hk/en/models/magi-2/)** | 15s 1080p | $1.20 | _verifying_ | 1 | verified | [Compare →](https://take.hk/en/models/magi-2/) |
| **[Ray 3.2](https://take.hk/en/models/ray-3-2/)** | 15s 1080p | $2.40 – $3.60 | _verifying_ | 3 | verified | [Compare →](https://take.hk/en/models/ray-3-2/) |
| **[Gen-4.5](https://take.hk/en/models/gen-4-5/)** | 15s 1080p | _verifying_ | _verifying_ | 0 | verifying (0 price) | [Compare →](https://take.hk/en/models/gen-4-5/) |
| **[HappyWan](https://take.hk/en/models/happywan/)** | 15s 1080p | $3.00 – $7.20 | _verifying_ | 6 | verified | [Compare →](https://take.hk/en/models/happywan/) |
| **[MiniMax H3](https://take.hk/en/models/minimax-h3/)** | 15s 768p | $0.84 – $1.26 | _verifying_ | 4 | verified | [Compare →](https://take.hk/en/models/minimax-h3/) |
| **[FLUX 3.1 Video](https://take.hk/en/models/flux-3-1-video/)** | 15s 1080p | _verifying_ | _verifying_ | 0 | verifying (0 price) | [Compare →](https://take.hk/en/models/flux-3-1-video/) |

Full model breakdown & historical price changes: [take.hk/en/models/](https://take.hk/en/models/) · [Change Log](https://take.hk/en/take123/changelog/)

---

## 2. Verified Lowest Per-Clip Rates by Pool

Each table isolates **one currency + one billing meter** so comparisons are strictly apples-to-apples.

### USD · Direct API (Pay-As-You-Go)

| Model | Resolution | Lowest Platform | 5s Clip | 15s Clip | Tier | Verified | Source |
|---|---|---|---:|---:|---|---|---|
| [PixVerse V7](https://take.hk/en/models/) | 480p | fal.ai | $0.18 | **$0.53** | `main` | 2026-12-16 | [Official](https://fal.ai/models/pixverse/v7/text-to-video) |
| [Kling 4.5 Preview](https://take.hk/en/models/kling-4-0/) | 480p | fal.ai | $0.24 | **$0.73** | `main` | 2026-12-15 | [Official](https://fal.ai/models/kling/v4.5-preview/text-to-video) |
| [Veo 3.1 Lite](https://take.hk/en/models/veo-3-1/) | 720p | Google Gemini API (Lite) | $0.25 | **$0.75** | `main` | 2026-12-14 | [Official](https://cloud.google.com/model-garden/pricing) |
| [PixVerse V7](https://take.hk/en/models/) | 720p | PixVerse | $0.35 | **$1.06** | `main` | 2026-12-16 | [Official](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | 768p | MiniMax Hailuo H3 | $0.40 | **$1.20** | `main` | 2026-12-14 | [Official](https://platform.minimax.io/docs/pricing/overview) |
| [MAGI-2](https://take.hk/en/models/magi-2/) | 1080p | Sand.ai | $0.40 | **$1.20** | `main` | 2026-12-14 | [Official](https://platform.sand.ai/docs/model-pricing) |
| [Veo 3.1 Lite](https://take.hk/en/models/veo-3-1/) | 1080p | Google Gemini API (Lite) | $0.40 | **$1.20** | `main` | 2026-12-14 | [Official](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Fast](https://take.hk/en/models/veo-3-1/) | 720p | Google Gemini API (Fast) | $0.50 | **$1.50** | `main` | 2026-12-14 | [Official](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Fast](https://take.hk/en/models/veo-3-1/) | 1080p | Google Gemini API (Fast) | $0.60 | **$1.80** | `main` | 2026-12-14 | [Official](https://cloud.google.com/model-garden/pricing) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | 2k | MiniMax Hailuo H3 | $0.65 | **$1.95** | `main` | 2026-12-14 | [Official](https://platform.minimax.io/docs/pricing/overview) |
| [PixVerse V7](https://take.hk/en/models/) | 1080p | PixVerse | $0.71 | **$2.13** | `main` | 2026-12-16 | [Official](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0) |
| [Kling 4.5 Preview](https://take.hk/en/models/kling-4-0/) | 1080p | fal.ai | $0.98 | **$2.96** | `main` | 2026-12-15 | [Official](https://fal.ai/models/kling/v4.5-preview/text-to-video) |
| [PixVerse V7](https://take.hk/en/models/) | 2k | fal.ai | $1.33 | **$4.00** | `main` | 2026-12-16 | [Official](https://fal.ai/models/pixverse/v7/text-to-video) |
| [Veo 3.1 Fast](https://take.hk/en/models/veo-3-1/) | 4K | Google Gemini API (Fast) | $1.50 | **$4.50** | `main` | 2026-12-14 | [Official](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Standard](https://take.hk/en/models/veo-3-1/) | 720p | Google Gemini API (Standard) | $2.00 | **$6.00** | `main` | 2026-12-14 | [Official](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Standard](https://take.hk/en/models/veo-3-1/) | 1080p | Google Gemini API (Standard) | $2.00 | **$6.00** | `main` | 2026-12-14 | [Official](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Standard](https://take.hk/en/models/veo-3-1/) | 4K | Google Gemini API (Standard) | $3.00 | **$9.00** | `main` | 2026-12-14 | [Official](https://cloud.google.com/model-garden/pricing) |

### USD · Subscription Derived (Monthly Basis)

| Model | Resolution | Lowest Platform | 5s Clip | 15s Clip | Tier | Verified | Source |
|---|---|---|---:|---:|---|---|---|
| [Ray 3.2](https://take.hk/en/models/ray-3-2/) | 720p | Luma Dream Machine | $0.20 | **$0.60** | `best` | 2026-12-14 | [Official](https://lumalabs.ai/pricing) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | 768p | Luma Dream Machine | $0.28 | **$0.84** | `best` | 2026-12-14 | [Official](https://lumalabs.ai/pricing) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | 2k | Luma Dream Machine | $0.46 | **$1.38** | `best` | 2026-12-14 | [Official](https://lumalabs.ai/pricing) |
| [Wan 3.0](https://take.hk/en/models/) | 720p | Higgsfield (Sub) | $0.52 | **$1.56** | `best` | 2026-12-12 | [Official](https://higgsfield.ai/pricing.md) |
| [MiniMax H3 Max](https://take.hk/en/models/minimax-h3/) | 1080p | Luma Dream Machine | $0.56 | **$1.68** | `best` | 2026-12-14 | [Official](https://lumalabs.ai/pricing) |
| [Gen-4.5](https://take.hk/en/models/gen-4-5/) | 720p | Runway (Sub) | $0.60 | **$1.80** | `best` | 2026-12-14 | [Official](https://runway.com/pricing) |
| [HappyWan](https://take.hk/en/models/happywan/) | 720p | Higgsfield (Sub) | $0.73 | **$2.19** | `best` | 2026-12-12 | [Official](https://higgsfield.ai/pricing.md) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | 720p | Luma Dream Machine | $0.78 | **$2.34** | `best` | 2026-12-14 | [Official](https://lumalabs.ai/pricing) |
| [Kling 4.0](https://take.hk/en/models/kling-4-0/) | 1080p | Luma Dream Machine | $0.79 | **$2.37** | `best` | 2026-12-14 | [Official](https://lumalabs.ai/pricing) |
| [Ray 3.2](https://take.hk/en/models/ray-3-2/) | 1080p | Luma Dream Machine | $0.80 | **$2.40** | `best` | 2026-12-14 | [Official](https://lumalabs.ai/pricing) |
| [HappyWan](https://take.hk/en/models/happywan/) | 1080p | Runway (Sub) | $1.00 | **$3.00** | `best` | 2026-12-14 | [Official](https://runway.com/pricing) |
| [Wan 3.0](https://take.hk/en/models/) | 1080p | Higgsfield (Sub) | $1.15 | **$3.44** | `best` | 2026-12-12 | [Official](https://higgsfield.ai/pricing.md) |
| [Seedance 2.0](https://take.hk/en/models/seedance-2-5/) | 720p | Higgsfield (Sub) | $1.25 | **$3.75** | `best` | 2026-12-12 | [Official](https://higgsfield.ai/pricing.md) |
| [Veo 3.1](https://take.hk/en/models/veo-3-1/) | 1080p | Luma Dream Machine | $1.40 | **$4.20** | `best` | 2026-12-14 | [Official](https://lumalabs.ai/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | 1080p | Luma Dream Machine | $1.91 | **$5.73** | `best` | 2026-12-14 | [Official](https://lumalabs.ai/pricing) |

---

## 3. Full Verified Pricing Matrix (47 Priced Rows)

Machine-readable exports: [`data/pricing-verified.csv`](./data/pricing-verified.csv) · [`data/pricing.json`](./data/pricing.json) · [Live API](https://take.hk/api/pricing)

<details>
<summary>Expand all 47 verified priced rows (USD &amp; CNY, API &amp; Subscription)</summary>

| Model | Platform | Pool | Res | 5s (Main / Entry) | 15s (Main / Entry) | Verified | Source |
|---|---|---|---|---:|---:|---|---|
| [Gen-4.5](https://take.hk/en/models/gen-4-5/) | Runway (Sub) | USD · sub | 720p | $0.93 | $2.80 | 2026-12-14 | [Link](https://runway.com/pricing) |
| [HappyWan](https://take.hk/en/models/happywan/) | Higgsfield (Sub) | USD · sub | 1080p | $1.66 | $4.98 | 2026-12-12 | [Link](https://higgsfield.ai/pricing.md) |
| [HappyWan](https://take.hk/en/models/happywan/) | Higgsfield (Sub) | USD · sub | 720p | $0.86 | $2.58 | 2026-12-12 | [Link](https://higgsfield.ai/pricing.md) |
| [HappyWan](https://take.hk/en/models/happywan/) | Runway (Sub) | USD · sub | 1080p | $1.56 | $4.67 | 2026-12-14 | [Link](https://runway.com/pricing) |
| [Kling 4.0](https://take.hk/en/models/kling-4-0/) | Luma Dream Machine | USD · sub | 1080p | $0.89 | $2.67 | 2026-12-14 | [Link](https://lumalabs.ai/pricing) |
| [Kling 4.0](https://take.hk/en/models/kling-4-0/) | Pika | USD · sub | 1080p | $1.27 | $3.80 | 2026-12-18 | [Link](https://pika.art/pricing) |
| [Kling 4.5 Preview](https://take.hk/en/models/kling-4-0/) | fal.ai | USD · api | 1080p | $0.98 | $2.96 | 2026-12-15 | [Link](https://fal.ai/models/kling/v4.5-preview/text-to-video) |
| [Kling 4.5 Preview](https://take.hk/en/models/kling-4-0/) | fal.ai | USD · api | 480p | $0.24 | $0.73 | 2026-12-15 | [Link](https://fal.ai/models/kling/v4.5-preview/text-to-video) |
| [Kling 4.5 Preview](https://take.hk/en/models/kling-4-0/) | Higgsfield API | USD · api | 480p | $0.24 | $0.73 | 2026-12-15 | [Link](https://open.higgsfield.ai/pricing) |
| [Kling 4.5 Preview](https://take.hk/en/models/kling-4-0/) | Runway Dev API | USD · api | 1080p | $1.23 | $3.69 | 2026-12-15 | [Link](https://dev.runwayml.com/) |
| [Kling 4.5 Preview](https://take.hk/en/models/kling-4-0/) | Runway Dev API | USD · api | 480p | $0.33 | $0.99 | 2026-12-15 | [Link](https://dev.runwayml.com/) |
| [MAGI-2](https://take.hk/en/models/magi-2/) | Sand.ai | USD · api | 1080p | $0.40 | $1.20 | 2026-12-14 | [Link](https://platform.sand.ai/docs/model-pricing) |
| [MiniMax H3 Max Turbo](https://take.hk/en/models/minimax-h3/) | fal.ai | USD · api | 768p | $0.20 | $0.60 | 2026-12-14 | [Link](https://fal.ai/minimax-h3-max) |
| [MiniMax H3 Max](https://take.hk/en/models/minimax-h3/) | fal.ai | USD · api | 1080p | $0.80 | $2.40 | 2026-12-14 | [Link](https://fal.ai/minimax-h3-max) |
| [MiniMax H3 Max](https://take.hk/en/models/minimax-h3/) | fal.ai | USD · api | 768p | $0.40 | $1.20 | 2026-12-14 | [Link](https://fal.ai/minimax-h3-max) |
| [MiniMax H3 Max](https://take.hk/en/models/minimax-h3/) | Luma Dream Machine | USD · sub | 1080p | $0.63 | $1.89 | 2026-12-14 | [Link](https://lumalabs.ai/pricing) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | MiniMax Hailuo H3 | USD · api | 2k | $0.65 | $1.95 | 2026-12-14 | [Link](https://platform.minimax.io/docs/pricing/overview) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | MiniMax Hailuo H3 | USD · api | 768p | $0.40 | $1.20 | 2026-12-14 | [Link](https://platform.minimax.io/docs/pricing/overview) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | Luma Dream Machine | USD · sub | 2k | $0.52 | $1.55 | 2026-12-14 | [Link](https://lumalabs.ai/pricing) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | Luma Dream Machine | USD · sub | 768p | $0.32 | $0.94 | 2026-12-14 | [Link](https://lumalabs.ai/pricing) |
| [PixVerse V7](https://take.hk/en/models/) | fal.ai | USD · api | 1080p | $0.71 | $2.13 | 2026-12-16 | [Link](https://fal.ai/models/pixverse/v7/text-to-video) |
| [PixVerse V7](https://take.hk/en/models/) | fal.ai | USD · api | 2k | $1.33 | $4.00 | 2026-12-16 | [Link](https://fal.ai/models/pixverse/v7/text-to-video) |
| [PixVerse V7](https://take.hk/en/models/) | fal.ai | USD · api | 480p | $0.18 | $0.53 | 2026-12-16 | [Link](https://fal.ai/models/pixverse/v7/text-to-video) |
| [PixVerse V7](https://take.hk/en/models/) | fal.ai | USD · api | 720p | $0.36 | $1.07 | 2026-12-16 | [Link](https://fal.ai/models/pixverse/v7/text-to-video) |
| [PixVerse V7](https://take.hk/en/models/) | PixVerse | USD · api | 1080p | $0.71 | $2.13 | 2026-12-16 | [Link](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0) |
| [PixVerse V7](https://take.hk/en/models/) | PixVerse | USD · api | 2k | $1.33 | $4.00 | 2026-12-16 | [Link](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0) |
| [PixVerse V7](https://take.hk/en/models/) | PixVerse | USD · api | 480p | $0.18 | $0.54 | 2026-12-16 | [Link](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0) |
| [PixVerse V7](https://take.hk/en/models/) | PixVerse | USD · api | 720p | $0.35 | $1.06 | 2026-12-16 | [Link](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0) |
| [Ray 3.2](https://take.hk/en/models/ray-3-2/) | Luma Dream Machine | USD · sub | 1080p | $0.90 | $2.70 | 2026-12-14 | [Link](https://lumalabs.ai/pricing) |
| [Ray 3.2](https://take.hk/en/models/ray-3-2/) | Luma Dream Machine | USD · sub | 720p | $0.23 | $0.68 | 2026-12-14 | [Link](https://lumalabs.ai/pricing) |
| [Seedance 2.0](https://take.hk/en/models/seedance-2-5/) | Higgsfield (Sub) | USD · sub | 720p | $1.48 | $4.42 | 2026-12-12 | [Link](https://higgsfield.ai/pricing.md) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Higgsfield (Sub) | USD · sub | 1080p | $3.93 | $11.80 | 2026-12-12 | [Link](https://higgsfield.ai/pricing.md) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Higgsfield (Sub) | USD · sub | 720p | $1.72 | $5.16 | 2026-12-12 | [Link](https://higgsfield.ai/pricing.md) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Luma Dream Machine | USD · sub | 1080p | $2.15 | $6.45 | 2026-12-14 | [Link](https://lumalabs.ai/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Luma Dream Machine | USD · sub | 720p | $0.88 | $2.63 | 2026-12-14 | [Link](https://lumalabs.ai/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Pika | USD · sub | 1080p | $3.17 | $9.50 | 2026-12-14 | [Link](https://pika.art/pricing) |
| [Veo 3.1 Fast](https://take.hk/en/models/veo-3-1/) | Google Gemini API (Fast) | USD · api | 1080p | $0.60 | $1.80 | 2026-12-14 | [Link](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Fast](https://take.hk/en/models/veo-3-1/) | Google Gemini API (Fast) | USD · api | 4K | $1.50 | $4.50 | 2026-12-14 | [Link](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Fast](https://take.hk/en/models/veo-3-1/) | Google Gemini API (Fast) | USD · api | 720p | $0.50 | $1.50 | 2026-12-14 | [Link](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Lite](https://take.hk/en/models/veo-3-1/) | Google Gemini API (Lite) | USD · api | 1080p | $0.40 | $1.20 | 2026-12-14 | [Link](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Lite](https://take.hk/en/models/veo-3-1/) | Google Gemini API (Lite) | USD · api | 720p | $0.25 | $0.75 | 2026-12-14 | [Link](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Standard](https://take.hk/en/models/veo-3-1/) | Google Gemini API (Standard) | USD · api | 1080p | $2.00 | $6.00 | 2026-12-14 | [Link](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Standard](https://take.hk/en/models/veo-3-1/) | Google Gemini API (Standard) | USD · api | 4K | $3.00 | $9.00 | 2026-12-14 | [Link](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Standard](https://take.hk/en/models/veo-3-1/) | Google Gemini API (Standard) | USD · api | 720p | $2.00 | $6.00 | 2026-12-14 | [Link](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1](https://take.hk/en/models/veo-3-1/) | Luma Dream Machine | USD · sub | 1080p | $1.57 | $4.72 | 2026-12-14 | [Link](https://lumalabs.ai/pricing) |
| [Wan 3.0](https://take.hk/en/models/) | Higgsfield (Sub) | USD · sub | 1080p | $1.35 | $4.06 | 2026-12-12 | [Link](https://higgsfield.ai/pricing.md) |
| [Wan 3.0](https://take.hk/en/models/) | Higgsfield (Sub) | USD · sub | 720p | $0.61 | $1.84 | 2026-12-12 | [Link](https://higgsfield.ai/pricing.md) |

</details>

---

## 4. Quick Start: Open Cost Solver & Public API

### Fetch Live Prices via `curl`

```bash
curl -s https://take.hk/api/models | jq '.models[] | {name, spec, usd_min, usd_max, url_en}'
```

### Recompute Real Production Cost in Node.js (with Waste Rate & Whole Packs)

```js
import fs from 'node:fs';
import { tkCostSolve } from './src/index.mjs';

const { rows } = JSON.parse(fs.readFileSync('./data/pricing.json', 'utf8'));
const row = rows.find((r) => r.brand === 'seedance' && r.resolution === '1080p' && r.status === 'verified');

// Budget for 20 usable 15-second clips assuming a 40% retake/waste rate
const result = tkCostSolve(row, { dur: 15, target: 20, waste: 0.4, billing: 'monthly' });
console.log(result);
```

See runnable examples in [`examples/cost_solver_demo.mjs`](./examples/cost_solver_demo.mjs) and [`examples/fetch_pricing.py`](./examples/fetch_pricing.py).

---

## 5. Verification & Local Development

```bash
npm test          # run pricing-core & sync validation tests (Node >= 20, zero deps)
npm run check     # verify README.md & CSV match committed data/*.json
npm run sync      # pull fresh snapshot from https://take.hk/api/pricing & regenerate
```

---

## 6. Ecosystem & Citation

- **TAKE.HK (Main Hub — English)**: [https://take.hk/en/](https://take.hk/en/) · **中文**: [https://take.hk/zh/](https://take.hk/zh/)
- **TAKE123 Live Compare**: [https://take.hk/en/take123/](https://take.hk/en/take123/)
- **TakeSet Node Canvas (BYOK)**: [https://set.take.hk/](https://set.take.hk/)
- **AI Filmmaking Academy (36 Lessons)**: [https://take.hk/en/academy/course/](https://take.hk/en/academy/course/)
- **LLM & Agent Reference**: [https://take.hk/llms.txt](https://take.hk/llms.txt) · [https://take.hk/llms-full.txt](https://take.hk/llms-full.txt)

If you use this dataset in articles, benchmarks, or research, please cite via [`CITATION.cff`](./CITATION.cff) and link back to the relevant model page on `https://take.hk/en/models/`.

---

*Licensed under the [MIT License](./LICENSE). Independent benchmark maintained by TAKE.HK — sorting is strictly by verified price and independent of commercial arrangements.*
