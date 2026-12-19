# Methodology — `pricing-core/v1`

This benchmark mirrors the exact, auditable pricing methodology used on **[TAKE.HK / TAKE123](https://take.hk/en/take123/)** and in the live cost board inside **[TakeSet](https://set.take.hk/)**.

The complete runtime implementation is open-sourced verbatim in [`src/pricing-core.js`](./src/pricing-core.js) and verified by automated unit tests in [`tests/pricing-core.test.js`](./tests/pricing-core.test.js).

---

## 1. Core Integrity Rules

1. **Dual-Source Verification Only**
   - Every priced row must have `status: "verified"` backed by a dated official pricing source (`source_url` + `verified_date`).
   - Rows marked `unverified`, `conflict`, or `pending` are **never** assigned a computed price or lowest-price badge. When sources disagree (e.g., conflicting credit burn rates or unannounced tiers), the row is frozen (`verifying`) rather than guessed.

2. **Strict Currency Pool Separation (`USD` vs `CNY`)**
   - USD and CNY rows are compared strictly inside their own currency pool and **never converted across FX rates**.
   - Cross-border payment fees, regional pricing tiers, and exchange-rate drift make naive FX conversion misleading for working filmmakers.

3. **Strict Meter & Billing Basis Separation**
   - `api` (direct pay-as-you-go per-second list price), `sub` (subscription credit-pack derived price), and `floor` (marketing "starting from" reference price) are never conflated inside a single lowest-price judgement.
   - **Monthly vs. Annual**: Annual-equivalent monthly rates (`annual_monthly_price`, annual-named plans, or `billing_basis: "annual_derived"`) never enter the default monthly pool. Annual comparisons live in a separately labelled pool and account for 12× upfront cash outlay.
   - `starting_at: true`, `floor`, `recheck: true`, and non-standard `variant` rows never receive a "lowest" label.

4. **7-Day Freshness Enforcement**
   - `fresh`: verified `0–3` days ago (eligible for range & lowest).
   - `review`: verified `4–7` days ago (marked for re-check, still eligible).
   - `expired`: verified `>7` days ago or missing `verified_date` (**excluded** from benchmark ranges and lowest-price judgements until re-verified).

5. **Exact Resolution Matching**
   - Prices are compared only within matching resolutions (`tkResMatch`, e.g., `1080p` vs `1080p`, or `720p/1080p` matching `1080p`). A cheaper `720p` or `480p` tier never wins a `1080p` pool.

---

## 2. Per-Clip Formula

### API / Per-Second Rows
$$\text{clip\_price}(\text{dur}) = \text{per\_second} \times \text{dur}$$

### Subscription Credit-Pack Rows
$$\text{credits\_needed}(\text{dur}) = \text{credits\_per\_5s} \times \frac{\text{dur}}{5}$$

$$\text{clip\_price}(\text{dur}) = \text{credits\_needed}(\text{dur}) \times \frac{\text{plan\_price}}{\text{credits\_month}}$$

---

## 3. Real-Cost Solver (`tkCostSolve`)

Real AI filmmaking rarely achieves a 100% keeper rate, and subscription credits must be bought in whole seats/packs. `tkCostSolve(row, { dur, target, waste, billing })` keeps **four quantities strictly separate**:

1. **Consumption (`generations`, `consumption_credits` / `consumption_seconds`)**:
   $$\text{generations} = \left\lceil \frac{\text{target}}{1 - \text{waste}} \right\rceil, \quad \text{waste} \in [0, 0.99]$$
2. **Minimum Purchase (`minimum_purchase`)**: Whole subscription packs/seats required to run all generations within a single month (`ceil(need / credits_month)`), plus `credits_leftover`. For API meters, minimum top-up thresholds are explicitly listed under `excludes: ["api_minimum_topup"]` rather than invented.
3. **Cash Paid (`cash_paid`)**: Actual upfront cash outlay (`packs × monthly_price` for monthly; `packs × annual_monthly_price × 12` for annual).
4. **Effective Cost Per Usable Clip (`effective_per_usable`)**:
   $$\text{effective\_per\_usable} = \frac{\text{cash\_paid}}{\text{target}}$$

Taxes, payment processor fees, and credit expiration policies are explicitly reported in `excludes` and never fabricated.

---

## 4. Reporting Corrections or Price Changes

Found a stale tier or official price update?
- Open an issue in this repository with the official pricing URL and screenshot/date, or
- Browse the live change log at **[take.hk/en/take123/changelog/](https://take.hk/en/take123/changelog/)**.

---

## 5. Display Rules & Limits

- Only `status=verified` rows show a price. Rows still being checked
  (`unverified` / `conflict` / `pending`) read **verifying** and carry no figure.
- A verified row shows "—" instead of a figure when the price is a
  starting-at/floor figure, is flagged for recheck, has no stated resolution,
  or was last checked more than 7 days ago (`expired` figures never enter a
  lowest judgement or a range).
- Subscription-derived figures assume the month's credits are fully used and
  exclude retries, failed generations, taxes, payment fees and unused-credit
  waste; your real cost per usable clip will be higher (see `tkCostSolve`).
- Prices change often. The checked date and source link on each row are the
  authority; confirm on the vendor's page before buying.
- Take compares third-party platform prices and does not sell generation
  credits. Some outbound links on take.hk are affiliate links; prices,
  ordering and inclusion criteria are independent of any commercial
  arrangement.

## 6. CNY Pool Recheck Note (2026-12-19)

A recheck of the CNY pool on 2026-12-19 refreshed **9 rows**, now carried in
the synced snapshot with `verified_date: 2026-12-19` (`fresh`):

- HappyWan via Aliyun Bailian: ¥0.60/s (720p), ¥1.20/s (1080p)
- MiniMax H3 via MiniMax Official API (CN): ¥0.50/s (768p), ¥0.80/s (2K)
- MiniMax H3 Max via MiniMax Official API (CN): ¥0.50/s (768p)
- MiniMax Hailuo-2.3 via MiniMax Official API (CN): ¥3.50 per 6s 1080p clip
  (per-clip billing, not per-second; no 5s/15s figure is extrapolated)
- MiniMax H3 via Aliyun Bailian: ¥0.50/s (768p), ¥0.80/s (2K)
- Seedance 2.5 via Jimeng (CN): ¥0.16/s, kept as a "starting at" /
  membership-tier figure (reference only, never a lowest-price judgement,
  no per-clip figure)

The Xiaoyunque promotional rates have expired and stay `expired` with no
figure. Before this refresh the 9 rows were `expired` (last checked
2026-12-10/11) and showed no per-clip figure; they only became citable as
verified once the main-site registry update landed and the daily sync picked
up the fresh `verified_date`.

## 7. Citation

Cite as: "Take (take.hk), TAKE123, checked <verified_date>" — keep the
currency and the spec (e.g. 15s 1080p per clip), and link the model page,
e.g. https://take.hk/en/models/kling-4-0/ .
