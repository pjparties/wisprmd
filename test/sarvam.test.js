import assert from "node:assert/strict";
import test from "node:test";
import { speechKeyterms } from "../lib/meds.js";
import { sarvamFields, transcribeWav } from "../lib/transcribe.js";

test("Sarvam is asked for code-mixed Hindi with medicine keyterms", () => {
  const fields = sarvamFields("hi");
  assert.equal(fields.model, "saaras:v4");
  assert.equal(fields.mode, "codemix");
  assert.equal(fields.language_code, "hi-IN");
  const keyterms = JSON.parse(fields.keyterms);
  assert.ok(keyterms.length <= 50);
  assert.ok(keyterms.includes("dolo"));
  assert.ok(keyterms.includes("crocin"));
  assert.ok(keyterms.includes("telma"));
  assert.ok(keyterms.includes("azee"));
});

test("a recording is posted to Sarvam and the transcript is returned", async () => {
  const wav = Buffer.alloc(9000, 1);
  let seen;
  const text = await transcribeWav(wav, "mr", {
    apiKey: "test-key",
    fetch: async (url, init) => {
      seen = { url, init };
      return {
        ok: true,
        status: 200,
        json: async () => ({ transcript: "  Dolo 650 तीन दिन  " }),
      };
    },
  });
  assert.equal(text, "Dolo 650 तीन दिन");
  assert.equal(seen.url, "https://api.sarvam.ai/speech-to-text");
  assert.equal(seen.init.headers["api-subscription-key"], "test-key");
  const body = seen.init.body.toString("utf8");
  assert.match(body, /saaras:v4/);
  assert.match(body, /codemix/);
  assert.match(body, /mr-IN/);
  assert.match(body, /dolo/);
  assert.equal(body.includes("test-key"), false);
});

test("a missing Sarvam key never calls the network", async () => {
  await assert.rejects(
    () => transcribeWav(Buffer.alloc(9000), "hi", { apiKey: "", fetch: async () => { throw new Error("called"); } }),
    /Sarvam key not set/,
  );
});
