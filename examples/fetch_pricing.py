#!/usr/bin/env python3
"""Minimal zero-dependency Python client for TAKE.HK's public AI video pricing API."""
import json
import urllib.request

MODELS_URL = "https://take.hk/api/models"
PRICING_URL = "https://take.hk/api/pricing"


def fetch_json(url: str) -> dict:
    req = urllib.request.Request(url, headers={"User-Agent": "take-hk-pricing-example/1.0"})
    with urllib.request.urlopen(req, timeout=15) as resp:
        return json.loads(resp.read().decode("utf-8"))


def main() -> None:
    models = fetch_json(MODELS_URL)
    print(f"TAKE.HK AI Video Models (updated {models.get('updated')}):\n")
    for m in models.get("models", []):
        usd = (
            f"${m['usd_min']:.2f}-${m['usd_max']:.2f}"
            if m.get("usd_min") is not None
            else "verifying"
        )
        cny = (
            f"¥{m['cny_min']:.2f}-¥{m['cny_max']:.2f}"
            if m.get("cny_min") is not None
            else "verifying"
        )
        print(f"- {m['name']:15s} ({m['spec']:9s}) | USD: {usd:14s} | CNY: {cny:14s} | {m['url_en']}")


if __name__ == "__main__":
    main()
