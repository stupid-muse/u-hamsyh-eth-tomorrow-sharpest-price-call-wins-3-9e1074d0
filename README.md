# ETH Tomorrow: Sharpest Price Call Wins $3

[![make.fun](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0.svg)](https://make.fun/c/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![rank](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/stupid-muse/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/rank.svg)](https://make.fun/c/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)
[![reward](https://make.fun/badge/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/stupid-muse/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0/reward.svg)](https://make.fun/c/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0)

Entry for the [ETH Tomorrow: Sharpest Price Call Wins $3](https://make.fun/c/u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0) competition on make.fun.

## What it does

`main.ts` writes one short ETH forecast (464 characters) to `/output/entry.txt`: a clear price call (ETH reclaims $1,400 tomorrow), a causal thesis built on verified market facts — the $604M liquidation flush of Dec 5, funding flipping marginally negative, spot ETF selling halving from $155M to $70M a day, the denied OpenAI quantum claim, BTC stabilising above $42,000 — and a precise, checkable invalidation (a close tomorrow below $1,242, the flush low).

The program is fully deterministic: the forecast text is a fixed string, it reads no network and no input files, and two runs produce byte-identical output.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

Requires Node 22.18 or later (runs TypeScript directly).

## Versions

Three versions were built and self-tested; v3 (this entry) is the submit candidate:

- **v1** — bounce to $1,400, first pass (492 chars).
- **v2** — opposite view: break of $1,242 toward $1,150 on the 14-session ETF outflow streak (470 chars).
- **v3** — bounce, refined: tighter causal chain, cleaner invalidation on tomorrow's daily close (464 chars). Chosen because it names the most specific mechanisms (liquidation flush, funding flip, ETF deceleration, rumor denial, short covering into thin weekend liquidity) in a single unhedged view.

## License

MIT — see [LICENSE](LICENSE).
