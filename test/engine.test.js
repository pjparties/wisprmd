import assert from "node:assert/strict";
import test from "node:test";
import { applyUtterance, blockers, chooseMedicine, parseCapture } from "../lib/parse.js";
import { answerQuestion } from "../lib/qa.js";

const FEVER =
  "Fever teen din se, viral lag raha hai. Paracetamol 650 TDS after food five days. Pantop 40 OD before breakfast.";
const BP =
  "Patient Ramesh, umar 58. BP high hai, hypertension. Amlodipine 5 mg, neeli goli, subah ek, khane ke baad. Telmisartan 40 mg, safed goli, raat ko ek, sone se pehle. 30 din.";

test("expands a Hinglish fever visit and leaves Pantop duration missing", () => {
  const result = parseCapture(FEVER);
  assert.equal(result.ok, true);
  assert.equal(result.prescription.diagnosis.en, "Fever, seems viral");
  assert.equal(result.prescription.medicines.length, 2);

  const [para, pantop] = result.prescription.medicines;
  assert.equal(para.name, "Paracetamol");
  assert.equal(para.strength.text, "650 mg");
  assert.equal(para.frequency.code, "tds");
  assert.equal(para.food.code, "after");
  assert.equal(para.duration.days, 5);

  assert.equal(pantop.name, "Pantoprazole");
  assert.equal(pantop.strength.text, "40 mg");
  assert.equal(pantop.frequency.code, "od");
  assert.equal(pantop.food.en, "before breakfast");
  assert.equal(pantop.duration, null);
  assert.ok(result.blockers.some((reason) => reason.includes("duration")));
  assert.match(result.readback, /Paracetamol 650/);
  assert.match(result.readback, /Duration missing/);
});

test("a voice correction fills only the named medicine", () => {
  const parsed = parseCapture(FEVER);
  const corrected = applyUtterance(parsed.prescription, "Pantop ten days");
  const [para, pantop] = corrected.prescription.medicines;
  assert.equal(para.duration.days, 5);
  assert.equal(pantop.duration.days, 10);
  assert.deepEqual(blockers(corrected.prescription), []);
});

test("self-correction changes frequency and does not invent a dose", () => {
  const parsed = parseCapture("Bukhar hai. Paracetamol TDS after food five days.");
  assert.equal(parsed.prescription.medicines[0].strength, null);
  assert.ok(parsed.blockers.some((reason) => reason.includes("dose")));
  const corrected = applyUtterance(parsed.prescription, "no, make it BD");
  assert.equal(corrected.prescription.medicines[0].frequency.code, "bd");
  assert.equal(corrected.prescription.medicines[0].strength, null);
});

test("BP visit keeps both colors, food rules, and the shared 30 days", () => {
  const result = parseCapture(BP);
  const [amlo, telma] = result.prescription.medicines;
  assert.equal(result.prescription.diagnosis.en, "Blood pressure high");
  assert.equal(amlo.name, "Amlodipine");
  assert.equal(amlo.color.code, "blue");
  assert.equal(amlo.color.source, "spoken");
  assert.equal(amlo.food.code, "after");
  assert.equal(amlo.duration.days, 30);
  assert.equal(telma.name, "Telmisartan");
  assert.equal(telma.color.code, "white");
  assert.equal(telma.time.code, "night");
  assert.equal(telma.duration.days, 30);
  assert.deepEqual(result.blockers, []);
});

test("a garbled name asks Pantop or Pentids and does not guess", () => {
  const result = parseCapture("Fever hai. Pento 40 once daily before food five days.");
  const card = result.prescription.medicines.find((medicine) => medicine.ambiguous);
  assert.ok(card);
  assert.deepEqual(
    card.options.map((option) => option.id).sort(),
    ["pantoprazole", "pentids"],
  );
  const chosen = chooseMedicine(result.prescription, card.key, "pantoprazole");
  assert.equal(chosen.prescription.medicines[0].name, "Pantoprazole");
  assert.equal(chosen.prescription.medicines[0].strength.text, "40 mg");
});

test("a Safari mishear of Crocin still becomes paracetamol", () => {
  const result = parseCapture(
    "Patient is feeling a bit feverish I have recommended gross tablets to him",
  );
  assert.equal(result.ok, true);
  assert.equal(result.prescription.diagnosis.en, "Fever, seems viral");
  assert.equal(result.prescription.medicines.length, 1);
  assert.equal(result.prescription.medicines[0].name, "Paracetamol");
  assert.equal(result.prescription.medicines[0].spoken, "crocin");
});

