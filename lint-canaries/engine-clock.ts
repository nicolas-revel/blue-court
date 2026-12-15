// lint-as: packages/engine/src/lint-canary-clock.ts
// expect: plugin
// Rule: biome-plugins/deterministic-engine.grit (no clock in the engine).

export const startedAt = (): number => Date.now();
