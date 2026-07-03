import test from "node:test";
import assert from "node:assert/strict";
import { assertReadOnlyQuery, cleanQuery } from "../query.js";

test("cleans Markdown fences and a trailing semicolon", () => {
  assert.equal(cleanQuery("```js\ndb.vendors.find({});\n```"), "db.vendors.find({})");
});

test("accepts read-only queries for known collections", () => {
  assert.equal(assertReadOnlyQuery("db.devices.find({ status: 'available' })"), "db.devices.find({ status: 'available' })");
});

test("rejects write operations", () => {
  assert.throws(() => assertReadOnlyQuery("db.vendors.deleteMany({})"), /read-only/);
});

test("rejects unknown collections", () => {
  assert.throws(() => assertReadOnlyQuery("db.secrets.find({})"), /outside/);
});
