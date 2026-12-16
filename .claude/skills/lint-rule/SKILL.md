---
name: lint-rule
description: Turn a project convention into an automatically checked rule (Biome, GritQL plugin, test) instead of text in CLAUDE.md. Use whenever a new convention appears or a review flags a recurring mistake.
---

# Encode a convention as a rule

A rule checked by a tool beats a sentence in `CLAUDE.md`: it cannot be forgotten, it blocks CI and it costs no context. `CLAUDE.md` only keeps what no tool can check (intent, vocabulary, process).

## Pick the tool, in this order

1. **Existing Biome rule**: look it up (`npx biome explain <rule>`) and enable it in `biome.json`, with an `overrides` entry if it only applies to one folder.
2. **GritQL plugin** in `biome-plugins/*.grit` for a project-specific forbidden code pattern, wired in `biome.json` (`plugins` or `overrides[].plugins`). The error message says what to do instead.
3. **TypeScript** (`tsconfig.base.json`) for anything about typing.
4. **Test** for an architectural invariant no linter can express.
5. **CLAUDE.md** only if none of the above fits, in one line.

## Steps

1. Add a canary in `lint-canaries/`: a small file that breaks the convention, with a `// lint-as:` header (the path it is linted at, so folder overrides apply; it must not exist) and an `// expect:` header (the diagnostic category, e.g. `lint/suspicious/noConsole`, or `plugin` for a GritQL plugin). If the rule must not apply somewhere (tests, another app), add a canary there that expects `none`.
2. Run `pnpm lint:rules` and check that the new canary is `ok`; temporarily turn the rule off in `biome.json` and check that it fails, then restore it.
3. Check that `pnpm check` passes on the existing code; fix the code if the rule reveals real violations.
4. Remove the now-useless sentence from `CLAUDE.md`, and list the rule in `docs/method.md`.

A rule is only enforced while it fires: the canaries keep each rule tested in CI, so a config change that silently turns rules off fails the build instead of passing it.
