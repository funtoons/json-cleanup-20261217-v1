import { mkdirSync, writeFileSync } from "node:fs";

const entry = `// JSON cleanup: keep the first record per id, sorted by numeric id.
const { readFileSync } = require("node:fs");

// Input is always a valid JSON array; read it whole from stdin (fd 0).
const records = JSON.parse(readFileSync(0, "utf8"));

// One pass: index the first record seen for each id. Later duplicates
// are dropped, so the surviving record keeps all of its fields intact.
// Map keys use SameValueZero, so -0 and 0 count as the same id.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Ids are unique now, so a plain comparison orders them numerically
// (negatives and large safe integers included) without subtraction,
// whose result could lose precision at the safe-integer extremes.
const sortedRecords = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : 1,
);

process.stdout.write(JSON.stringify(sortedRecords));
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
