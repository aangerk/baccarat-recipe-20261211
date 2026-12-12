// Baccarat Rouge 540 — Home Recipe (inspired-by DIY blend).
// Deterministic: writes the same entry text to /output/entry.txt on every run.
// Node 22 standard library only; no network, no randomness, no clock.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Baccarat Rouge 540 — Home Recipe (inspired-by, not the commercial formula)

CONCENTRATE, ~5 mL (100 drops; 1 drop = 0.05 mL). Source all oils from a perfumery supplier (Perfumer's Apprentice, Pell Wall or Hermitage Oils).
BASE — blend first: ambroxan 10% 16 drops, cedarwood Atlas 10, fir balsam absolute 10, sugar-cane absolute 12, oakmoss absolute 10% 8.
HEART: amberwood (Cedramber) 12, ambergris tincture 3% 12 (vegan swap: ambrette-seed absolute).
TOP: saffron absolute 4, jasmine absolute 16.
METHOD: drip base into an amber glass bottle, add heart, then top; swirl and rest 24 h. Add 20 mL perfumer's alcohol (25 mL total = 20% EDP). Macerate 4 weeks (6 is better) in a cool dark place, shaking weekly. Chill 48 h, filter if hazy, rest 2 days.
WEAR & STORE: patch-test on the inner arm first; 2-3 sprays on pulse points, never rub. Keep in amber glass, cool and dark; use within 12 months. Done when the saffron edge softens and the amberwood-ambroxan base smells round, sweet and woody.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
