// Checks that every lint rule the project relies on still fires.
//
// A lint run that passes proves nothing if the rules are off: on October 20, 2026 a Biome config
// migration set `preset: none` and silently disabled the recommended rules. Each file in
// `lint-canaries/` breaks one rule on purpose. This script copies it to the path given by its
// `// lint-as:` header (so path-based overrides apply), runs Biome, compares the diagnostics with
// its `// expect:` header, then deletes the copies.

import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const canaryDir = join(root, "lint-canaries");

const header = (source, name, file) => {
  const match = source.match(new RegExp(`^// ${name}: (.+)$`, "m"));
  if (!match) throw new Error(`${file}: missing "// ${name}:" header`);
  return match[1].trim();
};

const canaries = readdirSync(canaryDir)
  .filter((file) => file.endsWith(".ts"))
  .sort()
  .map((file) => {
    const source = readFileSync(join(canaryDir, file), "utf8");
    const expect = header(source, "expect", file);
    return {
      file,
      source,
      target: header(source, "lint-as", file),
      expected: expect === "none" ? [] : expect.split(",").map((rule) => rule.trim()),
    };
  });

if (canaries.length === 0) throw new Error("No canary found in lint-canaries/");

const written = [];
const cleanUp = () => {
  for (const path of written) rmSync(path, { force: true });
};
for (const [signal, code] of [
  ["SIGINT", 130],
  ["SIGTERM", 143],
]) {
  process.on(signal, () => {
    cleanUp();
    process.exit(code);
  });
}

let report;
try {
  for (const canary of canaries) {
    const path = join(root, canary.target);
    if (existsSync(path)) throw new Error(`${canary.file}: ${canary.target} already exists`);
    writeFileSync(path, canary.source);
    written.push(path);
  }

  const biome = spawnSync(
    join(root, "node_modules", ".bin", "biome"),
    ["lint", "--reporter=json", "--max-diagnostics=none", ...written],
    { cwd: root, encoding: "utf8" },
  );
  try {
    report = JSON.parse(biome.stdout);
  } catch {
    throw new Error(`Biome did not return a JSON report:\n${biome.stdout}${biome.stderr}`);
  }
} finally {
  cleanUp();
}

const found = new Map(canaries.map((canary) => [canary.target, []]));
for (const diagnostic of report.diagnostics) {
  const path = diagnostic.location?.path;
  const target = path && relative(root, resolve(root, path));
  found.get(target)?.push(diagnostic.category);
}

let failures = 0;
for (const canary of canaries) {
  const actual = [...new Set(found.get(canary.target))].sort();
  const expected = [...canary.expected].sort();
  const ok = actual.join() === expected.join();
  if (!ok) failures += 1;
  const show = (rules) => (rules.length ? rules.join(", ") : "nothing");
  console.log(`${ok ? "ok  " : "FAIL"} ${canary.file}: expected ${show(expected)}`);
  if (!ok) console.log(`     got ${show(actual)}`);
}

if (failures > 0) {
  console.error(
    `\n${failures} lint canar${failures > 1 ? "ies" : "y"} failed: a rule is off or too broad.`,
  );
  process.exit(1);
}
console.log(`\nAll ${canaries.length} lint canaries behave as expected.`);
