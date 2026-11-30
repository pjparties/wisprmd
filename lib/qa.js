import { MEDICINES, findMedicine, fold, hiCount } from "./meds.js";

const EMERGENCY = /\b(chest pain|seene mein dard|saans nahi|cant breathe|cannot breathe|behosh|unconscious|bleeding|khoon)\b/;

const COLOR_WORDS = [
  { code: "blue", re: /\b(blue|neeli|neela)\b/, said: "neeli" },
  { code: "white", re: /\b(white|safed)\b/, said: "safed" },
  { code: "yellow", re: /\b(yellow|peeli|peela)\b/, said: "peeli" },
  { code: "pink", re: /\b(pink|gulabi)\b/, said: "gulabi" },
  { code: "red", re: /\b(red|laal)\b/, said: "laal" },
];

function hindiQuestion(folded, original) {
  if (/[\u0900-\u097F]/.test(original)) return true;
  return /\b(kya|kab|kaise|goli|khane|khaane|pehle|baad|hai|wali|wala|nahi|nahin|subah|raat|dawai|chaiye|leni|lena)\b/.test(
    folded,
  );
}

function medicineByName(folded, medicines) {
  const hits = [];
  for (const medicine of medicines) {
    const catalog = findMedicine(medicine.id);
    if (!catalog) continue;
    if (catalog.aliases.some((alias) => new RegExp(`\\b${alias}\\b`).test(folded))) hits.push(medicine);
  }
  return hits;
}

function medicineByColor(folded, medicines) {
  const color = COLOR_WORDS.find((item) => item.re.test(folded));
  if (!color) return { color: null, hits: [] };
  return {
    color,
    hits: medicines.filter((medicine) => medicine.color?.code === color.code),
  };
}

function whenPhrase(medicine, hindi) {
  const parts = [];
  if (medicine.time) parts.push(hindi ? medicine.time.hi : medicine.time.en);
  if (medicine.frequency && medicine.frequency.code !== "od") {
    parts.push(hindi ? medicine.frequency.hi : medicine.frequency.en);
  } else if (medicine.frequency && !medicine.time) {
    parts.push(hindi ? medicine.frequency.hi : medicine.frequency.en);
  }
  if (medicine.food) parts.push(hindi ? medicine.food.hi : medicine.food.en);
  if (medicine.duration) parts.push(hindi ? medicine.duration.hi : medicine.duration.en);
  return parts.join(", ");
}

function foodAnswer(medicine, colorWord, hindi) {
  const name = medicine.name;
  const color = colorWord || (hindi ? medicine.color?.hi : medicine.color?.en) || "";
  const food = medicine.food;
  if (!food) {
    return hindi
      ? `${color} goli ${name} ke liye khane ka niyam parchi par nahi hai. Doctor se poochiye.`
      : `The prescription does not say whether ${name} is before or after food. Ask the doctor.`;
  }
  if (food.code === "after") {
    return hindi
      ? `${cap(color)} goli ${name} khane ke baad leni hai. Khane se pehle mat lena.`
      : `The ${color} pill, ${name}, is taken after food. Not before food.`;
  }
  if (food.en === "before breakfast") {
    return hindi
      ? `${cap(color)} goli ${name} subah nashte se pehle, khaali pet leni hai.`
      : `The ${color} pill, ${name}, is taken before breakfast.`;
  }
  return hindi
    ? `${cap(color)} goli ${name} khane se pehle leni hai. Khali pet.`
    : `The ${color} pill, ${name}, is taken before food.`;
}

function cap(word) {
  if (!word) return "";
  return word.charAt(0).toUpperCase() + word.slice(1);
}

export function voiceNote(visit, prescription) {
  const meds = prescription?.medicines || [];
  const name = (visit?.patientName || "Ramesh").split(" ")[0];
  const count = hiCount(meds.length);
  const diagnosis = prescription?.diagnosis?.hi || prescription?.diagnosis?.en || "";
  const lines = meds.map((medicine) => {
    const color = medicine.color?.hi ? `${medicine.color.hi} goli ` : "";
    const dose = medicine.strength?.text || "";
    const when = whenPhrase(medicine, true);
    return `${color}${medicine.name} ${dose}${when ? `, ${when}` : ""}.`;
  });
  const problem = diagnosis ? `${diagnosis}. ` : "";
  return `Namaste ${name} ji. ${problem}Dr Sharma ne ${count} dawaiyan di hain. ${lines.join(" ")}`.replace(/\s+/g, " ").trim();
}

