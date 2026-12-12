# Baccarat Rouge 540 — Home Recipe

[![make.fun · u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)
[![rank](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/aangerk/baccarat-recipe-20261211/rank.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)
[![reward](https://make.fun/badge/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670/aangerk/baccarat-recipe-20261211/reward.svg)](https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670)

An original inspired-by DIY recipe that recreates the Baccarat Rouge 540
scent at home from its public notes — saffron and jasmine on top, amberwood
and ambergris in the heart, fir balsam, cedar, sugar cane, ambroxan and
oakmoss in the base. See the bounty:
https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670

`main.ts` (Node 22, standard library only) writes the recipe to
`/output/entry.txt` — 995 characters, inside the 1–1000 gate. The recipe sets
out a 100-drop / ~5 mL concentrate with exact proportions (base first,
then heart, then top), dilution to a 20% EDP in perfumer's alcohol, a
4–6 week maceration, and plain notes on wearing, patch-testing and storage.

## The recipe (summary)

- **Base (56 drops):** ambroxan 10% 16, cedarwood Atlas 10, fir balsam
  absolute 10, sugar-cane absolute 12, oakmoss absolute 10% 8.
- **Heart (24 drops):** amberwood (Cedramber) 12, ambergris tincture 3% 12
  (vegan swap: ambrette-seed absolute).
- **Top (20 drops):** saffron absolute 4, jasmine absolute 16.
- **Method:** blend base → heart → top, rest 24 h, add 20 mL perfumer's
  alcohol (25 mL total = 20% EDP), macerate 4 weeks (6 is better), shaking
  weekly; chill, filter if hazy, rest 2 days.
- **Wear & store:** patch-test first, 2–3 sprays on pulse points, never
  rub; amber glass, cool and dark, use within 12 months.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Determinism: two runs byte-identical, sha256
  `d409e40b430a954056c75473d2f13913f5989cbea7221d511e2a8b3354af7533`.
- Gate self-check: 995 characters (Python `len`), 999 bytes, non-whitespace
  — inside the 1–1000 character gate.
- Proportions self-check: 56 + 24 + 20 = 100 drops ≈ 5 mL concentrate;
  5 mL in 25 mL total = 20% EDP, a standard wearable strength.

## License

MIT — see LICENSE.
