import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const program = fileURLToPath(new URL("./json-format.mjs", import.meta.url));

test("formats JSON objects and rejects invalid input", async () => {
  const dir = await mkdtemp(join(tmpdir(), "kite-json-"));
  try {
    const file = join(dir, "data.json");
    await writeFile(file, '{"name":"Kite"}');
    const valid = spawnSync(process.execPath, [program, file], { encoding: "utf8" });
    assert.equal(valid.status, 0);
    assert.deepEqual(JSON.parse(valid.stdout), { name: "Kite" });
    await writeFile(file, "[]");
    const invalid = spawnSync(process.execPath, [program, file], { encoding: "utf8" });
    assert.equal(invalid.status, 1);
    assert.match(invalid.stderr, /Expected a JSON object/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
