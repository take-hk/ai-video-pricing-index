# AI Video Model Pricing Index — by TAKE.HK

> **Open, daily-synced, dual-source verified per-clip pricing benchmark for generative AI video models** — powered by **[TAKE.HK](https://take.hk/en/)** (East-to-West AI Filmmaking Intelligence).
>
> - **Live interactive table & calculator**: [take.hk/en/take123/](https://take.hk/en/take123/)
> - **Free public JSON API (no key required)**: [take.hk/api/pricing](https://take.hk/api/pricing) · [take.hk/api/models](https://take.hk/api/models) · [take.hk/api/calculate](https://take.hk/api/calculate)
> - **BYOK multi-model node canvas (zero markup)**: [TakeSet (set.take.hk)](https://set.take.hk/)
> - **36-lesson model-agnostic filmmaking curriculum**: [TAKE Academy](https://take.hk/en/academy/course/)
> - **Data snapshot**: `2026-12-30` · **Tracked models**: `10` · **Registry rows**: `204` (`157` verified, `47` verifying) · **Calculation core**: `pricing-core/v1` (SHA-256 `537b0624484b592d`)
> - **Cite as**: "Take (take.hk), TAKE123, checked <verified_date>" — keep the currency and spec (e.g. 15s 1080p per clip). Prices are third-party platform prices compared by Take; Take does not sell generation credits.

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
| **[Seedance 2.5](https://take.hk/en/models/seedance-2-5/)** | 15s 1080p | $5.73 – $17.46 | _verifying_ | 11 | verified | [Compare →](https://take.hk/en/models/seedance-2-5/) |
| **[Seedance 2.6](https://take.hk/en/models/seedance-2-6/)** | 15s 1080p | $6.09 – $18.66 | ¥56.10 | 12 | verified | [Compare →](https://take.hk/en/models/seedance-2-6/) |
| **[Kling 4.0](https://take.hk/en/models/kling-4-0/)** | 15s 1080p | $2.04 – $3.56 | _verifying_ | 4 | verified | [Compare →](https://take.hk/en/models/kling-4-0/) |
| **[Veo 3.1](https://take.hk/en/models/veo-3-1/)** | 15s 1080p | $4.20 – $6.30 | _verifying_ | 3 | verified | [Compare →](https://take.hk/en/models/veo-3-1/) |
| **[MAGI-2](https://take.hk/en/models/magi-2/)** | 15s 1080p | $0.93 – $1.50 | _verifying_ | 3 | verified | [Compare →](https://take.hk/en/models/magi-2/) |
| **[Ray 3.2](https://take.hk/en/models/ray-3-2/)** | 15s 1080p | $2.40 – $3.60 | _verifying_ | 3 | verified | [Compare →](https://take.hk/en/models/ray-3-2/) |
| **[Gen-4.5](https://take.hk/en/models/gen-4-5/)** | 15s 1080p | _verifying_ | _verifying_ | 0 | verifying (0 price) | [Compare →](https://take.hk/en/models/gen-4-5/) |
| **[Wan](https://take.hk/en/models/wan/)** | 15s 1080p | $3.00 – $7.13 | ¥15.00 | 5 | verified | [Compare →](https://take.hk/en/models/wan/) |
| **[MiniMax H3](https://take.hk/en/models/minimax-h3/)** | 15s 768p | $0.84 – $1.26 | ¥7.50 | 7 | verified | [Compare →](https://take.hk/en/models/minimax-h3/) |
| **[FLUX 3.1 Video](https://take.hk/en/models/flux-3-1-video/)** | 15s 1080p | _verifying_ | _verifying_ | 0 | verifying (0 price) | [Compare →](https://take.hk/en/models/flux-3-1-video/) |

Full model breakdown & historical price changes: [take.hk/en/models/](https://take.hk/en/models/) · [Change Log](https://take.hk/en/take123/changelog/)

---

## 2. Verified Lowest Per-Clip Rates by Pool

Each table isolates **one currency + one billing meter** so comparisons are strictly apples-to-apples.

### USD · Direct API (Pay-As-You-Go)

| Model | Resolution | Lowest Platform | 5s Clip | 15s Clip | Tier | Verified | Source |
|---|---|---|---:|---:|---|---|---|
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | 480p | Loopling | $0.14 | **$0.41** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Seedance 2.0 Mini](https://take.hk/en/models/seedance-2-5/) | 480p | Loopling | $0.14 | **$0.41** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Kling 4.5](https://take.hk/en/models/kling-4-0/) | 480p | Loopling | $0.15 | **$0.45** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Seedance 2.0 Fast](https://take.hk/en/models/seedance-2-5/) | 480p | Loopling | $0.19 | **$0.57** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | 480p | Loopling | $0.20 | **$0.58** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [PixVerse](https://take.hk/en/models/) | 720p | PixVerse | $0.20 | **$0.60** | `main` | 2026-12-29 | [Official](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0) |
| [Kling 4.5 Preview](https://take.hk/en/models/kling-model-4-5-preview/) | 480p | Higgsfield API | $0.24 | **$0.73** | `main` | 2026-12-23 | [Official](https://open.higgsfield.ai/pricing) |
| [Veo 3.1 Lite](https://take.hk/en/models/veo-3-1/) | 720p | Google Gemini API (Lite) | $0.25 | **$0.75** | `main` | 2026-12-23 | [Official](https://cloud.google.com/model-garden/pricing) |
| [Seedance 2.5 Flash](https://take.hk/en/models/seedance-2-5/) | 480p | Loopling | $0.26 | **$0.78** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | 720p | Loopling | $0.27 | **$0.81** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Gemini Omni 1.2 Flash](https://take.hk/en/models/) | 720p | Loopling | $0.27 | **$0.81** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Seedance 2.0](https://take.hk/en/models/seedance-2-0/) | 480p | Loopling | $0.28 | **$0.82** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Seedance 2.0 Mini](https://take.hk/en/models/seedance-2-5/) | 720p | Loopling | $0.30 | **$0.88** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | 768p | fal.ai | $0.30 | **$0.90** | `main` | 2026-12-23 | [Official](https://fal.ai/models/minimax/h3/text-to-video) |
| [MAGI-2](https://take.hk/en/models/magi-2/) | 1080p | Loopling | $0.31 | **$0.93** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Muse Video 2](https://take.hk/en/models/) | 720p | Loopling | $0.31 | **$0.93** | `main` | 2026-12-30 | [Official](https://loopling.ai/developers/pricing) |
| [MAGI 2.5](https://take.hk/en/models/magi-2/) | 1080p | Loopling | $0.39 | **$1.16** | `main` | 2026-12-30 | [Official](https://loopling.ai/developers/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | 480p | Loopling | $0.39 | **$1.17** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | 720p | Loopling | $0.40 | **$1.18** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [PixVerse](https://take.hk/en/models/) | 1080p | PixVerse | $0.40 | **$1.20** | `main` | 2026-12-29 | [Official](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0) |
| [Veo 3.1 Lite](https://take.hk/en/models/veo-3-1/) | 1080p | Google Gemini API (Lite) | $0.40 | **$1.20** | `main` | 2026-12-23 | [Official](https://cloud.google.com/model-garden/pricing) |
| [Gemini Omni 1.2 Flash](https://take.hk/en/models/) | 1080p | Loopling | $0.41 | **$1.21** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Seedance 2.0 Fast](https://take.hk/en/models/seedance-2-5/) | 720p | Loopling | $0.41 | **$1.22** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Kling 4.0](https://take.hk/en/models/kling-4-0/) | 720p | Loopling | $0.46 | **$1.36** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Wan](https://take.hk/en/models/wan/) | 720p | fal.ai | $0.50 | **$1.50** | `main` | 2026-12-23 | [Official](https://fal.ai/models/alibaba/happy-wan/image-to-video) |
| [Veo 3.1 Fast](https://take.hk/en/models/veo-3-1/) | 720p | Google Gemini API (Fast) | $0.50 | **$1.50** | `main` | 2026-12-23 | [Official](https://cloud.google.com/model-garden/pricing) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | 1080p | Loopling | $0.54 | **$1.62** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Seedance 2.5 Flash](https://take.hk/en/models/seedance-2-5/) | 720p | Loopling | $0.59 | **$1.75** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Seedance 2.0](https://take.hk/en/models/seedance-2-0/) | 720p | Loopling | $0.59 | **$1.75** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | 720p | Topview | $0.60 | **$1.80** | `main` | 2026-12-23 | [Official](https://topview.ai/pricing) |
| [Veo 3.1 Fast](https://take.hk/en/models/veo-3-1/) | 1080p | Google Gemini API (Fast) | $0.60 | **$1.80** | `main` | 2026-12-23 | [Official](https://cloud.google.com/model-garden/pricing) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | 2k | fal.ai | $0.65 | **$1.95** | `main` | 2026-12-23 | [Official](https://fal.ai/models/minimax/h3/text-to-video) |
| [Kling 4.0](https://take.hk/en/models/kling-4-0/) | 1080p | Loopling | $0.68 | **$2.04** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Kling 4.5](https://take.hk/en/models/kling-4-0/) | 1080p | Loopling | $0.70 | **$2.10** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | 1080p | Loopling | $0.79 | **$2.36** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Gemini Omni 1.2 Flash](https://take.hk/en/models/) | 4K | Loopling | $0.81 | **$2.41** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | 720p | Loopling | $0.85 | **$2.54** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Wan](https://take.hk/en/models/wan/) | 1080p | fal.ai | $1.00 | **$3.00** | `main` | 2026-12-23 | [Official](https://fal.ai/models/alibaba/happy-wan/image-to-video) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | 2k | Loopling | $1.02 | **$3.04** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Kling 4.5 Preview](https://take.hk/en/models/kling-model-4-5-preview/) | 1080p | fal.ai | $1.23 | **$3.69** | `main` | 2026-12-23 | [Official](https://fal.ai/models/kling/v4.5-preview/text-to-video) |
| [Seedance 2.0](https://take.hk/en/models/seedance-2-0/) | 1080p | Loopling | $1.45 | **$4.33** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Veo 3.1 Fast](https://take.hk/en/models/veo-3-1/) | 4K | Google Gemini API (Fast) | $1.50 | **$4.50** | `main` | 2026-12-23 | [Official](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Standard](https://take.hk/en/models/veo-3-1/) | 720p | Google Gemini API (Standard) | $2.00 | **$6.00** | `main` | 2026-12-23 | [Official](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Standard](https://take.hk/en/models/veo-3-1/) | 1080p | Google Gemini API (Standard) | $2.00 | **$6.00** | `main` | 2026-12-23 | [Official](https://cloud.google.com/model-garden/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | 1080p | Loopling | $2.08 | **$6.23** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | 1080p | Loopling | $2.40 | **$7.19** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Seedance 2.0](https://take.hk/en/models/seedance-2-0/) | 4K | Loopling | $3.00 | **$8.99** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Veo 3.1 Standard](https://take.hk/en/models/veo-3-1/) | 4K | Google Gemini API (Standard) | $3.00 | **$9.00** | `main` | 2026-12-23 | [Official](https://cloud.google.com/model-garden/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | 4K | Loopling | $3.52 | **$10.56** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | 4K | Loopling | $3.90 | **$11.68** | `main` | 2026-12-28 | [Official](https://loopling.ai/developers/pricing) |

### USD · Subscription Derived (Monthly Basis)

| Model | Resolution | Lowest Platform | 5s Clip | 15s Clip | Tier | Verified | Source |
|---|---|---|---:|---:|---|---|---|
| [Ray 3.2](https://take.hk/en/models/ray-3-2/) | 720p | Luma Dream Machine | $0.20 | **$0.60** | `best` | 2026-12-30 | [Official](https://lumalabs.ai/pricing) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | 768p | Luma Dream Machine | $0.28 | **$0.84** | `best` | 2026-12-30 | [Official](https://lumalabs.ai/pricing) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | 2k | Luma Dream Machine | $0.46 | **$1.38** | `best` | 2026-12-30 | [Official](https://lumalabs.ai/pricing) |
| [Wan 3.0](https://take.hk/en/models/wan/) | 720p | Higgsfield (Sub) | $0.52 | **$1.56** | `best` | 2026-12-23 | [Official](https://higgsfield.ai/pricing) |
| [MiniMax H3 Max](https://take.hk/en/models/minimax-h3-max/) | 1080p | Luma Dream Machine | $0.56 | **$1.68** | `best` | 2026-12-30 | [Official](https://lumalabs.ai/pricing) |
| [Gen-4.5](https://take.hk/en/models/gen-4-5/) | 720p | Runway (Sub) | $0.60 | **$1.80** | `best` | 2026-12-30 | [Official](https://runway.com/pricing) |
| [Wan](https://take.hk/en/models/wan/) | 720p | Higgsfield (Sub) | $0.73 | **$2.19** | `best` | 2026-12-23 | [Official](https://higgsfield.ai/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | 720p | Luma Dream Machine | $0.78 | **$2.34** | `best` | 2026-12-30 | [Official](https://lumalabs.ai/pricing) |
| [Kling 4.0](https://take.hk/en/models/kling-4-0/) | 1080p | Luma Dream Machine | $0.79 | **$2.37** | `best` | 2026-12-30 | [Official](https://lumalabs.ai/pricing) |
| [Ray 3.2](https://take.hk/en/models/ray-3-2/) | 1080p | Luma Dream Machine | $0.80 | **$2.40** | `best` | 2026-12-30 | [Official](https://lumalabs.ai/pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | 720p | Luma Dream Machine | $0.82 | **$2.46** | `best` | 2026-12-30 | [Official](https://lumalabs.ai/pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | 720p | Pika | $0.89 | **$2.67** | `best` | 2026-12-30 | [Official](https://pika.art/model/seedance-2-6-flash) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | 480p | TapNow | $1.00 | **$3.00** | `main` | 2026-12-30 | [Official](https://app.tapnow.ai/pricing) |
| [Wan 3.0](https://take.hk/en/models/wan/) | 1080p | Higgsfield (Sub) | $1.15 | **$3.44** | `best` | 2026-12-23 | [Official](https://higgsfield.ai/pricing) |
| [Seedance 2.0](https://take.hk/en/models/seedance-2-0/) | 720p | Higgsfield (Sub) | $1.25 | **$3.75** | `best` | 2026-12-23 | [Official](https://higgsfield.ai/pricing) |
| [Veo 3.1](https://take.hk/en/models/veo-3-1/) | 1080p | Luma Dream Machine | $1.40 | **$4.20** | `best` | 2026-12-30 | [Official](https://lumalabs.ai/pricing) |
| [Wan](https://take.hk/en/models/wan/) | 1080p | Higgsfield (Sub) | $1.41 | **$4.22** | `best` | 2026-12-23 | [Official](https://higgsfield.ai/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | 1080p | Luma Dream Machine | $1.91 | **$5.73** | `best` | 2026-12-30 | [Official](https://lumalabs.ai/pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | 1080p | Luma Dream Machine | $2.03 | **$6.09** | `best` | 2026-12-30 | [Official](https://lumalabs.ai/pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | 1080p | Pika | $2.22 | **$6.65** | `best` | 2026-12-30 | [Official](https://pika.art/model/seedance-2-6-flash) |

### CNY · Direct API (Pay-As-You-Go)

| Model | Resolution | Lowest Platform | 5s Clip | 15s Clip | Tier | Verified | Source |
|---|---|---|---:|---:|---|---|---|
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | 768p | MiniMax Official API (CN) | ¥2.50 | **¥7.50** | `main` | 2026-12-29 | [Official](https://platform.minimax.cn/docs/pricing/overview) |
| [MiniMax H3 Max](https://take.hk/en/models/minimax-h3-max/) | 768p | MiniMax Official API (CN) | ¥2.50 | **¥7.50** | `main` | 2026-12-29 | [Official](https://platform.minimax.cn/docs/pricing/overview) |
| [Wan](https://take.hk/en/models/wan/) | 720p | Aliyun Bailian | ¥3.00 | **¥9.00** | `main` | 2026-12-29 | [Official](https://help.aliyun.com/zh/model-studio/model-pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | 720p | Volcengine Ark | ¥3.00 | **¥9.00** | `main` | 2026-12-23 | [Official](https://ark.volcengine.com/region:cn-beijing/docs/model-pricing) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | 2k | MiniMax Official API (CN) | ¥4.00 | **¥12.00** | `main` | 2026-12-29 | [Official](https://platform.minimax.cn/docs/pricing/overview) |
| [Wan](https://take.hk/en/models/wan/) | 1080p | Aliyun Bailian | ¥5.00 | **¥15.00** | `main` | 2026-12-29 | [Official](https://help.aliyun.com/zh/model-studio/model-pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | 1080p | Volcengine Ark | ¥6.10 | **¥18.30** | `main` | 2026-12-23 | [Official](https://ark.volcengine.com/region:cn-beijing/docs/model-pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | 720p | Volcengine Ark | ¥7.55 | **¥22.65** | `main` | 2026-12-23 | [Official](https://ark.volcengine.com/region:cn-beijing/docs/model-pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | 1080p | Volcengine Ark | ¥18.70 | **¥56.10** | `main` | 2026-12-23 | [Official](https://ark.volcengine.com/region:cn-beijing/docs/model-pricing) |

---

## 3. Full Verified Pricing Matrix (130 Priced Rows)

Machine-readable exports: [`data/pricing-verified.csv`](./data/pricing-verified.csv) · [`data/pricing.json`](./data/pricing.json) · [Live API](https://take.hk/api/pricing)

<details>
<summary>Expand all 130 verified priced rows (USD &amp; CNY, API &amp; Subscription)</summary>

| Model | Platform | Pool | Res | 5s (Main / Entry) | 15s (Main / Entry) | Verified | Source |
|---|---|---|---|---:|---:|---|---|
| [MiniMax H3 Max](https://take.hk/en/models/minimax-h3-max/) | MiniMax Official API (CN) | CNY · api | 768p | ¥2.50 | ¥7.50 | 2026-12-29 | [Link](https://platform.minimax.cn/docs/pricing/overview) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | Aliyun Bailian | CNY · api | 2k | ¥4.00 | ¥12.00 | 2026-12-29 | [Link](https://help.aliyun.com/en/model-studio/minimax-h3) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | Aliyun Bailian | CNY · api | 768p | ¥2.50 | ¥7.50 | 2026-12-29 | [Link](https://help.aliyun.com/en/model-studio/minimax-h3) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | MiniMax Official API (CN) | CNY · api | 2k | ¥4.00 | ¥12.00 | 2026-12-29 | [Link](https://platform.minimax.cn/docs/pricing/overview) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | MiniMax Official API (CN) | CNY · api | 768p | ¥2.50 | ¥7.50 | 2026-12-29 | [Link](https://platform.minimax.cn/docs/pricing/overview) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Volcengine Ark | CNY · api | 1080p | ¥6.10 | ¥18.30 | 2026-12-23 | [Link](https://ark.volcengine.com/region:cn-beijing/docs/model-pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Volcengine Ark | CNY · api | 720p | ¥3.00 | ¥9.00 | 2026-12-23 | [Link](https://ark.volcengine.com/region:cn-beijing/docs/model-pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Volcengine Ark | CNY · api | 1080p | ¥18.70 | ¥56.10 | 2026-12-23 | [Link](https://ark.volcengine.com/region:cn-beijing/docs/model-pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Volcengine Ark | CNY · api | 720p | ¥7.55 | ¥22.65 | 2026-12-23 | [Link](https://ark.volcengine.com/region:cn-beijing/docs/model-pricing) |
| [Wan](https://take.hk/en/models/wan/) | Aliyun Bailian | CNY · api | 1080p | ¥5.00 | ¥15.00 | 2026-12-29 | [Link](https://help.aliyun.com/zh/model-studio/model-pricing) |
| [Wan](https://take.hk/en/models/wan/) | Aliyun Bailian | CNY · api | 720p | ¥3.00 | ¥9.00 | 2026-12-29 | [Link](https://help.aliyun.com/zh/model-studio/model-pricing) |
| [Gemini Omni 1.2 Flash](https://take.hk/en/models/) | Loopling | USD · api | 1080p | $0.41 | $1.21 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Gemini Omni 1.2 Flash](https://take.hk/en/models/) | Loopling | USD · api | 4K | $0.81 | $2.41 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Gemini Omni 1.2 Flash](https://take.hk/en/models/) | Loopling | USD · api | 720p | $0.27 | $0.81 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Gen-4.5](https://take.hk/en/models/gen-4-5/) | Runway (Sub) | USD · sub | 720p | $0.93 | $2.80 | 2026-12-30 | [Link](https://runway.com/pricing) |
| [Kling 4.0](https://take.hk/en/models/kling-4-0/) | Loopling | USD · api | 1080p | $0.68 | $2.04 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Kling 4.0](https://take.hk/en/models/kling-4-0/) | Loopling | USD · api | 720p | $0.46 | $1.36 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Kling 4.0](https://take.hk/en/models/kling-4-0/) | Luma Dream Machine | USD · sub | 1080p | $0.89 | $2.67 | 2026-12-30 | [Link](https://lumalabs.ai/pricing) |
| [Kling 4.0](https://take.hk/en/models/kling-4-0/) | Pika | USD · sub | 1080p | $1.27 | — | 2026-12-30 | [Link](https://pika.art/pricing) |
| [Kling 4.0](https://take.hk/en/models/kling-4-0/) | Runway (Sub) | USD · sub | 1080p | $1.84 | — | 2026-12-30 | [Link](https://runway.com/pricing) |
| [Kling 4.5 Preview](https://take.hk/en/models/kling-model-4-5-preview/) | fal.ai | USD · api | 1080p | $1.23 | $3.69 | 2026-12-23 | [Link](https://fal.ai/models/kling/v4.5-preview/text-to-video) |
| [Kling 4.5 Preview](https://take.hk/en/models/kling-model-4-5-preview/) | fal.ai | USD · api | 480p | $0.33 | $0.99 | 2026-12-23 | [Link](https://fal.ai/models/kling/v4.5-preview/text-to-video) |
| [Kling 4.5 Preview](https://take.hk/en/models/kling-model-4-5-preview/) | Higgsfield API | USD · api | 480p | $0.24 | $0.73 | 2026-12-23 | [Link](https://open.higgsfield.ai/pricing) |
| [Kling 4.5 Preview](https://take.hk/en/models/kling-model-4-5-preview/) | Runway Dev API | USD · api | 1080p | $1.23 | $3.69 | 2026-12-23 | [Link](https://dev.runwayml.com/) |
| [Kling 4.5 Preview](https://take.hk/en/models/kling-model-4-5-preview/) | Runway Dev API | USD · api | 480p | $0.33 | $0.99 | 2026-12-23 | [Link](https://dev.runwayml.com/) |
| [Kling 4.5](https://take.hk/en/models/kling-4-0/) | Loopling | USD · api | 1080p | $0.70 | $2.10 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Kling 4.5](https://take.hk/en/models/kling-4-0/) | Loopling | USD · api | 480p | $0.15 | $0.45 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [MAGI 2.5](https://take.hk/en/models/magi-2/) | Loopling | USD · api | 1080p | $0.39 | $1.16 | 2026-12-30 | [Link](https://loopling.ai/developers/pricing) |
| [MAGI-2](https://take.hk/en/models/magi-2/) | fal.ai | USD · api | 1080p | $0.50 | $1.50 | 2026-12-23 | [Link](https://fal.ai/models/sand-ai/magi-2/text-to-video) |
| [MAGI-2](https://take.hk/en/models/magi-2/) | Loopling | USD · api | 1080p | $0.31 | $0.93 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [MAGI-2](https://take.hk/en/models/magi-2/) | Sand.ai | USD · api | 1080p | $0.40 | $1.20 | 2026-12-23 | [Link](https://platform.sand.ai/docs/model-pricing) |
| [MiniMax H3 Max Turbo](https://take.hk/en/models/minimax-h3-max-turbo/) | fal.ai | USD · api | 768p | $0.20 | $0.60 | 2026-12-23 | [Link](https://fal.ai/minimax-h3-max) |
| [MiniMax H3 Max](https://take.hk/en/models/minimax-h3-max/) | fal.ai | USD · api | 1080p | $0.80 | $2.40 | 2026-12-23 | [Link](https://fal.ai/minimax-h3-max) |
| [MiniMax H3 Max](https://take.hk/en/models/minimax-h3-max/) | fal.ai | USD · api | 768p | $0.40 | $1.20 | 2026-12-23 | [Link](https://fal.ai/minimax-h3-max) |
| [MiniMax H3 Max](https://take.hk/en/models/minimax-h3-max/) | Luma Dream Machine | USD · sub | 1080p | $0.63 | $1.89 | 2026-12-30 | [Link](https://lumalabs.ai/pricing) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | fal.ai | USD · api | 2k | $0.65 | $1.95 | 2026-12-23 | [Link](https://fal.ai/models/minimax/h3/text-to-video) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | fal.ai | USD · api | 768p | $0.30 | $0.90 | 2026-12-23 | [Link](https://fal.ai/models/minimax/h3/text-to-video) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | MiniMax Hailuo H3 | USD · api | 2k | $0.65 | $1.95 | 2026-12-23 | [Link](https://platform.minimax.io/docs/pricing/overview) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | MiniMax Hailuo H3 | USD · api | 768p | $0.40 | $1.20 | 2026-12-23 | [Link](https://platform.minimax.io/docs/pricing/overview) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | Hailuo AI | USD · sub | 2k | $0.73 | $2.20 | 2026-12-30 | [Link](https://hailuoai.video/subscribe) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | Luma Dream Machine | USD · sub | 2k | $0.52 | $1.55 | 2026-12-30 | [Link](https://lumalabs.ai/pricing) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | Luma Dream Machine | USD · sub | 768p | $0.32 | $0.94 | 2026-12-30 | [Link](https://lumalabs.ai/pricing) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | Pika | USD · sub | 768p | $0.13 | — | 2026-12-30 | [Link](https://pika.art/pricing) |
| [Muse Video 2](https://take.hk/en/models/) | Loopling | USD · api | 720p | $0.31 | $0.93 | 2026-12-30 | [Link](https://loopling.ai/developers/pricing) |
| [PixVerse](https://take.hk/en/models/) | PixVerse | USD · api | 1080p | $0.42 | $1.26 | 2026-12-29 | [Link](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0) |
| [PixVerse](https://take.hk/en/models/) | PixVerse | USD · api | 1080p | $0.40 | $1.20 | 2026-12-29 | [Link](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0) |
| [PixVerse](https://take.hk/en/models/) | PixVerse | USD · api | 720p | $0.22 | $0.66 | 2026-12-29 | [Link](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0) |
| [PixVerse](https://take.hk/en/models/) | PixVerse | USD · api | 720p | $0.20 | $0.60 | 2026-12-29 | [Link](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | fal.ai | USD · api | 1080p | $0.71 | $2.13 | 2026-12-29 | [Link](https://fal.ai/models/pixverse/v7/text-to-video) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | fal.ai | USD · api | 2k | $1.33 | $4.00 | 2026-12-29 | [Link](https://fal.ai/models/pixverse/v7/text-to-video) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | fal.ai | USD · api | 480p | $0.18 | $0.53 | 2026-12-29 | [Link](https://fal.ai/models/pixverse/v7/text-to-video) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | fal.ai | USD · api | 720p | $0.36 | $1.07 | 2026-12-29 | [Link](https://fal.ai/models/pixverse/v7/text-to-video) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | Loopling | USD · api | 1080p | $0.54 | $1.62 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | Loopling | USD · api | 2k | $1.02 | $3.04 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | Loopling | USD · api | 480p | $0.14 | $0.41 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | Loopling | USD · api | 720p | $0.27 | $0.81 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | PixVerse | USD · api | 1080p | $0.71 | $2.13 | 2026-12-29 | [Link](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | PixVerse | USD · api | 2k | $1.33 | $4.00 | 2026-12-29 | [Link](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | PixVerse | USD · api | 480p | $0.18 | $0.54 | 2026-12-29 | [Link](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | PixVerse | USD · api | 720p | $0.35 | $1.06 | 2026-12-29 | [Link](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0) |
| [Ray 3.2](https://take.hk/en/models/ray-3-2/) | Luma Dream Machine | USD · sub | 1080p | $0.90 | $2.70 | 2026-12-30 | [Link](https://lumalabs.ai/pricing) |
| [Ray 3.2](https://take.hk/en/models/ray-3-2/) | Luma Dream Machine | USD · sub | 720p | $0.23 | $0.68 | 2026-12-30 | [Link](https://lumalabs.ai/pricing) |
| [Seedance 2.0 Fast](https://take.hk/en/models/seedance-2-5/) | Loopling | USD · api | 480p | $0.19 | $0.57 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Seedance 2.0 Fast](https://take.hk/en/models/seedance-2-5/) | Loopling | USD · api | 720p | $0.41 | $1.22 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Seedance 2.0 Mini](https://take.hk/en/models/seedance-2-5/) | Loopling | USD · api | 480p | $0.14 | $0.41 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Seedance 2.0 Mini](https://take.hk/en/models/seedance-2-5/) | Loopling | USD · api | 720p | $0.30 | $0.88 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Seedance 2.0](https://take.hk/en/models/seedance-2-0/) | Loopling | USD · api | 1080p | $1.45 | $4.33 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Seedance 2.0](https://take.hk/en/models/seedance-2-0/) | Loopling | USD · api | 480p | $0.28 | $0.82 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Seedance 2.0](https://take.hk/en/models/seedance-2-0/) | Loopling | USD · api | 4K | $3.00 | $8.99 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Seedance 2.0](https://take.hk/en/models/seedance-2-0/) | Loopling | USD · api | 720p | $0.59 | $1.75 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Seedance 2.0](https://take.hk/en/models/seedance-2-0/) | Higgsfield (Sub) | USD · sub | 720p | $1.48 | $4.42 | 2026-12-23 | [Link](https://higgsfield.ai/pricing) |
| [Seedance 2.5 Flash](https://take.hk/en/models/seedance-2-5/) | Loopling | USD · api | 480p | $0.26 | $0.78 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Seedance 2.5 Flash](https://take.hk/en/models/seedance-2-5/) | Loopling | USD · api | 720p | $0.59 | $1.75 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | fal.ai | USD · api | 1080p | $5.82 | $17.46 | 2026-12-23 | [Link](https://fal.ai/models/bytedance/seedance-2.5/text-to-video) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | fal.ai | USD · api | 720p | $2.37 | $7.09 | 2026-12-23 | [Link](https://fal.ai/models/bytedance/seedance-2.5/text-to-video) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Loopling | USD · api | 1080p | $2.08 | $6.23 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Loopling | USD · api | 480p | $0.39 | $1.17 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Loopling | USD · api | 4K | $3.52 | $10.56 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Loopling | USD · api | 720p | $0.88 | $2.62 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Topview | USD · api | 720p | $0.60 | $1.80 | 2026-12-23 | [Link](https://topview.ai/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Higgsfield (Sub) | USD · sub | 1080p | $3.93 | $11.80 | 2026-12-23 | [Link](https://higgsfield.ai/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Higgsfield (Sub) | USD · sub | 720p | $1.72 | $5.16 | 2026-12-23 | [Link](https://higgsfield.ai/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Luma Dream Machine | USD · sub | 1080p | $2.15 | $6.45 | 2026-12-30 | [Link](https://lumalabs.ai/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Luma Dream Machine | USD · sub | 720p | $0.88 | $2.63 | 2026-12-30 | [Link](https://lumalabs.ai/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Pika | USD · sub | 1080p | $3.84 | $11.51 | 2026-12-30 | [Link](https://pika.art/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Pika | USD · sub | 720p | $1.56 | $4.68 | 2026-12-30 | [Link](https://pika.art/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | TapNow | USD · sub | 480p | $1.00 | $3.00 | 2026-12-30 | [Link](https://app.tapnow.ai/pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Byteplus | USD · api | 1080p | $1.02 | $3.06 | 2026-12-23 | [Link](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/model-pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Byteplus | USD · api | 720p | $0.51 | $1.53 | 2026-12-23 | [Link](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/model-pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Kie.ai | USD · api | 1080p | $1.41 | $4.24 | 2026-12-23 | [Link](https://kie.ai/pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Kie.ai | USD · api | 720p | $0.69 | $2.06 | 2026-12-23 | [Link](https://kie.ai/pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Loopling | USD · api | 1080p | $0.79 | $2.36 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Loopling | USD · api | 480p | $0.20 | $0.58 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Loopling | USD · api | 720p | $0.40 | $1.18 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Runway Dev API | USD · api | 1080p | $1.30 | $3.90 | 2026-12-23 | [Link](https://dev.runway.com/pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Runway Dev API | USD · api | 720p | $0.65 | $1.95 | 2026-12-23 | [Link](https://dev.runway.com/pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Pika | USD · sub | 1080p | $2.69 | $8.06 | 2026-12-30 | [Link](https://pika.art/model/seedance-2-6-flash) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Pika | USD · sub | 720p | $1.08 | $3.23 | 2026-12-30 | [Link](https://pika.art/model/seedance-2-6-flash) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Byteplus | USD · api | 1080p | $3.11 | $9.33 | 2026-12-23 | [Link](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/model-pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Byteplus | USD · api | 720p | $1.26 | $3.79 | 2026-12-23 | [Link](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/model-pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | fal.ai | USD · api | 1080p | $6.22 | $18.66 | 2026-12-23 | [Link](https://fal.ai/models/bytedance/seedance-2.6/text-to-video) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | fal.ai | USD · api | 720p | $2.53 | $7.58 | 2026-12-23 | [Link](https://fal.ai/models/bytedance/seedance-2.6/text-to-video) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Kie.ai | USD · api | 1080p | $4.19 | $12.56 | 2026-12-23 | [Link](https://kie.ai/pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Kie.ai | USD · api | 720p | $1.66 | $4.99 | 2026-12-23 | [Link](https://kie.ai/pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Loopling | USD · api | 1080p | $2.40 | $7.19 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Loopling | USD · api | 4K | $3.90 | $11.68 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Loopling | USD · api | 720p | $0.85 | $2.54 | 2026-12-28 | [Link](https://loopling.ai/developers/pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Runway Dev API | USD · api | 1080p | $3.60 | $10.80 | 2026-12-23 | [Link](https://dev.runway.com/pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Runway Dev API | USD · api | 720p | $1.60 | $4.80 | 2026-12-23 | [Link](https://dev.runway.com/pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Luma Dream Machine | USD · sub | 1080p | $2.28 | $6.85 | 2026-12-30 | [Link](https://lumalabs.ai/pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Luma Dream Machine | USD · sub | 720p | $0.92 | $2.77 | 2026-12-30 | [Link](https://lumalabs.ai/pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Pika | USD · sub | 1080p | $4.06 | $12.18 | 2026-12-30 | [Link](https://pika.art/model/seedance-2-6) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Pika | USD · sub | 720p | $1.64 | $4.93 | 2026-12-30 | [Link](https://pika.art/model/seedance-2-6) |
| [Veo 3.1 Fast](https://take.hk/en/models/veo-3-1/) | Google Gemini API (Fast) | USD · api | 1080p | $0.60 | $1.80 | 2026-12-23 | [Link](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Fast](https://take.hk/en/models/veo-3-1/) | Google Gemini API (Fast) | USD · api | 4K | $1.50 | $4.50 | 2026-12-23 | [Link](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Fast](https://take.hk/en/models/veo-3-1/) | Google Gemini API (Fast) | USD · api | 720p | $0.50 | $1.50 | 2026-12-23 | [Link](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Lite](https://take.hk/en/models/veo-3-1/) | Google Gemini API (Lite) | USD · api | 1080p | $0.40 | $1.20 | 2026-12-23 | [Link](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Lite](https://take.hk/en/models/veo-3-1/) | Google Gemini API (Lite) | USD · api | 720p | $0.25 | $0.75 | 2026-12-23 | [Link](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Standard](https://take.hk/en/models/veo-3-1/) | Google Gemini API (Standard) | USD · api | 1080p | $2.00 | $6.00 | 2026-12-23 | [Link](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Standard](https://take.hk/en/models/veo-3-1/) | Google Gemini API (Standard) | USD · api | 4K | $3.00 | $9.00 | 2026-12-23 | [Link](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Standard](https://take.hk/en/models/veo-3-1/) | Google Gemini API (Standard) | USD · api | 720p | $2.00 | $6.00 | 2026-12-23 | [Link](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1](https://take.hk/en/models/veo-3-1/) | Luma Dream Machine | USD · sub | 1080p | $1.57 | $4.72 | 2026-12-30 | [Link](https://lumalabs.ai/pricing) |
| [Wan 3.0](https://take.hk/en/models/wan/) | Higgsfield (Sub) | USD · sub | 1080p | $1.35 | $4.06 | 2026-12-23 | [Link](https://higgsfield.ai/pricing) |
| [Wan 3.0](https://take.hk/en/models/wan/) | Higgsfield (Sub) | USD · sub | 720p | $0.61 | $1.84 | 2026-12-23 | [Link](https://higgsfield.ai/pricing) |
| [Wan 3.0](https://take.hk/en/models/wan/) | Pika | USD · sub | 720p | $0.44 | — | 2026-12-30 | [Link](https://pika.art/pricing) |
| [Wan](https://take.hk/en/models/wan/) | fal.ai | USD · api | 1080p | $1.00 | $3.00 | 2026-12-23 | [Link](https://fal.ai/models/alibaba/happy-wan/image-to-video) |
| [Wan](https://take.hk/en/models/wan/) | fal.ai | USD · api | 720p | $0.50 | $1.50 | 2026-12-23 | [Link](https://fal.ai/models/alibaba/happy-wan/image-to-video) |
| [Wan](https://take.hk/en/models/wan/) | Higgsfield (Sub) | USD · sub | 1080p | $1.66 | $4.98 | 2026-12-23 | [Link](https://higgsfield.ai/pricing) |
| [Wan](https://take.hk/en/models/wan/) | Higgsfield (Sub) | USD · sub | 720p | $0.86 | $2.58 | 2026-12-23 | [Link](https://higgsfield.ai/pricing) |
| [Wan](https://take.hk/en/models/wan/) | Runway (Sub) | USD · sub | 1080p | $1.56 | — | 2026-12-30 | [Link](https://runway.com/pricing) |

</details>

---

## 4. Full Registry by Currency Pool (204 Rows)

Every tracked row, split by currency pool (USD and CNY are never converted).
Only `status=verified` rows show a price; rows still being checked read
**verifying** and carry no figure. A verified row shows "—" when its figure
is starting-at/floor, flagged for recheck, has no stated resolution, or is
`expired` (checked more than 7 days ago; expired figures never enter a
lowest judgement).

### USD Pool (180 Rows)

<details>
<summary>Expand all 180 USD registry rows</summary>

| Model | Platform | Res | Meter | 5s Clip | 15s Clip | Status | Checked | Source |
|---|---|---|---|---:|---:|---|---|---|
| [FLUX](https://take.hk/en/models/flux-3-1-video/) | Flux 3 Video | 2k | API list | verifying | verifying | pending · expired | verifying | [Source](https://docs.bfl.ai/quick_start/pricing) |
| [Gemini Omni 1.2 Flash](https://take.hk/en/models/) | Loopling | 1080p | API list | $0.41 | $1.21 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Gemini Omni 1.2 Flash](https://take.hk/en/models/) | Loopling | 4K | API list | $0.81 | $2.41 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Gemini Omni 1.2 Flash](https://take.hk/en/models/) | Loopling | 720p | API list | $0.27 | $0.81 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Gen 4.5](https://take.hk/en/models/gen-4-5/) | Runway (Sub) | 720p | Subscription derived | $0.93 | $2.80 | verified · fresh | 2026-12-30 | [Source](https://runway.com/pricing) |
| [Kling 4.0](https://take.hk/en/models/kling-4-0/) | Higgsfield API | — | API list | verifying | verifying | pending · review | verifying | [Source](https://open.higgsfield.ai/pricing) |
| [Kling 4.0](https://take.hk/en/models/kling-4-0/) | Loopling | 1080p | API list | $0.68 | $2.04 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Kling 4.0](https://take.hk/en/models/kling-4-0/) | Loopling | 720p | API list | $0.46 | $1.36 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Kling 4.0](https://take.hk/en/models/kling-4-0/) | Luma Dream Machine | 1080p | Subscription derived | $0.89 | $2.67 | verified · fresh | 2026-12-30 | [Source](https://lumalabs.ai/pricing) |
| [Kling 4.0](https://take.hk/en/models/kling-4-0/) | Pika | 1080p | Subscription derived | $1.27 | — | verified · fresh | 2026-12-30 | [Source](https://pika.art/pricing) |
| [Kling 4.0](https://take.hk/en/models/kling-4-0/) | Runway (Sub) | 1080p | Subscription derived | $1.84 | — | verified · fresh | 2026-12-30 | [Source](https://runway.com/pricing) |
| [Kling 4.5 Preview](https://take.hk/en/models/kling-model-4-5-preview/) | fal.ai | 1080p | API list | $1.23 | $3.69 | verified · review | 2026-12-23 | [Source](https://fal.ai/models/kling/v4.5-preview/text-to-video) |
| [Kling 4.5 Preview](https://take.hk/en/models/kling-model-4-5-preview/) | fal.ai | 480p | API list | $0.33 | $0.99 | verified · review | 2026-12-23 | [Source](https://fal.ai/models/kling/v4.5-preview/text-to-video) |
| [Kling 4.5 Preview](https://take.hk/en/models/kling-model-4-5-preview/) | Higgsfield API | 1080p | API list | verifying | verifying | unverified · expired | verifying | [Source](https://open.higgsfield.ai/pricing) |
| [Kling 4.5 Preview](https://take.hk/en/models/kling-model-4-5-preview/) | Higgsfield API | 480p | API list | $0.24 | $0.73 | verified · review | 2026-12-23 | [Source](https://open.higgsfield.ai/pricing) |
| [Kling 4.5 Preview](https://take.hk/en/models/kling-model-4-5-preview/) | Kling (Sub) | 1080p | Web-plan floor (reference) | — | — | verified · expired | 2026-12-15 | [Source](https://app.klingai.com/global/membership/membership-plan) |
| [Kling 4.5 Preview](https://take.hk/en/models/kling-model-4-5-preview/) | Kling (Sub) | 480p | Web-plan floor (reference) | — | — | verified · expired | 2026-12-15 | [Source](https://app.klingai.com/global/membership/membership-plan) |
| [Kling 4.5 Preview](https://take.hk/en/models/kling-model-4-5-preview/) | Runway Dev API | 1080p | API list | $1.23 | $3.69 | verified · review | 2026-12-23 | [Source](https://dev.runwayml.com/) |
| [Kling 4.5 Preview](https://take.hk/en/models/kling-model-4-5-preview/) | Runway Dev API | 480p | API list | $0.33 | $0.99 | verified · review | 2026-12-23 | [Source](https://dev.runwayml.com/) |
| [Kling 4.5](https://take.hk/en/models/kling-4-0/) | Loopling | 1080p | API list | $0.70 | $2.10 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Kling 4.5](https://take.hk/en/models/kling-4-0/) | Loopling | 480p | API list | $0.15 | $0.45 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [MAGI 2.5](https://take.hk/en/models/magi-2/) | Loopling | 1080p | API list | $0.39 | $1.16 | verified · fresh | 2026-12-30 | [Source](https://loopling.ai/developers/pricing) |
| [MAGI 2](https://take.hk/en/models/magi-2/) | fal.ai | 1080p | API list | $0.50 | $1.50 | verified · review | 2026-12-23 | [Source](https://fal.ai/models/sand-ai/magi-2/text-to-video) |
| [MAGI 2](https://take.hk/en/models/magi-2/) | Higgsfield API | 1080p | API list | verifying | verifying | pending · review | verifying | [Source](https://open.higgsfield.ai/models/sand/magi-2/text-to-video/api-reference) |
| [MAGI 2](https://take.hk/en/models/magi-2/) | Higgsfield (Sub) | 1080p | Subscription derived | verifying | verifying | pending · review | verifying | [Source](https://higgsfield.ai/pricing) |
| [MAGI 2](https://take.hk/en/models/magi-2/) | Invideo AI | 1080p | Subscription derived | — | — | verified · fresh | 2026-12-30 | [Source](https://invideo.io/help/billing/video-model-pricing/) |
| [MAGI 2](https://take.hk/en/models/magi-2/) | Loopling | 1080p | API list | $0.31 | $0.93 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [MAGI 2](https://take.hk/en/models/magi-2/) | OiiOii | 1080p | Subscription derived | — | — | verified · review | 2026-12-23 | [Source](https://www.oiioii.ai/price) |
| [MAGI 2](https://take.hk/en/models/magi-2/) | OpenArt | 1080p | Subscription derived | verifying | verifying | unverified · fresh | verifying | [Source](https://openart.ai/ai-model/magi-2/) |
| [MAGI 2](https://take.hk/en/models/magi-2/) | Sand.ai | 1080p | API list | $0.40 | $1.20 | verified · review | 2026-12-23 | [Source](https://platform.sand.ai/docs/model-pricing) |
| [MAGI 2](https://take.hk/en/models/magi-2/) | Topview | 1080p | Subscription derived | verifying | verifying | unverified · fresh | verifying | [Source](https://topview.ai/) |
| [MAGI 2](https://take.hk/en/models/magi-2/) | VidMuse | 1080p | Subscription derived | verifying | verifying | unverified · review | verifying | [Source](https://vidmuse.ai/zh-CN/pricing) |
| [MiniMax H3 Max Turbo](https://take.hk/en/models/minimax-h3-max-turbo/) | fal.ai | 768p | API list | $0.20 | $0.60 | verified · review | 2026-12-23 | [Source](https://fal.ai/minimax-h3-max) |
| [MiniMax H3 Max](https://take.hk/en/models/minimax-h3-max/) | fal.ai | 1080p | API list | $0.80 | $2.40 | verified · review | 2026-12-23 | [Source](https://fal.ai/minimax-h3-max) |
| [MiniMax H3 Max](https://take.hk/en/models/minimax-h3-max/) | fal.ai | 768p | API list | $0.40 | $1.20 | verified · review | 2026-12-23 | [Source](https://fal.ai/minimax-h3-max) |
| [MiniMax H3 Max](https://take.hk/en/models/minimax-h3-max/) | Kaiber | — | Subscription derived | verifying | verifying | unverified · review | verifying | [Source](https://helpcenter.kaiber.ai/articles/7506552-how-to-create-videos-with-dialogue-and-sound-in-kaiber) |
| [MiniMax H3 Max](https://take.hk/en/models/minimax-h3-max/) | Luma Dream Machine | 1080p | Subscription derived | $0.63 | $1.89 | verified · fresh | 2026-12-30 | [Source](https://lumalabs.ai/pricing) |
| [MiniMax H3 Max](https://take.hk/en/models/minimax-h3-max/) | OiiOii | 768p | Subscription derived | — | — | verified · review | 2026-12-23 | [Source](https://www.oiioii.ai/price) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | fal.ai | 2k | API list | $0.65 | $1.95 | verified · review | 2026-12-23 | [Source](https://fal.ai/models/minimax/h3/text-to-video) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | fal.ai | 768p | API list | $0.30 | $0.90 | verified · review | 2026-12-23 | [Source](https://fal.ai/models/minimax/h3/text-to-video) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | Hailuo AI | 2k | Subscription derived | $0.73 | $2.20 | verified · fresh | 2026-12-30 | [Source](https://hailuoai.video/subscribe) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | Hailuo AI | 768p | Subscription derived | verifying | verifying | unverified · fresh | verifying | [Source](https://hailuoai.video/subscribe) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | Hailuo AI | — | Subscription derived | verifying | verifying | unverified · review | verifying | [Source](https://hailuoai.video/doc/payment-policy.html) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | Invideo AI | 2k | Subscription derived | verifying | verifying | unverified · fresh | verifying | [Source](https://invideo.io/help/billing/video-model-pricing/) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | Invideo AI | 768p | Subscription derived | verifying | verifying | unverified · fresh | verifying | [Source](https://invideo.io/help/billing/video-model-pricing/) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | Luma Dream Machine | 2k | Subscription derived | $0.52 | $1.55 | verified · fresh | 2026-12-30 | [Source](https://lumalabs.ai/pricing) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | Luma Dream Machine | 768p | Subscription derived | $0.32 | $0.94 | verified · fresh | 2026-12-30 | [Source](https://lumalabs.ai/pricing) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | MiniMax Hailuo H3 | 2k | API list | $0.65 | $1.95 | verified · review | 2026-12-23 | [Source](https://platform.minimax.io/docs/pricing/overview) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | MiniMax Hailuo H3 | 768p | API list | $0.40 | $1.20 | verified · review | 2026-12-23 | [Source](https://platform.minimax.io/docs/pricing/overview) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | OiiOii | 2k | Subscription derived | — | — | verified · review | 2026-12-23 | [Source](https://www.oiioii.ai/price) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | OiiOii | 768p | Subscription derived | — | — | verified · review | 2026-12-23 | [Source](https://www.oiioii.ai/price) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | OpenArt | — | Subscription derived | verifying | verifying | unverified · fresh | verifying | [Source](https://openart.ai/ai-model/) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | Pika | 768p | Subscription derived | $0.13 | — | verified · fresh | 2026-12-30 | [Source](https://pika.art/pricing) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | PixVerse | — | Subscription derived | verifying | verifying | unverified · review | verifying | [Source](https://app.pixverse.ai/subscribe) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | Topview | 2k | Subscription derived | — | — | verified · fresh | 2026-12-30 | [Source](https://topview.ai/pricing) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | Topview | 768p | Subscription derived | — | — | verified · fresh | 2026-12-30 | [Source](https://topview.ai/pricing) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | Topview | 768p/2k | Subscription derived | verifying | verifying | unverified · review | verifying | [Source](https://topview.ai/pricing) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | Viggle AI | 768p | Subscription derived | verifying | verifying | unverified · expired | verifying | [Source](https://viggle.ai/models/minimax-h3) |
| [Muse Video 2](https://take.hk/en/models/) | Loopling | 720p | API list | $0.31 | $0.93 | verified · fresh | 2026-12-30 | [Source](https://loopling.ai/developers/pricing) |
| [PixVerse](https://take.hk/en/models/) | PixVerse | 1080p | API list | $0.42 | $1.26 | verified · fresh | 2026-12-29 | [Source](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0) |
| [PixVerse](https://take.hk/en/models/) | PixVerse | 1080p | API list | $0.40 | $1.20 | verified · fresh | 2026-12-29 | [Source](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0) |
| [PixVerse](https://take.hk/en/models/) | PixVerse | 720p | API list | $0.22 | $0.66 | verified · fresh | 2026-12-29 | [Source](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0) |
| [PixVerse](https://take.hk/en/models/) | PixVerse | 720p | API list | $0.20 | $0.60 | verified · fresh | 2026-12-29 | [Source](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | fal.ai | 1080p | API list | $0.71 | $2.13 | verified · fresh | 2026-12-29 | [Source](https://fal.ai/models/pixverse/v7/text-to-video) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | fal.ai | 2k | API list | $1.33 | $4.00 | verified · fresh | 2026-12-29 | [Source](https://fal.ai/models/pixverse/v7/text-to-video) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | fal.ai | 480p | API list | $0.18 | $0.53 | verified · fresh | 2026-12-29 | [Source](https://fal.ai/models/pixverse/v7/text-to-video) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | fal.ai | 720p | API list | $0.36 | $1.07 | verified · fresh | 2026-12-29 | [Source](https://fal.ai/models/pixverse/v7/text-to-video) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | Loopling | 1080p | API list | $0.54 | $1.62 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | Loopling | 2k | API list | $1.02 | $3.04 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | Loopling | 480p | API list | $0.14 | $0.41 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | Loopling | 720p | API list | $0.27 | $0.81 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | PixVerse | 1080p | API list | $0.71 | $2.13 | verified · fresh | 2026-12-29 | [Source](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | PixVerse | 2k | API list | $1.33 | $4.00 | verified · fresh | 2026-12-29 | [Source](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | PixVerse | 480p | API list | $0.18 | $0.54 | verified · fresh | 2026-12-29 | [Source](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0) |
| [PixVerse V7](https://take.hk/en/models/pixverse-c1-v6-v7/) | PixVerse | 720p | API list | $0.35 | $1.06 | verified · fresh | 2026-12-29 | [Source](https://docs.platform.pixverse.ai/pixverse-api-pricing-2394995m0) |
| [Ray](https://take.hk/en/models/ray-3-2/) | Luma Dream Machine | 1080p | Subscription derived | $0.90 | $2.70 | verified · fresh | 2026-12-30 | [Source](https://lumalabs.ai/pricing) |
| [Ray](https://take.hk/en/models/ray-3-2/) | Luma Dream Machine | 720p | Subscription derived | $0.23 | $0.68 | verified · fresh | 2026-12-30 | [Source](https://lumalabs.ai/pricing) |
| [Seedance 2.0 Fast](https://take.hk/en/models/seedance-2-5/) | Loopling | 480p | API list | $0.19 | $0.57 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Seedance 2.0 Fast](https://take.hk/en/models/seedance-2-5/) | Loopling | 720p | API list | $0.41 | $1.22 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Seedance 2.0 Mini](https://take.hk/en/models/seedance-2-5/) | Loopling | 480p | API list | $0.14 | $0.41 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Seedance 2.0 Mini](https://take.hk/en/models/seedance-2-5/) | Loopling | 720p | API list | $0.30 | $0.88 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Seedance 2.0 Mini](https://take.hk/en/models/seedance-2-5/) | ShineGenAI | — | Subscription derived | verifying | verifying | unverified · fresh | verifying | [Source](https://shinegenai.com/faq) |
| [Seedance 2.0](https://take.hk/en/models/seedance-2-0/) | Higgsfield (Sub) | 1080p | Subscription derived | verifying | verifying | pending · review | verifying | [Source](https://higgsfield.ai/pricing) |
| [Seedance 2.0](https://take.hk/en/models/seedance-2-0/) | Higgsfield (Sub) | 720p | Subscription derived | $1.48 | $4.42 | verified · review | 2026-12-23 | [Source](https://higgsfield.ai/pricing) |
| [Seedance 2.0](https://take.hk/en/models/seedance-2-0/) | Loopling | 1080p | API list | $1.45 | $4.33 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Seedance 2.0](https://take.hk/en/models/seedance-2-0/) | Loopling | 480p | API list | $0.28 | $0.82 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Seedance 2.0](https://take.hk/en/models/seedance-2-0/) | Loopling | 4K | API list | $3.00 | $8.99 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Seedance 2.0](https://take.hk/en/models/seedance-2-0/) | Loopling | 720p | API list | $0.59 | $1.75 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Seedance 2.0](https://take.hk/en/models/seedance-2-0/) | VidoMuse | 1080p | Subscription derived | verifying | verifying | unverified · fresh | verifying | [Source](https://www.vidomuse.com/) |
| [Seedance 2.5 Flash](https://take.hk/en/models/seedance-2-5/) | Loopling | 480p | API list | $0.26 | $0.78 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Seedance 2.5 Flash](https://take.hk/en/models/seedance-2-5/) | Loopling | 720p | API list | $0.59 | $1.75 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Dreamina (Intl) | 720p | API list | — | — | verified · expired | 2026-12-10 | [Source](https://dreamina.capcut.com/pricing/dreamina-price) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | fal.ai | 1080p | API list | $5.82 | $17.46 | verified · review | 2026-12-23 | [Source](https://fal.ai/models/bytedance/seedance-2.5/text-to-video) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | fal.ai | 720p | API list | $2.37 | $7.09 | verified · review | 2026-12-23 | [Source](https://fal.ai/models/bytedance/seedance-2.5/text-to-video) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Higgsfield API | — | API list | verifying | verifying | pending · review | verifying | [Source](https://open.higgsfield.ai/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Higgsfield (Sub) | 1080p | Subscription derived | $3.93 | $11.80 | verified · review | 2026-12-23 | [Source](https://higgsfield.ai/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Higgsfield (Sub) | 720p | Subscription derived | $1.72 | $5.16 | verified · review | 2026-12-23 | [Source](https://higgsfield.ai/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Invideo AI | 1080p | Subscription derived | — | — | verified · fresh | 2026-12-30 | [Source](https://invideo.io/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Invideo AI | 720p | Subscription derived | — | — | verified · fresh | 2026-12-30 | [Source](https://invideo.io/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Kaiber | — | Subscription derived | verifying | verifying | unverified · review | verifying | [Source](https://helpcenter.kaiber.ai/articles/7506552-how-to-create-videos-with-dialogue-and-sound-in-kaiber) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Loopling | 1080p | API list | $2.08 | $6.23 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Loopling | 480p | API list | $0.39 | $1.17 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Loopling | 4K | API list | $3.52 | $10.56 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Loopling | 720p | API list | $0.88 | $2.62 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Luma Dream Machine | 1080p | Subscription derived | $2.15 | $6.45 | verified · fresh | 2026-12-30 | [Source](https://lumalabs.ai/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Luma Dream Machine | 720p | Subscription derived | $0.88 | $2.63 | verified · fresh | 2026-12-30 | [Source](https://lumalabs.ai/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | OiiOii | 1080p | Subscription derived | — | — | verified · review | 2026-12-23 | [Source](https://www.oiioii.ai/price) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | OiiOii | 720p | Subscription derived | — | — | verified · review | 2026-12-23 | [Source](https://www.oiioii.ai/price) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | OpenArt | 720p | Subscription derived | verifying | verifying | unverified · review | verifying | [Source](https://openart.ai/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Pika | 1080p | Subscription derived | $3.84 | $11.51 | verified · fresh | 2026-12-30 | [Source](https://pika.art/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Pika | 720p | Subscription derived | $1.56 | $4.68 | verified · fresh | 2026-12-30 | [Source](https://pika.art/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | PixVerse | — | Subscription derived | verifying | verifying | unverified · review | verifying | [Source](https://app.pixverse.ai/subscribe) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Runway (Sub) | — | Subscription derived | verifying | verifying | unverified · fresh | verifying | [Source](https://runway.com/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | TapNow | 480p | Subscription derived | $1.00 | $3.00 | verified · fresh | 2026-12-30 | [Source](https://app.tapnow.ai/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Topview | 720p | API list | $0.60 | $1.80 | verified · review | 2026-12-23 | [Source](https://topview.ai/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Viggle AI | 1080p | Subscription derived | — | — | verified · fresh | 2026-12-30 | [Source](https://viggle.ai/models/seedance-2-5) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Viggle AI | 720p | Subscription derived | — | — | verified · fresh | 2026-12-30 | [Source](https://viggle.ai/models/seedance-2-5) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Byteplus | 1080p | API list | $1.02 | $3.06 | verified · review | 2026-12-23 | [Source](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/model-pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Byteplus | 720p | API list | $0.51 | $1.53 | verified · review | 2026-12-23 | [Source](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/model-pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Kie.ai | 1080p | API list | $1.41 | $4.24 | verified · review | 2026-12-23 | [Source](https://kie.ai/pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Kie.ai | 720p | API list | $0.69 | $2.06 | verified · review | 2026-12-23 | [Source](https://kie.ai/pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Loopling | 1080p | API list | $0.79 | $2.36 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Loopling | 480p | API list | $0.20 | $0.58 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Loopling | 720p | API list | $0.40 | $1.18 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Pika | 1080p | Subscription derived | $2.69 | $8.06 | verified · fresh | 2026-12-30 | [Source](https://pika.art/model/seedance-2-6-flash) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Pika | 720p | Subscription derived | $1.08 | $3.23 | verified · fresh | 2026-12-30 | [Source](https://pika.art/model/seedance-2-6-flash) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Runway Dev API | 1080p | API list | $1.30 | $3.90 | verified · review | 2026-12-23 | [Source](https://dev.runway.com/pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Runway Dev API | 720p | API list | $0.65 | $1.95 | verified · review | 2026-12-23 | [Source](https://dev.runway.com/pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Byteplus | 1080p | API list | $3.11 | $9.33 | verified · review | 2026-12-23 | [Source](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/model-pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Byteplus | 720p | API list | $1.26 | $3.79 | verified · review | 2026-12-23 | [Source](https://ai.byteplus.com/ark/region:ap-southeast-1/docs/model-pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | fal.ai | 1080p | API list | $6.22 | $18.66 | verified · review | 2026-12-23 | [Source](https://fal.ai/models/bytedance/seedance-2.6/text-to-video) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | fal.ai | 720p | API list | $2.53 | $7.58 | verified · review | 2026-12-23 | [Source](https://fal.ai/models/bytedance/seedance-2.6/text-to-video) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Kie.ai | 1080p | API list | $4.19 | $12.56 | verified · review | 2026-12-23 | [Source](https://kie.ai/pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Kie.ai | 720p | API list | $1.66 | $4.99 | verified · review | 2026-12-23 | [Source](https://kie.ai/pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Loopling | 1080p | API list | $2.40 | $7.19 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Loopling | 4K | API list | $3.90 | $11.68 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Loopling | 720p | API list | $0.85 | $2.54 | verified · fresh | 2026-12-28 | [Source](https://loopling.ai/developers/pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Luma Dream Machine | 1080p | Subscription derived | $2.28 | $6.85 | verified · fresh | 2026-12-30 | [Source](https://lumalabs.ai/pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Luma Dream Machine | 720p | Subscription derived | $0.92 | $2.77 | verified · fresh | 2026-12-30 | [Source](https://lumalabs.ai/pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Pika | 1080p | Subscription derived | $4.06 | $12.18 | verified · fresh | 2026-12-30 | [Source](https://pika.art/model/seedance-2-6) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Pika | 720p | Subscription derived | $1.64 | $4.93 | verified · fresh | 2026-12-30 | [Source](https://pika.art/model/seedance-2-6) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Runway Dev API | 1080p | API list | $3.60 | $10.80 | verified · review | 2026-12-23 | [Source](https://dev.runway.com/pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Runway Dev API | 720p | API list | $1.60 | $4.80 | verified · review | 2026-12-23 | [Source](https://dev.runway.com/pricing) |
| [Veo 3.1 Fast](https://take.hk/en/models/veo-3-1/) | Google Gemini API (Fast) | 1080p | API list | $0.60 | $1.80 | verified · review | 2026-12-23 | [Source](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Fast](https://take.hk/en/models/veo-3-1/) | Google Gemini API (Fast) | 4K | API list | $1.50 | $4.50 | verified · review | 2026-12-23 | [Source](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Fast](https://take.hk/en/models/veo-3-1/) | Google Gemini API (Fast) | 720p | API list | $0.50 | $1.50 | verified · review | 2026-12-23 | [Source](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Lite](https://take.hk/en/models/veo-3-1/) | Google Gemini API (Lite) | 1080p | API list | $0.40 | $1.20 | verified · review | 2026-12-23 | [Source](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Lite](https://take.hk/en/models/veo-3-1/) | Google Gemini API (Lite) | 720p | API list | $0.25 | $0.75 | verified · review | 2026-12-23 | [Source](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Standard](https://take.hk/en/models/veo-3-1/) | fal.ai | 1080p | API list | verifying | verifying | pending · review | verifying | [Source](https://fal.ai/models/fal-ai/veo3.1) |
| [Veo 3.1 Standard](https://take.hk/en/models/veo-3-1/) | Google Gemini API (Standard) | 1080p | API list | $2.00 | $6.00 | verified · review | 2026-12-23 | [Source](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Standard](https://take.hk/en/models/veo-3-1/) | Google Gemini API (Standard) | 4K | API list | $3.00 | $9.00 | verified · review | 2026-12-23 | [Source](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1 Standard](https://take.hk/en/models/veo-3-1/) | Google Gemini API (Standard) | 720p | API list | $2.00 | $6.00 | verified · review | 2026-12-23 | [Source](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1](https://take.hk/en/models/veo-3-1/) | Luma Dream Machine | 1080p | Subscription derived | $1.57 | $4.72 | verified · fresh | 2026-12-30 | [Source](https://lumalabs.ai/pricing) |
| [Veo 3.1](https://take.hk/en/models/veo-3-1/) | Veo 3 1 | 1080p | API list | verifying | verifying | pending · review | verifying | [Source](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1](https://take.hk/en/models/veo-3-1/) | Veo 3 1 | 1080p | API list | verifying | verifying | pending · review | verifying | [Source](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1](https://take.hk/en/models/veo-3-1/) | Veo 3 1 | 720p | API list | verifying | verifying | pending · review | verifying | [Source](https://cloud.google.com/model-garden/pricing) |
| [Veo 3.1](https://take.hk/en/models/veo-3-1/) | Veo 3 1 | 720p | API list | verifying | verifying | pending · review | verifying | [Source](https://cloud.google.com/model-garden/pricing) |
| [Wan 3.0](https://take.hk/en/models/wan/) | Higgsfield API | — | API list | verifying | verifying | pending · review | verifying | [Source](https://open.higgsfield.ai/pricing) |
| [Wan 3.0](https://take.hk/en/models/wan/) | Higgsfield (Sub) | 1080p | Subscription derived | $1.35 | $4.06 | verified · review | 2026-12-23 | [Source](https://higgsfield.ai/pricing) |
| [Wan 3.0](https://take.hk/en/models/wan/) | Higgsfield (Sub) | 720p | Subscription derived | $0.61 | $1.84 | verified · review | 2026-12-23 | [Source](https://higgsfield.ai/pricing) |
| [Wan 3.0](https://take.hk/en/models/wan/) | Higgsfield (Sub) | — | API list | verifying | verifying | pending · review | verifying | [Source](https://open.higgsfield.ai/pricing) |
| [Wan 3.0](https://take.hk/en/models/wan/) | Pika | 720p | Subscription derived | $0.44 | — | verified · fresh | 2026-12-30 | [Source](https://pika.art/pricing) |
| [Wan 标准版](https://take.hk/en/models/wan/) | fal.ai | 1080p | API list | $1.00 | $3.00 | verified · review | 2026-12-23 | [Source](https://fal.ai/models/alibaba/happy-wan/image-to-video) |
| [Wan 标准版](https://take.hk/en/models/wan/) | fal.ai | 720p | API list | $0.50 | $1.50 | verified · review | 2026-12-23 | [Source](https://fal.ai/models/alibaba/happy-wan/image-to-video) |
| [Wan 标准版](https://take.hk/en/models/wan/) | Higgsfield (Sub) | 1080p | Subscription derived | $1.66 | $4.98 | verified · review | 2026-12-23 | [Source](https://higgsfield.ai/pricing) |
| [Wan 标准版](https://take.hk/en/models/wan/) | Higgsfield (Sub) | 720p | Subscription derived | $0.86 | $2.58 | verified · review | 2026-12-23 | [Source](https://higgsfield.ai/pricing) |
| [Wan 标准版](https://take.hk/en/models/wan/) | Invideo AI | — | Subscription derived | verifying | verifying | unverified · fresh | verifying | [Source](https://invideo.io/help/billing/video-model-pricing/) |
| [Wan 标准版](https://take.hk/en/models/wan/) | OiiOii | 1080p | Subscription derived | — | — | verified · expired | 2026-12-11 | [Source](https://www.oiioii.ai/price) |
| [Wan 标准版](https://take.hk/en/models/wan/) | OiiOii | 720p | Subscription derived | — | — | verified · expired | 2026-12-11 | [Source](https://www.oiioii.ai/price) |
| [Wan 标准版](https://take.hk/en/models/wan/) | OpenArt | — | Subscription derived | verifying | verifying | unverified · fresh | verifying | [Source](https://openart.ai/pricing) |
| [Wan 标准版](https://take.hk/en/models/wan/) | Pika | 720p | Subscription derived | verifying | verifying | unverified · fresh | verifying | [Source](https://pika.art/pricing) |
| [Wan 标准版](https://take.hk/en/models/wan/) | PixVerse | — | Subscription derived | verifying | verifying | unverified · review | verifying | [Source](https://app.pixverse.ai/subscribe) |
| [Wan 标准版](https://take.hk/en/models/wan/) | Runway Dev API | 1080p | API list | verifying | verifying | pending · review | verifying | — |
| [Wan 标准版](https://take.hk/en/models/wan/) | Runway Dev API | 720p | API list | verifying | verifying | pending · review | verifying | — |
| [Wan 标准版](https://take.hk/en/models/wan/) | Runway (Sub) | 1080p | Subscription derived | $1.56 | — | verified · fresh | 2026-12-30 | [Source](https://runway.com/pricing) |
| [Wan 标准版](https://take.hk/en/models/wan/) | TapNow | 480p | Subscription derived | verifying | verifying | unverified · fresh | verifying | [Source](https://app.tapnow.ai/pricing) |
| [Wan 标准版](https://take.hk/en/models/wan/) | Topview | 1080p | Subscription derived | — | — | verified · fresh | 2026-12-30 | [Source](https://topview.ai/pricing) |
| [Wan 标准版](https://take.hk/en/models/wan/) | Topview | 720p | Subscription derived | — | — | verified · fresh | 2026-12-30 | [Source](https://topview.ai/pricing) |
| [Wan 标准版](https://take.hk/en/models/wan/) | Viggle AI | 1080p | Subscription derived | — | — | verified · fresh | 2026-12-30 | — |
| [Wan 标准版](https://take.hk/en/models/wan/) | Viggle AI | 720p | Subscription derived | — | — | verified · fresh | 2026-12-30 | — |

</details>

### CNY Pool (24 Rows)

<details>
<summary>Expand all 24 CNY registry rows</summary>

| Model | Platform | Res | Meter | 5s Clip | 15s Clip | Status | Checked | Source |
|---|---|---|---|---:|---:|---|---|---|
| [Kling 4.0](https://take.hk/en/models/kling-4-0/) | Kling (Sub) | 1080p | Subscription derived | verifying | verifying | conflict · expired | verifying | [Source](https://klingai.com/app/membership/membership-plan) |
| [MAGI 2](https://take.hk/en/models/magi-2/) | LibTV | — | API list | verifying | verifying | pending · fresh | verifying | [Source](https://www.liblib.art/viphome) |
| [MiniMax H3 Max](https://take.hk/en/models/minimax-h3-max/) | MiniMax Official API (CN) | 768p | API list | ¥2.50 | ¥7.50 | verified · fresh | 2026-12-29 | [Source](https://platform.minimax.cn/docs/pricing/overview) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | Aliyun Bailian | 2k | API list | ¥4.00 | ¥12.00 | verified · fresh | 2026-12-29 | [Source](https://help.aliyun.com/en/model-studio/minimax-h3) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | Aliyun Bailian | 768p | API list | ¥2.50 | ¥7.50 | verified · fresh | 2026-12-29 | [Source](https://help.aliyun.com/en/model-studio/minimax-h3) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | MiniMax Official API (CN) | 2k | API list | ¥4.00 | ¥12.00 | verified · fresh | 2026-12-29 | [Source](https://platform.minimax.cn/docs/pricing/overview) |
| [MiniMax H3](https://take.hk/en/models/minimax-h3/) | MiniMax Official API (CN) | 768p | API list | ¥2.50 | ¥7.50 | verified · fresh | 2026-12-29 | [Source](https://platform.minimax.cn/docs/pricing/overview) |
| [MiniMax Hailuo-2.3](https://take.hk/en/models/minimax-h3/) | MiniMax Official API (CN) | 1080p | Subscription derived | — | — | verified · fresh | 2026-12-29 | [Source](https://platform.minimax.cn/docs/pricing/overview) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Jimeng | 720p | API list | verifying | verifying | conflict · expired | verifying | [Source](https://jimeng.jianying.com/tools/jimeng-seedance-price) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Jimeng | — | API list | — | — | verified · expired | 2026-12-19 | [Source](https://jimeng.jianying.com) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | LibTV | — | API list | verifying | verifying | pending · fresh | verifying | [Source](https://www.liblib.art/viphome) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Xiaoyunque | 720p | API list | — | — | verified · expired | 2026-12-10 | [Source](https://www.xiaoyunque.com/pricing) |
| [Seedance 2.5](https://take.hk/en/models/seedance-2-5/) | Xiaoyunque | — | API list | — | — | verified · expired | 2026-12-10 | [Source](https://www.xiaoyunque.com/pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Volcengine Ark | 1080p | API list | ¥6.10 | ¥18.30 | verified · review | 2026-12-23 | [Source](https://ark.volcengine.com/region:cn-beijing/docs/model-pricing) |
| [Seedance 2.6 Flash](https://take.hk/en/models/seedance-2-5/) | Volcengine Ark | 720p | API list | ¥3.00 | ¥9.00 | verified · review | 2026-12-23 | [Source](https://ark.volcengine.com/region:cn-beijing/docs/model-pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Volcengine Ark | 1080p | API list | ¥18.70 | ¥56.10 | verified · review | 2026-12-23 | [Source](https://ark.volcengine.com/region:cn-beijing/docs/model-pricing) |
| [Seedance 2.6](https://take.hk/en/models/seedance-2-6/) | Volcengine Ark | 720p | API list | ¥7.55 | ¥22.65 | verified · review | 2026-12-23 | [Source](https://ark.volcengine.com/region:cn-beijing/docs/model-pricing) |
| [Seedance](https://take.hk/en/models/seedance-2-5/) | Bihui Liuguang | 720p | API list | verifying | verifying | unverified · expired | verifying | [Source](https://aiproducthub.cn/sites/ai-video-bokecc.html) |
| [Wan 3.0](https://take.hk/en/models/wan/) | LibTV | — | API list | verifying | verifying | pending · fresh | verifying | [Source](https://www.liblib.art/viphome) |
| [Wan 3.0](https://take.hk/en/models/wan/) | Aliyun Bailian (Official API) | — | Subscription derived | verifying | verifying | unverified · review | verifying | [Source](https://help.aliyun.com/en/model-studio/wan3-video-generation-api-reference) |
| [Wan 标准版](https://take.hk/en/models/wan/) | Aliyun Bailian | 1080p | API list | ¥5.00 | ¥15.00 | verified · fresh | 2026-12-29 | [Source](https://help.aliyun.com/zh/model-studio/model-pricing) |
| [Wan 标准版](https://take.hk/en/models/wan/) | Aliyun Bailian | 720p | API list | ¥3.00 | ¥9.00 | verified · fresh | 2026-12-29 | [Source](https://help.aliyun.com/zh/model-studio/model-pricing) |
| [Wan 标准版](https://take.hk/en/models/wan/) | LibTV | — | API list | verifying | verifying | pending · fresh | verifying | [Source](https://www.liblib.art/viphome) |
| [Wan 标准版](https://take.hk/en/models/wan/) | Xiaoyunque | 720p | API list | — | — | verified · expired | 2026-12-10 | [Source](https://www.xiaoyunque.com/pricing) |

</details>

### CNY Pool Recheck Note (2026-12-19)

A 2026-12-19 recheck refreshed 9 CNY rows, now in this snapshot with a
fresh `verified_date`: HappyWan via Aliyun Bailian ¥0.60/s (720p) and
¥1.20/s (1080p); MiniMax H3 via MiniMax Official API (CN) ¥0.50/s (768p)
and ¥0.80/s (2K); MiniMax H3 Max (CN) ¥0.50/s (768p); MiniMax Hailuo-2.3
(CN) ¥3.50 per 6s 1080p clip (per-clip billing, no 5s/15s extrapolation);
MiniMax H3 via Aliyun Bailian ¥0.50/s (768p) and ¥0.80/s (2K); Seedance 2.5
via Jimeng (CN) ¥0.16/s kept as a "starting at" / membership-tier
reference with no per-clip figure. Xiaoyunque promotional rates have
expired and stay `expired`. Before the refresh these rows were `expired`
and showed no figure. See
[`METHODOLOGY.md`](./METHODOLOGY.md) §6.

---

## 5. Quick Start: Open Cost Solver & Public API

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

## 6. Verification & Local Development

```bash
npm test          # run pricing-core & sync validation tests (Node >= 20, zero deps)
npm run check     # verify README.md & CSV match committed data/*.json
npm run sync      # pull fresh snapshot from https://take.hk/api/pricing & regenerate
```

---

## 7. Ecosystem & Citation

- **TAKE.HK (Main Hub — English)**: [https://take.hk/en/](https://take.hk/en/) · **中文**: [https://take.hk/zh/](https://take.hk/zh/)
- **TAKE123 Live Compare**: [https://take.hk/en/take123/](https://take.hk/en/take123/)
- **TakeSet Node Canvas (BYOK)**: [https://set.take.hk/](https://set.take.hk/)
- **AI Filmmaking Academy (36 Lessons)**: [https://take.hk/en/academy/course/](https://take.hk/en/academy/course/)
- **LLM & Agent Reference**: [https://take.hk/llms.txt](https://take.hk/llms.txt) · [https://take.hk/llms-full.txt](https://take.hk/llms-full.txt)

If you use this dataset in articles, benchmarks, or research, please cite via [`CITATION.cff`](./CITATION.cff) and link back to the relevant model page on `https://take.hk/en/models/`.

---

*Licensed under the [MIT License](./LICENSE). Independent benchmark maintained by TAKE.HK — sorting is strictly by verified price and independent of commercial arrangements.*
