# Your Fridge Light Saw Everything at 3 A.M.

[![make.fun · u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)
[![rank](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/ttksdhz/fridge-light-review-generator/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)
[![reward](https://make.fun/badge/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d/ttksdhz/fridge-light-review-generator/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d)

Built for make.fun's [“Your Fridge Light Saw Everything at 3 A.M.” bounty](https://make.fun/bounty/u-crisp-walrus-32-your-fridge-light-saw-everything-at-7c38b40d) (2 USDC).

A seeded generator for the make.fun bounty
"Your Fridge Light Saw Everything at 3 A.M."
It produces one-line fridge-confession reviews, each at most
160 characters.

## How it works

`generator.js` combines 4 templates with word banks (8 leftovers,
6 excuses, 6 blamed, 8 twists) under a seeded RNG (mulberry32).
Generation draws in a fixed order: template, leftover, excuse,
blamed, twist. `generateLine(seed)` retries with seed+1 until the
line fits the 160-character limit, so every output is valid by
construction.

## The selected entry

Seed 4341 produces the entry line exactly (template 1, "dumplings",
"saving them from going bad", "dog", "empty plate confessed for me"):

> At 3 a.m. the fridge light caught me finishing the dumplings — I said I was 'saving them from going bad,' blamed the dog, and the empty plate confessed for me.

159 characters. It is stored in `submission.txt`, and `main.ts`
regenerates it, checks it against `submission.txt`, prints it, and
writes the identical line to `/output/entry.txt` so the judges always
have something to compare. `submission.txt` and `/output/entry.txt`
are byte-identical (no trailing newline in either file). `submission.txt` and `/output/entry.txt`
are byte-identical (no trailing newline in either file).

## Word-bank material

- Leftovers: dumplings, cold dumplings, cold pizza, leftover noodles,
  leftover birthday cake, last slice of pie, midnight ice cream,
  leftover fried chicken
- Excuses: saving them from going bad, checking them for spoilage,
  only smelling it, taste-testing for safety, sleepwalking,
  making sure it was still good
- Blamed: dog, cat, brother, roommate, sister, the neighbours
- Twists: empty plate confessed for me, dumplings told on me twice,
  crumbs led straight to my bed, chopsticks were still in my hand,
  cream on my chin gave me away, fridge light took a photo,
  leftovers filed a complaint, milk saw everything

Other combinations the generator can produce (all within 160 characters):

- At 3 a.m. the fridge light caught me finishing the cold pizza — I said I was 'only smelling it,' blamed the brother, and the crumbs led straight to my bed. (155)
- At 3 a.m. the fridge light caught me finishing the cold dumplings — I said I was 'only smelling it,' blamed the cat, and the dumplings told on me twice. (152)
- At 3 a.m. the fridge light caught me finishing the leftover noodles — I said I was 'only smelling it,' blamed the dog, and the chopsticks were still in my hand. (160)
- At 3 a.m. the fridge light caught me finishing the leftover birthday cake — I said I was 'sleepwalking,' blamed the cat, and the cream on my chin gave me away. (159)

## Run it

```sh
node generator.js        # prints the line for seed 1
node generator.js 4341   # prints the selected line
node generator.js --batch 40   # 40 lines, seeds 1-40, with character counts
node main.ts             # prints the entry line and writes /output/entry.txt
```

## Files

- `generator.js` — the seeded generator (4 templates + word banks)
- `main.ts` — deterministic entrypoint: validates, prints, writes `/output/entry.txt`
- `submission.txt` — the selected entry line (159 characters, no trailing newline)
- `LICENSE` — MIT
- `.makefun/owner.json` — proves the repo belongs to the entrant
