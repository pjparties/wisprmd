import { MEDICINES, byAlias, findMedicine, fold, wordNumber } from "./meds.js";

const FREQ = [
  { code: "qid", en: "four times daily", hi: "din mein chaar baar", re: /\b(qid|four times|chaar baar)\b/ },
  { code: "tds", en: "three times daily", hi: "din mein teen baar", re: /\b(tds|three times|teen baar|din mein teen)\b/ },
  { code: "bd", en: "twice daily", hi: "din mein do baar", re: /\b(bd|b\.d|twice daily|twice|do baar|subah shaam)\b/ },
  { code: "hs", en: "at bedtime", hi: "sone se pehle", re: /\b(hs|bedtime|sone se pehle|sonne se pehle)\b/ },
  { code: "sos", en: "only if needed", hi: "sirf zarurat par", re: /\b(sos|as needed|zarurat)\b/ },
  { code: "od", en: "once daily", hi: "din mein ek baar", re: /\b(od|o\.d|once daily|once a day|one a day|every day|once|ek baar|roz|subah ek|raat ko ek)\b/ },
];

const FOOD = [
  {
    code: "after",
    en: "after food",
    hi: "khane ke baad",
    re: /\b(after food|after meals|pc|khane ke baad|khaane ke baad)\b/,
  },
  {
    code: "before",
    en: "before breakfast",
    hi: "subah nashte se pehle",
    re: /\b(before breakfast|nashte se pehle)\b/,
  },
  {
    code: "before",
    en: "before food",
    hi: "khane se pehle",
    re: /\b(before food|ac|khane se pehle|khaali pet)\b/,
  },
];

const TIME = [
  { code: "morning", en: "in the morning", hi: "subah", re: /\b(subah|morning|breakfast|nashte)\b/ },
  { code: "afternoon", en: "in the afternoon", hi: "dopahar", re: /\b(dopahar|afternoon|lunch)\b/ },
  { code: "evening", en: "in the evening", hi: "shaam", re: /\b(shaam|evening)\b/ },
  { code: "night", en: "at night", hi: "raat ko", re: /\b(raat|night|bedtime|sone se pehle)\b/ },
];

const COLORS = [
  { code: "blue", en: "blue", hi: "neeli", re: /\b(blue|neeli|neela)\b/ },
  { code: "white", en: "white", hi: "safed", re: /\b(white|safed)\b/ },
  { code: "yellow", en: "yellow", hi: "peeli", re: /\b(yellow|peeli|peela)\b/ },
  { code: "pink", en: "pink", hi: "gulabi", re: /\b(pink|gulabi)\b/ },
  { code: "red", en: "red", hi: "laal", re: /\b(red|laal)\b/ },
];

const SPOKEN_ONES = {
  one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9,
};
const SPOKEN_TENS = {
  twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90,
};

function spokenStrength(segment) {
  const hundreds = segment.match(
    /\b(one|two|three|four|five|six|seven|eight|nine)\s+hundred(?:\s+and)?(?:\s+(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety))?(?:\s+(one|two|three|four|five|six|seven|eight|nine)(?!\s+(?:days|day|din|dino|baar)))?\b/,
  );
  if (hundreds) {
    let value = SPOKEN_ONES[hundreds[1]] * 100;
    if (hundreds[2]) value += SPOKEN_TENS[hundreds[2]];
    if (hundreds[3]) value += SPOKEN_ONES[hundreds[3]];
    return value;
  }
  const pair = segment.match(
    /\b(one|two|three|four|five|six|seven|eight|nine)\s+(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)\b/,
  );
  if (!pair) return null;
  return SPOKEN_ONES[pair[1]] * 100 + SPOKEN_TENS[pair[2]];
}

function strengthOf(segment) {
  const mg = segment.match(/\b(\d+(?:\.\d+)?)\s*mg\b/);
  if (mg) return { text: `${mg[1]} mg`, value: Number(mg[1]), unit: "mg" };
  const ml = segment.match(/\b(\d+(?:\.\d+)?)\s*ml\b/);
  if (ml) return { text: `${ml[1]} mL`, value: Number(ml[1]), unit: "mL" };
  const spoken = spokenStrength(segment);
  if (spoken && spoken <= 2000) return { text: `${spoken} mg`, value: spoken, unit: "mg" };
  // Doctors say "Paracetamol 650" and mean milligrams. The number was spoken; only the unit is filled in.
  const bare = segment.match(/\b(\d+(?:\.\d+)?)(?!\s*(?:days|day|din|dino))\b/);
  if (!bare) return null;
  const value = Number(bare[1]);
  if (value <= 0 || value > 2000) return null;
  return { text: `${bare[1]} mg`, value, unit: "mg" };
}

