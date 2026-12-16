// lint-as: packages/engine/src/lint-canary-console.ts
// expect: lint/suspicious/noConsole
// Rule: no console in the engine.

export const trace = (message: string): void => {
  console.log(message);
};
