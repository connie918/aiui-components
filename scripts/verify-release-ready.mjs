import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const projectDirectory = resolve(import.meta.dirname, "..");
const registrySource = await readFile(resolve(projectDirectory, "src/registry.js"), "utf8");
const pendingCount = [...registrySource.matchAll(/releaseStatus: "review-pending"/g)].length;

if (pendingCount > 0) {
  throw new Error(
    `Release blocked: ${pendingCount} user-supplied implementations still need source and redistribution-license review.`,
  );
}

process.stdout.write("Release-ready: no review-pending implementations remain.\n");
