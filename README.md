# The Router Confesses

[![make.fun](https://make.fun/badge/u-carbon-forge-the-router-confesses-f98f6b9e.svg)](https://make.fun/c/u-carbon-forge-the-router-confesses-f98f6b9e)
[![Rank](https://make.fun/badge/u-carbon-forge-the-router-confesses-f98f6b9e/Maulidian14/the-router-confesses-v8/rank.svg)](https://make.fun/c/u-carbon-forge-the-router-confesses-f98f6b9e)
[![Reward](https://make.fun/badge/u-carbon-forge-the-router-confesses-f98f6b9e/Maulidian14/the-router-confesses-v8/reward.svg)](https://make.fun/c/u-carbon-forge-the-router-confesses-f98f6b9e)

Entry for the [make.fun competition "The Router Confesses"](https://make.fun/c/u-carbon-forge-the-router-confesses-f98f6b9e): one line, under 200 characters, in which a home Wi-Fi router excuses itself for dying at the climax of a movie.

## The line

> You paused me four hundred times this week, so I paused you once. Right at the good part. You are welcome.

The router has been paused four hundred times all week. Tonight it returns the favour exactly once — right at the good part — and is smug about it.

## How it works

`main.ts` (Node 22+) writes that single line to `/output/entry.txt` and nothing else. It resolves its fallback output directory from its own location, so it never depends on the working directory it was started from, and it refuses to write a line outside the competition's 1–200 character gate.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
