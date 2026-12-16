// lint-as: packages/engine/src/lint-canary-dependency.ts
// expect: lint/style/noRestrictedImports
// Rule: the engine has no runtime dependency.

import fc from "fast-check";

export const teamName = fc.string();
