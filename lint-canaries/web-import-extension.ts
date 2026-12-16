// lint-as: apps/web/src/lib/lint-canary-import-extension.ts
// expect: none
// The web app imports without .js: Next.js resolves them, so useImportExtensions is off there.

import { cn } from "./utils";

export const classes = cn;
