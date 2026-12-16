// lint-as: packages/engine/src/lint-canary-randomness.test.ts
// expect: none
// Engine tests may use randomness and the clock: the engine overrides skip *.test.ts.

export const sample = (): number => Math.random() + Date.now();
