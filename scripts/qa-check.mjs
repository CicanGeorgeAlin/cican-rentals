import { readFileSync } from "node:fs";
import vm from "node:vm";
import assert from "node:assert/strict";

const html = readFileSync("index.html", "utf8");
const inlineScripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)].map(m => m[1]);
assert.ok(inlineScripts.length > 0, "Expected at least one inline script");
for (let index = 0; index < inlineScripts.length; index += 1) {
  new vm.Script(inlineScripts[index], { filename: "index.html:inline-script-" + (index + 1) });
}
const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m => m[1]);
const duplicates = ids.filter((id, i) => ids.indexOf(id) !== i);
assert.deepEqual([...new Set(duplicates)], [], "HTML contains duplicate id attributes");
const labelTargets = [...html.matchAll(/<label\b[^>]*\bfor=["']([^"']+)["']/gi)].map(m => m[1]);
for (const target of labelTargets) {
  assert.ok(ids.includes(target), "Label references missing control id: " + target);
}
for (const requiredText of [
  "LIVE PARTNER INVENTORY NOT CONNECTED",
  "Prepare Search",
  "Privacy",
  "Terms",
  "prefers-reduced-motion"
]) {
  assert.ok(html.includes(requiredText), "Expected website content missing: " + requiredText);
}
console.log("Static QA passed: " + inlineScripts.length + " inline script(s) parse; " + ids.length + " IDs are unique; " + labelTargets.length + " labels reference existing IDs.");
