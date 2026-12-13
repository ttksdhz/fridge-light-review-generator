// One-line review generator: "Your Fridge Light Saw Everything at 3 A.M."
// Seeded and deterministic. Every output is at most 160 characters.
// 4 templates x word banks (8 leftovers, 6 excuses, 6 blamed, 8 twists).
// Draw order per generation: template -> leftover -> excuse -> blamed -> twist.
// Seed 4341 draws template 1 with "dumplings", "saving them from going bad",
// "dog" and "empty plate confessed for me", reproducing the selected line.

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const LEFTOVERS = [
  "dumplings",
  "cold dumplings",
  "cold pizza",
  "leftover noodles",
  "leftover birthday cake",
  "last slice of pie",
  "midnight ice cream",
  "leftover fried chicken",
];
const EXCUSES = [
  "saving them from going bad",
  "checking them for spoilage",
  "only smelling it",
  "taste-testing for safety",
  "sleepwalking",
  "making sure it was still good",
];
const BLAMED = ["dog", "cat", "brother", "roommate", "sister", "the neighbours"];
const TWISTS = [
  "empty plate confessed for me",
  "dumplings told on me twice",
  "crumbs led straight to my bed",
  "chopsticks were still in my hand",
  "cream on my chin gave me away",
  "fridge light took a photo",
  "leftovers filed a complaint",
  "milk saw everything",
];

const TEMPLATES = [
  ({ leftover, excuse, blamed, twist }) =>
    `At 3 a.m. the fridge light caught me finishing the ${leftover} — I said I was '${excuse},' blamed the ${blamed}, and the ${twist}.`,
  ({ leftover, excuse, blamed, twist }) =>
    `At 3 a.m. the fridge light caught me eating the ${leftover} straight from the container — I said I was '${excuse},' blamed the ${blamed}, and the ${twist}.`,
  ({ leftover, excuse, blamed, twist }) =>
    `The fridge light saw me at 3 a.m. with the ${leftover} — I said I was '${excuse},' blamed the ${blamed}, and the ${twist}.`,
  ({ leftover, excuse, blamed, twist }) =>
    `At 3 a.m. the fridge light caught me and the ${leftover} mid-bite — I said I was '${excuse},' blamed the ${blamed}, and the ${twist}.`,
];

function generateRaw(seed) {
  const rng = mulberry32(seed);
  const pick = (arr) => arr[Math.floor(rng() * arr.length)];
  const template = TEMPLATES[Math.floor(rng() * TEMPLATES.length)];
  const leftover = pick(LEFTOVERS);
  const excuse = pick(EXCUSES);
  const blamed = pick(BLAMED);
  const twist = pick(TWISTS);
  return { line: template({ leftover, excuse, blamed, twist }), templateIndex: TEMPLATES.indexOf(template) };
}

// Retry with seed+1 until the line fits the 160-character limit (max 100 tries).
function generateLine(seed) {
  for (let attempt = 0; attempt < 100; attempt++) {
    const { line } = generateRaw(seed + attempt);
    if (line.length <= 160) return line;
  }
  throw new Error("no line within 160 characters");
}

if (require.main === module) {
  const args = process.argv.slice(2);
  if (args[0] === "--batch") {
    const n = parseInt(args[1] || "40", 10);
    const seen = new Set();
    let longest = 0;
    for (let s = 1; s <= n; s++) {
      const line = generateLine(s);
      seen.add(line);
      if (line.length > longest) longest = line.length;
      console.log(`[seed ${s}] ${line} (${line.length} chars)`);
    }
    console.log(`unique: ${seen.size}/${n}, longest: ${longest} chars`);
  } else if (args[0] === "--find") {
    // Find seeds whose first draw reproduces the given line exactly.
    const target = args.slice(1).join(" ");
    const found = [];
    for (let s = 1; s <= 30000 && found.length < 5; s++) {
      if (generateRaw(s).line === target) found.push(s);
    }
    console.log(found.length ? "seeds: " + found.join(", ") : "no seed found in 1..30000");
  } else {
    const seed = parseInt(args[0] || "1", 10);
    console.log(generateLine(seed));
  }
}

module.exports = { generateLine, generateRaw, TEMPLATES, LEFTOVERS, EXCUSES, BLAMED, TWISTS, mulberry32 };
