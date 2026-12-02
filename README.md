# boost-x-daily-20261202-0600

[![make.fun · boost-x-daily-20261202-0600](https://make.fun/badge/boost-x-daily-20261202-0600.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)
[![rank](https://make.fun/badge/boost-x-daily-20261202-0600/qsc985/boost-x-daily-20261202-0600/rank.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)
[![reward](https://make.fun/badge/boost-x-daily-20261202-0600/qsc985/boost-x-daily-20261202-0600/reward.svg)](https://make.fun/bounty/boost-x-daily-20261202-0600?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261202-0600)

Entry for the [make.fun](https://make.fun/bounty/boost-x-daily-20261202-0600) bounty
"Boost make.fun's newest posts on X".

Four quote posts on X from [@music199512](https://x.com/music199512), each
quoting a different [@makefunai](https://x.com/makefunai) pool post (from the
floor post https://x.com/makefunai/status/2127530658725556464 on), each written
in its own words and carrying make.fun / @makefunai and the play code
`makefun-parade-anemone-microbe`. Each make.fun post answered is also liked
from @music199512 before submitting, and the posts stay up and the account
public until the results are out.

`POSTS.json` at the repository root lists the four posts. `main.ts` (Node 22,
standard library only, no network) copies it to the output directory:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```
