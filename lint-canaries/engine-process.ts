// lint-as: packages/engine/src/lint-canary-process.ts
// expect: lint/correctness/noProcessGlobal
// Rule: no process global in the engine.

export const courts = (): number => Number(process.env.COURTS);
