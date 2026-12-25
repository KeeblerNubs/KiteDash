import { readFile } from "node:fs/promises";

const path = process.argv[2];
if (!path) {
  console.error("Usage: node json-format.mjs <file.json>");
  process.exitCode = 1;
} else {
  try {
    const data = JSON.parse(await readFile(path, "utf8"));
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      throw new Error("Expected a JSON object.");
    }
    process.stdout.write(JSON.stringify(data, null, 2) + "\n");
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
