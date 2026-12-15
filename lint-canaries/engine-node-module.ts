// lint-as: packages/engine/src/lint-canary-node-module.ts
// expect: lint/correctness/noNodejsModules, lint/style/noRestrictedImports
// Rules: no Node.js builtin in the engine, and no import that is not a relative engine module.

import { randomUUID } from "node:crypto";

export const newId = (): string => randomUUID();
