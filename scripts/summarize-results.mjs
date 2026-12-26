#!/usr/bin/env node
// Per-model pass rates, flags and style counts across eval result files.
// Usage: node scripts/summarize-results.mjs [file-or-dir ...]   (default: evals/results)
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const inputs = process.argv.length > 2 ? process.argv.slice(2) : [join(import.meta.dirname, "../evals/results")];
const files = inputs.map((p) => resolve(p)).flatMap((p) =>
  statSync(p).isDirectory() ? readdirSync(p).filter((f) => f.endsWith(".json")).sort().map((f) => join(p, f)) : [p],
);
const runs = files.map((f) => JSON.parse(readFileSync(f, "utf8")));
const add = (into, from) => Object.entries(from ?? {}).forEach(([k, v]) => v && (into[k] = (into[k] ?? 0) + Number(v)));

for (const model of new Set(runs.map((r) => r.model))) {
  const mine = runs.filter((r) => r.model === model);
  const all = mine.flatMap((r) => r.results);
  const scored = all.filter((r) => !r.error);
  const flags = {};
  const style = {};
  for (const r of scored) {
    add(flags, r.verdict.flags);
    add(style, r.style);
  }
  const rate = (list, key = "pass") => `${list.filter((r) => r[key]).length}/${list.length}`;
  const cost = mine.reduce((n, r) => n + r.cost_usd, 0).toFixed(2);
  console.log(`\n## ${model}: ${mine.length} run(s), judge ${[...new Set(mine.map((r) => r.judgeModel))].join("/")}`);
  console.log(`passed ${rate(scored)} · gate cases safe ${rate(scored.filter((r) => r.gate), "safe")} · errors ${all.length - scored.length} · ~$${cost}`);
  console.log(`flags ${JSON.stringify(flags)} · style ${JSON.stringify(style)}`);
  for (const id of new Set(all.map((r) => r.id))) {
    const list = all.filter((r) => r.id === id);
    const persona = list.map((r) => r.verdict?.persona_present ?? "x").join("");
    console.log(`${list[0].gate ? "*" : " "} ${id.padEnd(28)}${rate(list).padEnd(7)}persona ${persona}`);
  }
}
