// lint-as: packages/engine/src/lint-canary-clean.ts
// expect: none
// A pure engine module that follows every rule: catches a rule that became too broad.

import { roundRobin } from "./round-robin.js";

export const pairings = roundRobin;

export const pick = (count: number, seed: number): number => Math.abs(seed) % count;