function durationOf(segment) {
  const match = segment.match(
    /\b(\d+|one|two|three|four|five|seven|ten|thirty|ek|do|teen|chaar|paanch|panch|saat|das|tees)\s*(days|day|din|dino)\b/,
  );
  if (!match) return null;
  const days = wordNumber(match[1]);
  if (!days) return null;
  return { days, en: `${days} days`, hi: `${days} din` };
}

function firstMatch(table, segment) {
  return table.find((item) => item.re.test(segment)) || null;
}

function editDistance(a, b) {
  const rows = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i += 1) rows[i][0] = i;
  for (let j = 0; j <= b.length; j += 1) rows[0][j] = j;
  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      rows[i][j] = Math.min(rows[i - 1][j] + 1, rows[i][j - 1] + 1, rows[i - 1][j - 1] + cost);
    }
  }
  return rows[a.length][b.length];
}

function similarity(a, b) {
  if (!a || !b) return 0;
  return 1 - editDistance(a, b) / Math.max(a.length, b.length);
}

function aliasSpans(text) {
  const spans = [];
  const aliases = MEDICINES.flatMap((medicine) =>
    medicine.aliases.map((alias) => ({ alias, medicine })),
  ).sort((a, b) => b.alias.length - a.alias.length);

  const taken = [];
  for (const { alias, medicine } of aliases) {
    const re = new RegExp(`\\b${alias}\\b`, "g");
    for (const match of text.matchAll(re)) {
      const start = match.index;
      const end = start + alias.length;
      const overlaps = taken.some((span) => start < span.end && end > span.start);
      if (overlaps) continue;
      taken.push({ start, end });
      spans.push({ start, end, medicine, alias, confident: true });
    }
  }
  spans.sort((a, b) => a.start - b.start);
  return spans;
}

const FUZZY_STOP = new Set(
  "patient feeling feverish recommended tablets tablet capsule capsules goli him have this that with after before food days daily morning night about their them been were was just also only from your doctor medicine medicines dose doses times time breakfast lunch dinner viral fever high blood pressure bit very been said gave given take taking taken".split(
    " ",
  ),
);

function fuzzySpans(text, exact) {
  const spans = [];
  const tokens = [...text.matchAll(/\b[a-z]{4,}\b/g)];
  for (const token of tokens) {
    if (FUZZY_STOP.has(token[0])) continue;
    const start = token.index;
    const word = token[0];
    const end = start + word.length;
    if (exact.some((span) => start < span.end && end > span.start)) continue;
    const scored = MEDICINES.map((medicine) => {
      const best = Math.max(
        ...medicine.aliases.map((alias) => (alias[0] === word[0] ? similarity(word, alias) : 0)),
      );
      return { medicine, score: best };
    }).sort((a, b) => b.score - a.score);
    const [top, second] = scored;
    if (!top || top.score < 0.62) continue;
    const close = second && second.score >= 0.55 && top.score - second.score < 0.18;
    if (close) {
      spans.push({
        start,
        end,
        ambiguous: true,
        options: [top.medicine, second.medicine],
        alias: word,
      });
    } else if (top.score >= 0.78) {
      spans.push({ start, end, medicine: top.medicine, alias: word, confident: false });
    }
  }
  return spans;
}

function diagnosisFrom(preamble) {
  if (!preamble) return null;
  if (/\b(bp high|hypertension|blood pressure)\b/.test(preamble)) {
    return { en: "Blood pressure high", hi: "Blood pressure zyada hai" };
  }
  if (/\b(fever|feverish|bukhar|viral|temperature)\b/.test(preamble)) {
    return { en: "Fever, seems viral", hi: "Bukhar, viral lag raha hai" };
  }
  const cleaned = preamble.replace(/\b(patient|umar|saal|years|year)\b/g, " ").replace(/\s+/g, " ").trim();
  if (!cleaned || cleaned.length < 3) return null;
  return { en: cleaned.slice(0, 80), hi: cleaned.slice(0, 80) };
}

function blankMedicine(medicine, spoken, confident) {
  return {
    key: `${medicine.id}-${spoken}`,
    id: medicine.id,
    name: medicine.name,
    spoken,
    strength: null,
    frequency: null,
    food: null,
    time: null,
    duration: null,
    color: { code: medicine.color, en: medicine.colorEn, hi: medicine.colorHi, source: "catalog" },
    ambiguous: false,
    options: [],
    nameUncertain: !confident,
  };
}

function fillFields(card, segment) {
  const strength = strengthOf(segment);
  if (strength) card.strength = strength;
  const frequency = firstMatch(FREQ, segment);
  if (frequency) card.frequency = { code: frequency.code, en: frequency.en, hi: frequency.hi };
  const food = firstMatch(FOOD, segment);
  if (food) card.food = { code: food.code, en: food.en, hi: food.hi };
  const time = firstMatch(TIME, segment);
  if (time) card.time = { code: time.code, en: time.en, hi: time.hi };
  const duration = durationOf(segment);
  if (duration) card.duration = duration;
  const color = firstMatch(COLORS, segment);
  if (color) card.color = { code: color.code, en: color.en, hi: color.hi, source: "spoken" };
  return card;
}