test("common Indian brands resolve to the generic", () => {
  const result = parseCapture(
    "Azee 500 once daily three days. Montek LC at night. Cetzine after food five days. Glycomet 500 BD.",
  );
  const names = result.prescription.medicines.map((medicine) => medicine.name);
  assert.deepEqual(names, ["Azithromycin", "Montelukast", "Levocetirizine", "Cetirizine", "Metformin"]);
});

test("Hindi in Devanagari is not dropped", () => {
  const result = parseCapture("रamesh को बुखार है। क्रोसिन दिन में एक बार।");
  assert.equal(result.ok, true);
  assert.equal(result.prescription.diagnosis.en, "Fever, seems viral");
  assert.equal(result.prescription.medicines[0].name, "Paracetamol");
});

test("a Hindi Dolo line written as English sounds still parses", () => {
  const result = parseCapture("Doho 650, THIHIN DIN, THIN MEE EGWAR");
  assert.equal(result.ok, true);
  const card = result.prescription.medicines[0];
  assert.equal(card.name, "Paracetamol");
  assert.equal(card.spoken, "dolo");
  assert.equal(card.strength.text, "650 mg");
  assert.equal(card.frequency.code, "od");
  assert.equal(card.duration.days, 3);
  assert.deepEqual(result.blockers, []);
});

test("ordinary words are not turned into medicines", () => {
  const result = parseCapture("patient has a fever for three days");
  assert.equal(result.ok, false);
  assert.match(result.prompt, /Dawai ka naam nahi suna/);
});

test("Dolo 650 once a day for three days survives a mishear", () => {
  const result = parseCapture("Dole was 650, 3 days 1 every day.");
  assert.equal(result.ok, true);
  const card = result.prescription.medicines[0];
  assert.equal(card.name, "Paracetamol");
  assert.equal(card.spoken, "dolo");
  assert.equal(card.strength.text, "650 mg");
  assert.equal(card.frequency.code, "od");
  assert.equal(card.duration.days, 3);
});

test("Sarvam spelling six hundred fifty still sets the dose", () => {
  const result = parseCapture("Dolo six hundred fifty, three days, once a day.");
  const card = result.prescription.medicines[0];
  assert.equal(card.name, "Paracetamol");
  assert.equal(card.strength.text, "650 mg");
  assert.equal(card.frequency.code, "od");
  assert.equal(card.duration.days, 3);
  assert.deepEqual(result.blockers, []);
});

test("a chopped paracetamol name still counts", () => {
  const result = parseCapture("Pation was fever, we had to eat tamol in 3 days.");
  assert.equal(result.ok, true);
  assert.equal(result.prescription.diagnosis.en, "Fever, seems viral");
  assert.equal(result.prescription.medicines[0].name, "Paracetamol");
  assert.equal(result.prescription.medicines[0].duration.days, 3);
});

test("a single spoken medicine name is enough", () => {
  const result = parseCapture("Crocin");
  assert.equal(result.ok, true);
  assert.equal(result.prescription.medicines[0].name, "Paracetamol");
});

test("silence and noise keep nothing", () => {
  assert.equal(parseCapture("").ok, false);
  assert.match(parseCapture("uh").prompt, /Awaaz saaf nahi aayi/);
});

test("patient answers only from the approved slip", () => {
  const parsed = parseCapture(BP);
  const visit = { clinicPhone: "011-4000-0000" };
  const blue = answerQuestion(parsed.prescription, "Ye neeli goli khane se pehle leni hai ya baad mein?", visit);
  assert.match(blue.text, /Amlodipine/);
  assert.match(blue.text, /khane ke baad/);
  assert.match(blue.text, /pehle mat lena/);
  assert.equal(blue.flag, null);

  const white = answerQuestion(parsed.prescription, "Safed goli kab?", visit);
  assert.match(white.text, /Telmisartan/);
  assert.match(white.text, /raat/);

  const english = answerQuestion(parsed.prescription, "Should I take the blue pill before or after food?", visit);
  assert.match(english.text, /after food/);

  const sugar = answerQuestion(parsed.prescription, "Kya yeh sugar ki dawai hai?", visit);
  assert.match(sugar.text, /sugar ki koi dawai nahi/);
  assert.equal(sugar.flag.level, "question");

  const emergency = answerQuestion(parsed.prescription, "Saans nahi aa rahi", visit);
  assert.match(emergency.text, /108/);
  assert.equal(emergency.flag.level, "urgent");
});

test("a blue-pill question does not invent a blue pill", () => {
  const parsed = parseCapture(FEVER);
  const answer = answerQuestion(parsed.prescription, "Ye neeli goli khane se pehle leni hai ya baad mein?", {
    clinicPhone: "011-4000-0000",
  });
  assert.match(answer.text, /neeli goli nahi/);
  assert.doesNotMatch(answer.text, /Amlodipine/);
});
