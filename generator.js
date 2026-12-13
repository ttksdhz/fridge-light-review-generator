// Fridge Light at 3 A.M. — one-line generator
//
// Prints one line spoken by the fridge light at 3 a.m. while somebody stands
// at the open door eating a specific leftover. Every line:
//   - names the leftover concretely
//   - gives the excuse made in the moment
//   - names who gets blamed at breakfast
//   - turns on its last clause
// Lines are built from combinatorial templates and are at most 160 chars.
//
// Usage:
//   node generator.js        one random line
//   node generator.js 42     the reproducible line for seed 42
//   node generator.js 42 5   five lines for seed 42

function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const LEFTOVERS = [
  "mystery Tupperware",
  "cold pizza slice",
  "half a burrito",
  "leftover lo mein",
  "birthday cake slice",
  "last chicken wing",
  "stale donut",
  "pickles straight from the jar",
];

const EXCUSES = [
  "just checking for spoilage",
  "just one bite",
  "couldn't sleep",
  "taste-testing for safety",
  "it called my name",
  "midnight research",
];

const BLAMED = [
  "your roommate",
  "your partner",
  "your brother",
  "the dog",
  "your sister",
  "your cat",
];

const TURNS = [
  "the leftovers are now witnesses",
  "the light never forgets",
  "I saw everything and I stay lit",
  "breakfast will ask questions",
  "the fridge remembers",
  "I glow, I know",
];

// Shortest turn, used as a fallback so no line ever exceeds 160 characters.
const SHORTEST_TURN = "the fridge remembers";

function pick(rng, arr) {
  return arr[Math.floor(rng() * arr.length)];
}

function buildLine(leftover, excuse, blamed, turn) {
  return (
    '3 a.m. \u2014 I saw you eat ' +
    leftover +
    ', "' +
    excuse +
    '", while ' +
    blamed +
    ' gets blamed at breakfast; and ' +
    turn +
    '.'
  );
}

function makeLine(rng) {
  const leftover = pick(rng, LEFTOVERS);
  const excuse = pick(rng, EXCUSES);
  const blamed = pick(rng, BLAMED);
  const turn = pick(rng, TURNS);
  let line = buildLine(leftover, excuse, blamed, turn);
  if (line.length > 160) {
    // Fall back to the shortest turn; the longest possible combination
    // then stays under the limit.
    line = buildLine(leftover, excuse, blamed, SHORTEST_TURN);
  }
  return line;
}

function generate(seed) {
  return makeLine(mulberry32(seed));
}

function generateLines(seed, count) {
  const rng = mulberry32(seed);
  const lines = [];
  for (let i = 0; i < count; i++) {
    lines.push(makeLine(rng));
  }
  return lines;
}

if (require.main === module) {
  const seedArg = process.argv[2];
  const countArg = process.argv[3];
  const seed =
    seedArg === undefined
      ? (Math.random() * 0xffffffff) >>> 0
      : parseInt(seedArg, 10) >>> 0;
  const count = countArg === undefined ? 1 : Math.max(1, parseInt(countArg, 10));
  for (const line of generateLines(seed, count)) {
    console.log(line);
  }
}

module.exports = { mulberry32, makeLine, generate, generateLines };