function sharedTail(text) {
  const match = text.match(/(?:^|[.])\s*((?:\d+|thirty|tees)\s*(?:days|day|din|dino))\s*\.?\s*$/);
  if (!match) return null;
  const duration = durationOf(match[1]);
  if (!duration) return null;
  return { duration, text: text.slice(0, match.index).trim() };
}

export function blockers(prescription) {
  if (!prescription?.medicines?.length) return ["No medicine heard"];
  const reasons = [];
  for (const medicine of prescription.medicines) {
    if (medicine.ambiguous) reasons.push(`Choose ${medicine.options.map((item) => item.name).join(" or ")}`);
    if (!medicine.strength) reasons.push(`${medicine.name || "Medicine"}: dose not heard`);
    if (!medicine.frequency && !medicine.time) reasons.push(`${medicine.name}: timing not heard`);
    if (!medicine.duration && medicine.frequency?.code !== "sos") {
      reasons.push(`${medicine.name}: duration not heard`);
    }
  }
  const names = prescription.medicines.map((medicine) => medicine.id);
  if (new Set(names).size !== names.length) reasons.push("Duplicate medicine — check the dose");
  return reasons;
}

export function readback(prescription) {
  if (!prescription?.medicines?.length) return "Kuch dawai nahi suni. Dobara boliye.";
  const count = prescription.medicines.length;
  const lines = prescription.medicines.map((medicine) => {
    if (medicine.ambiguous) {
      return `${medicine.options.map((item) => item.name).join(" or ")}?`;
    }
    const head = [medicine.name, medicine.strength?.text.replace(" mg", "").replace(" mL", " ml") || null]
      .filter(Boolean)
      .join(" ");
    const bits = [head];
    if (medicine.frequency) bits.push(medicine.frequency.en);
    if (medicine.food) bits.push(medicine.food.en);
    else if (medicine.time) bits.push(medicine.time.en);
    if (medicine.duration) bits.push(medicine.duration.en);
    return `${bits.join(", ")}.`;
  });
  const missing = prescription.medicines.filter((medicine) => !medicine.ambiguous && !medicine.duration && medicine.frequency?.code !== "sos");
  const tail = missing.length ? " Duration missing." : "";
  const noun = count === 1 ? "medicine" : "medicines";
  return `${count} ${noun}. ${lines.join(" ")}${tail}`.replace(/\s+/g, " ").trim();
}

export function parseCapture(transcript) {
  const folded = fold(transcript);
  const words = folded.split(" ").filter(Boolean);
  const noise = new Set(["uh", "um", "hmm", "ah", "eh", "oh", "you", "the", "a", "thank", "thanks"]);
  const heardNothing = !words.length || words.every((word) => noise.has(word) || word.length < 3);
  if (heardNothing) {
    return {
      ok: false,
      prompt: "Awaaz saaf nahi aayi, dobara boliye.",
      prescription: null,
    };
  }

  const tail = sharedTail(folded);
  const body = tail ? tail.text : folded;
  const exact = aliasSpans(body);
  const fuzzy = fuzzySpans(body, exact);
  const spans = [...exact, ...fuzzy].sort((a, b) => a.start - b.start);
  if (!spans.length) {
    return {
      ok: false,
      prompt: "Dawai ka naam nahi suna. Dobara boliye.",
      prescription: null,
    };
  }

  const preamble = body.slice(0, spans[0].start);
  const medicines = spans.map((span, index) => {
    const segment = body.slice(span.start, spans[index + 1]?.start ?? body.length);
    if (span.ambiguous) {
      const shell = {
        key: `ask-${span.start}`,
        id: null,
        name: null,
        spoken: span.alias,
        strength: null,
        frequency: null,
        food: null,
        time: null,
        duration: null,
        color: null,
        ambiguous: true,
        options: span.options.map((medicine) => ({
          id: medicine.id,
          name: medicine.name,
          color: medicine.color,
        })),
        nameUncertain: true,
      };
      return fillFields(shell, segment);
    }
    const card = blankMedicine(span.medicine, span.alias, span.confident);
    return fillFields(card, segment);
  });

  if (tail) {
    for (const medicine of medicines) {
      if (!medicine.duration && !medicine.ambiguous) medicine.duration = tail.duration;
    }
  }

  const prescription = {
    diagnosis: diagnosisFrom(preamble),
    medicines: mergeSameMedicine(medicines),
    raw: String(transcript || "").trim(),
  };
  const missing = blockers(prescription);
  const prompt = missing.length
    ? "Jo suna woh rakha hai. Peeli jagah dobara boliye ya chuniye."
    : "Sahi hai?";

  return { ok: true, prompt, prescription, readback: readback(prescription), blockers: missing };
}

