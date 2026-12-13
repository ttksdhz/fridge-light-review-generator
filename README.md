# Fridge Light at 3 A.M.: One-Line Generator

A tiny Node.js program (no dependencies, no network) that prints one line
spoken by the fridge light at 3 a.m., while somebody stands at the open door
eating a specific leftover.

## Run

```sh
node generator.js        # one random line
node generator.js 42     # the reproducible line for seed 42
node generator.js 42 5   # five lines for seed 42
```

## Rules enforced

- Each line is at most 160 characters.
- Each line names the leftover concretely (e.g. mystery Tupperware).
- Each line gives the excuse made in the moment (e.g. "just checking for spoilage").
- Each line names who gets blamed at breakfast (e.g. your roommate).
- Each line turns on its last clause (e.g. the leftovers are now witnesses).
- Lines are built from combinatorial templates (leftovers × excuses × blamed
  persons × turns) picked by a seeded mulberry32 random generator, so any
  seed reproduces the same lines.

## Submission

The entry line for the bounty "Your Fridge Light Saw Everything at 3 A.M."
is in `submission.txt`.
