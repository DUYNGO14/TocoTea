import assert from "node:assert/strict";
import test from "node:test";
import { getSiteOrigin, serializeJsonLd } from "./seo.mjs";

test("canonical URLs require an explicitly configured HTTP origin", () => {
  assert.equal(getSiteOrigin(""), undefined);
  assert.equal(getSiteOrigin("https://tocotea.example/"), "https://tocotea.example");
  assert.throws(() => getSiteOrigin("https://tocotea.example/previews"));
  assert.throws(() => getSiteOrigin("https://user:secret@tocotea.example"));
  assert.throws(() => getSiteOrigin("ftp://tocotea.example"));
});

test("structured data escapes a closing script tag", () => {
  const payload = { name: "</script><script>" };
  const encoded = serializeJsonLd(payload);
  assert.equal(encoded.includes("<"), false);
  assert.deepEqual(JSON.parse(encoded), payload);
});