function mergeSameMedicine(medicines) {
  const merged = [];
  for (const medicine of medicines) {
    const existing = merged.find((item) => item.id && item.id === medicine.id);
    if (!existing) {
      merged.push(medicine);
      continue;
    }
    for (const field of ["strength", "frequency", "food", "time", "duration"]) {
      if (!existing[field] && medicine[field]) existing[field] = medicine[field];
    }
  }
  return merged;
}

function targetMedicine(prescription, utterance) {
  const folded = fold(utterance);
  const spans = aliasSpans(folded);
  if (spans.length) {
    const found = prescription.medicines.find((medicine) => medicine.id === spans[0].medicine.id);
    if (found) return found;
  }
  const uncertain = prescription.medicines.filter((medicine) => !medicine.duration || !medicine.strength);
  if (uncertain.length === 1) return uncertain[0];
  return prescription.medicines[prescription.medicines.length - 1] || null;
}

export function applyUtterance(prescription, utterance) {
  const folded = fold(utterance);
  if (!prescription) return { ok: false, prompt: "Pehle dawai boliye." };
  if (/^(haan|yes|ok|theek|thik)\b/.test(folded) && /\b(bhej|send|approve)\b/.test(folded)) {
    return { ok: true, action: "approve", prescription };
  }

  const next = structuredClone(prescription);
  const target = targetMedicine(next, folded);
  if (!target || target.ambiguous) {
    return { ok: false, prompt: "Kaunsi dawai? Naam bol ke bataiye.", prescription: next };
  }

  const frequency = firstMatch(FREQ, folded);
  const food = firstMatch(FOOD, folded);
  const time = firstMatch(TIME, folded);
  const duration = durationOf(folded);
  const strength = strengthOf(folded);
  const color = firstMatch(COLORS, folded);
  if (!frequency && !food && !time && !duration && !strength && !color) {
    return { ok: false, prompt: "Woh badlav nahi samjha. Dobara boliye.", prescription: next };
  }
  if (frequency) target.frequency = { code: frequency.code, en: frequency.en, hi: frequency.hi };
  if (food) target.food = { code: food.code, en: food.en, hi: food.hi };
  if (time) target.time = { code: time.code, en: time.en, hi: time.hi };
  if (duration) target.duration = duration;
  if (strength) target.strength = strength;
  if (color) target.color = { code: color.code, en: color.en, hi: color.hi, source: "spoken" };

  return {
    ok: true,
    action: "update",
    prescription: next,
    readback: readback(next),
    blockers: blockers(next),
    prompt: blockers(next).length ? "Ab sahi hai?" : "Sahi hai?",
    changed: target.id,
  };
}

export function chooseMedicine(prescription, key, medicineId) {
  const next = structuredClone(prescription);
  const card = next.medicines.find((medicine) => medicine.key === key);
  const medicine = findMedicine(medicineId);
  if (!card || !medicine) return { ok: false, prompt: "Woh dawai nahi mili.", prescription };
  const replacement = blankMedicine(medicine, card.spoken, true);
  replacement.key = card.key;
  replacement.strength = card.strength;
  replacement.frequency = card.frequency;
  replacement.food = card.food;
  replacement.time = card.time;
  replacement.duration = card.duration;
  if (card.color) replacement.color = card.color;
  const index = next.medicines.indexOf(card);
  next.medicines[index] = replacement;
  return {
    ok: true,
    prescription: next,
    readback: readback(next),
    blockers: blockers(next),
    prompt: "Sahi hai?",
  };
}

export function patchMedicine(prescription, key, patch) {
  const next = structuredClone(prescription);
  const card = next.medicines.find((medicine) => medicine.key === key);
  if (!card) return { ok: false, prompt: "Woh dawai nahi mili.", prescription };
  if (patch.days) {
    const days = Number(patch.days);
    card.duration = { days, en: `${days} days`, hi: `${days} din` };
  }
  if (patch.frequency) {
    const frequency = FREQ.find((item) => item.code === patch.frequency);
    if (frequency) card.frequency = { code: frequency.code, en: frequency.en, hi: frequency.hi };
  }
  if (patch.food === "after" || patch.food === "before") {
    const food = FOOD.find((item) => item.code === patch.food && item.en !== "before breakfast");
    if (food) card.food = { code: food.code, en: food.en, hi: food.hi };
  }
  return {
    ok: true,
    prescription: next,
    readback: readback(next),
    blockers: blockers(next),
    prompt: blockers(next).length ? "Ab sahi hai?" : "Sahi hai?",
    changed: card.id,
  };
}

export { byAlias };
