import { mkdirSync, writeFileSync } from "node:fs";
const officeOut = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const officeLine = "My office chair has outlasted 4 managers in 5 years. At this point, I report to the chair.";
mkdirSync(officeOut, { recursive: true });
writeFileSync(`${officeOut}/entry.txt`, officeLine + "\n");
