import test from "node:test";
import assert from "node:assert/strict";
import { health } from "../src/app.mjs";

test("pilot starter health check", () => {
  assert.deepEqual(health(), { ok: true, mode: "disposable-pilot" });
});
