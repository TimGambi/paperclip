import { chmodSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const cliRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const binPath = path.join(cliRoot, "dist", "index.js");

chmodSync(binPath, 0o755);
