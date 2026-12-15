// lint-as: packages/engine/src/lint-canary-randomness.ts
// expect: plugin
// Rule: biome-plugins/deterministic-engine.grit (no randomness in the engine).

export const pick = (count: number): number => Math.floor(Math.random() * count);
