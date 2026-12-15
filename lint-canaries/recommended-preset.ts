// lint-as: apps/api/src/lint-canary-recommended.ts
// expect: lint/suspicious/noDebugger
// Rule: any rule of Biome's recommended preset. On October 20, 2026 a config migration set
// `preset: none` and silently turned the whole preset off; this canary makes that visible.

export const pause = (): void => {
  debugger;
};
