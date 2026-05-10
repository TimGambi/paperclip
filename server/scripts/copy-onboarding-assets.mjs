import { cpSync, existsSync, mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const serverRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.join(serverRoot, "src", "onboarding-assets");
const targetDir = path.join(serverRoot, "dist", "onboarding-assets");

mkdirSync(targetDir, { recursive: true });

if (existsSync(sourceDir)) {
  cpSync(sourceDir, targetDir, { recursive: true });
}
