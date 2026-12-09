import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const achievementsSrc = fs.readFileSync(
  path.resolve(process.cwd(), "src/hooks/useAchievements.ts"),
  "utf8"
);

test("useAchievements uses ref-backed deduplication for synchronous multi-unlock", () => {
  assert.ok(achievementsSrc.includes("unlockedRef.current.has(id)"));
  assert.ok(achievementsSrc.includes("Array.isArray(parsed)"));
});
