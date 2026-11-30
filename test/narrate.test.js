import assert from "node:assert/strict";
import test from "node:test";
import { voiceNote } from "../lib/qa.js";
import { speechRequest, synthesize } from "../lib/speak.js";

test("the voice note includes the diagnosis", () => {
  const note = voiceNote(
    { patientName: "Ramesh Kumar" },
    {
      diagnosis: { hi: "Bukhar, viral lag raha hai", en: "Fever, seems viral" },
      medicines: [
        {
          name: "Paracetamol",
          strength: { text: "650 mg" },
          color: { hi: "safed" },
          frequency: { code: "od", hi: "din mein ek baar" },
          duration: { hi: "3 din" },
        },
      ],
    },
  );
  assert.match(note, /Namaste Ramesh ji/);
  assert.match(note, /Bukhar, viral lag raha hai/);
  assert.match(note, /safed goli Paracetamol 650 mg/);
  assert.match(note, /din mein ek baar/);
});

test("Bulbul is asked to speak Hindi and the key stays out of the body", async () => {
  const request = speechRequest("Namaste Ramesh ji. Bukhar hai.", "hi");
  assert.equal(request.model, "bulbul:v4-flash");
  assert.equal(request.language_code, "hi-IN");
  assert.equal(request.speaker, "ritu_hi_medical");
  let seen;
  const audio = await synthesize("Namaste Ramesh ji.", "hi", {
    apiKey: "test-key",
    fetch: async (url, init) => {
      seen = { url, init };
      return {
        ok: true,
        status: 200,
        json: async () => ({ audios: [Buffer.concat([Buffer.from("RIFF"), Buffer.alloc(40)]).toString("base64")] }),
      };
    },
  });
  assert.equal(audio.toString("utf8", 0, 4), "RIFF");
  assert.equal(seen.url, "https://api.sarvam.ai/text-to-speech");
  assert.equal(seen.init.headers["api-subscription-key"], "test-key");
  assert.equal(seen.init.body.includes("test-key"), false);
  assert.match(seen.init.body, /ritu_hi_medical/);
});