export function answerQuestion(prescription, question, visit) {
  const original = String(question || "");
  const folded = fold(original);
  const hindi = hindiQuestion(folded, original);
  const clinic = visit?.clinicPhone || "011-4000-0000";

  if (!folded) {
    return {
      kind: "repeat",
      text: "Awaaz saaf nahi aayi, dobara boliye.",
      flag: null,
    };
  }

  if (EMERGENCY.test(folded)) {
    return {
      kind: "emergency",
      text: "Turant 108 par call karein ya nazdeeki hospital jaayein.",
      flag: { level: "urgent", text: original },
    };
  }

  const meds = prescription?.medicines || [];
  if (!meds.length) {
    return {
      kind: "empty",
      text: "Abhi koi parchi nahi bheji gayi. Clinic ka number: " + clinic,
      flag: null,
    };
  }

  if (/\b(sugar|diabetes|insulin|metformin)\b/.test(folded)) {
    const about = prescription.diagnosis?.en === "Blood pressure high" ? "Yeh sirf blood pressure ki dawai hai. " : "";
    return {
      kind: "off",
      text: hindi
        ? `Is parchi mein sugar ki koi dawai nahi hai. ${about}Doctor se poochiye. Clinic ka number: ${clinic}`
        : `This prescription has no diabetes medicine. Ask the doctor. Clinic: ${clinic}`,
      flag: { level: "question", text: original },
    };
  }

  const named = medicineByName(folded, meds);
  const colored = medicineByColor(folded, meds);
  let chosen = null;
  let colorWord = colored.color ? (hindi ? colored.color.said : colored.color.code) : "";

  if (named.length === 1) chosen = named[0];
  else if (named.length > 1) {
    return {
      kind: "clarify",
      text: hindi
        ? `Kaunsi dawai? ${named.map((item) => item.name).join(" ya ")}.`
        : `Which medicine? ${named.map((item) => item.name).join(" or ")}.`,
      flag: null,
    };
  } else if (colored.color && colored.hits.length === 1) chosen = colored.hits[0];
  else if (colored.color && colored.hits.length > 1) {
    return {
      kind: "clarify",
      text: hindi
        ? `${cap(colorWord)} goli do hain: ${colored.hits.map((item) => item.name).join(" aur ")}. Naam bol kar poochiye.`
        : `There are two ${colorWord} pills: ${colored.hits.map((item) => item.name).join(" and ")}. Ask using the name.`,
      flag: null,
    };
  } else if (colored.color && colored.hits.length === 0) {
    const have = meds.map((item) => `${item.color?.hi || ""} ${item.name}`).join(", ");
    return {
      kind: "grounded",
      text: hindi
        ? `Is parchi mein ${colorWord} goli nahi hai. Is par ${have}.`
        : `There is no ${colorWord} pill on this prescription.`,
      flag: null,
    };
  }

  const asksFood = /\b(pehle|baad|before|after|food|khana|khaana|pet)\b/.test(folded);
  const asksWhen = /\b(kab|when|time|subah|raat)\b/.test(folded) || asksFood;

  if (!chosen) {
    const mentioned = MEDICINES.some((medicine) => medicine.aliases.some((alias) => new RegExp(`\\b${alias}\\b`).test(folded)));
    if (mentioned || /\b(goli|tablet|dawai|medicine|pill)\b/.test(folded)) {
      return {
        kind: "off",
        text: hindi
          ? `Ye sawaal is parchi par nahi hai. Doctor se poochiye. Clinic ka number: ${clinic}`
          : `That is not on this prescription. Ask the doctor. Clinic: ${clinic}`,
        flag: { level: "question", text: original },
      };
    }
    return {
      kind: "repeat",
      text: hindi ? "Dawai ka naam ya rang bol kar poochiye." : "Ask using the medicine name or the pill color.",
      flag: null,
    };
  }

  if (asksFood) {
    return { kind: "grounded", text: foodAnswer(chosen, colorWord, hindi), flag: null };
  }

  const when = whenPhrase(chosen, hindi);
  const color = colorWord || (hindi ? chosen.color?.hi : chosen.color?.en) || "";
  const dose = chosen.strength?.text || "";
  return {
    kind: "grounded",
    text: hindi
      ? `${cap(color)} goli ${chosen.name} ${dose}${when ? `, ${when}` : ""}.`.replace(/\s+/g, " ").trim()
      : `${cap(color)} pill ${chosen.name} ${dose}${when ? `, ${when}` : ""}.`.replace(/\s+/g, " ").trim(),
    flag: null,
  };
}
