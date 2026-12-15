// lint-as: apps/api/src/lint-canary-non-null.ts
// expect: lint/style/noNonNullAssertion
// Rule: no non-null assertion, anywhere in the repo.

export const first = (names: string[]): string => names[0]!;
