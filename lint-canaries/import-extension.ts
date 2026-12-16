// lint-as: packages/engine/src/lint-canary-import-extension.ts
// expect: lint/correctness/useImportExtensions
// Rule: relative imports end in .js (outside apps/web).

import { roundRobin } from "./round-robin";

export const pairings = roundRobin;
