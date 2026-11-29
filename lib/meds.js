// Catalog is a demo stand-in for a brand table.
// shortcut: colors are typical tablet colors so "neeli goli" resolves, upgrade to a real brand list.
export const MEDICINES = [
  {
    id: "paracetamol",
    name: "Paracetamol",
    aliases: ["paracetamol", "crocin", "dolo", "calpol"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "pantoprazole",
    name: "Pantoprazole",
    aliases: ["pantoprazole", "pantop", "pantocid"],
    color: "yellow",
    colorEn: "yellow",
    colorHi: "peeli",
    confuseWith: ["pentids"],
  },
  {
    id: "pentids",
    name: "Pentids",
    aliases: ["pentids", "penicillin"],
    color: "pink",
    colorEn: "pink",
    colorHi: "gulabi",
    confuseWith: ["pantoprazole"],
  },
  {
    id: "amlodipine",
    name: "Amlodipine",
    aliases: ["amlodipine", "amlong", "amlopress"],
    color: "blue",
    colorEn: "blue",
    colorHi: "neeli",
  },
  {
    id: "telmisartan",
    name: "Telmisartan",
    aliases: ["telmisartan", "telma", "telmikind"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "amoxicillin",
    name: "Amoxicillin",
    aliases: ["amoxicillin", "novamox"],
    color: "red",
    colorEn: "red",
    colorHi: "laal",
  },
];

const DEVANAGARI = [
  [/खाने के बाद/g, " khane ke baad "],
  [/खाने से पहले/g, " khane se pehle "],
  [/नाश्ते से पहले/g, " nashte se pehle "],
  [/सोने से पहले/g, " sone se pehle "],
  [/खाली पेट/g, " khaali pet "],
  [/पैरासिटामोल/g, " paracetamol "],
  [/पैरासिटामॉल/g, " paracetamol "],
  [/पेंटॉप/g, " pantop "],
  [/पैनटॉप/g, " pantop "],
  [/एम्लोडिपिन/g, " amlodipine "],
  [/टेल्मिसार्टन/g, " telmisartan "],
  [/नीली/g, " neeli "],
  [/सफेद/g, " safed "],
  [/पीली/g, " peeli "],
  [/गुलाबी/g, " gulabi "],
  [/लाल/g, " laal "],
  [/सुबह/g, " subah "],
  [/दोपहर/g, " dopahar "],
  [/शाम/g, " shaam "],
  [/रात/g, " raat "],
  [/गोली/g, " goli "],
  [/बुखार/g, " bukhar "],
  [/दिन/g, " din "],
  [/क्या/g, " kya "],
  [/कब/g, " kab "],
  [/सांस नहीं/g, " saans nahi "],
  [/बेहोश/g, " behosh "],
];

export function fold(text) {
  let s = String(text || "");
  for (const [pattern, replacement] of DEVANAGARI) s = s.replace(pattern, replacement);
  return s
    .toLowerCase()
    .replace(/[।]/g, ".")
    .replace(/[^a-z0-9.\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function findMedicine(id) {
  return MEDICINES.find((medicine) => medicine.id === id) || null;
}

export function byAlias(token) {
  const hit = MEDICINES.find((medicine) => medicine.aliases.includes(token));
  return hit || null;
}

const WORD_NUMBERS = {
  one: 1,
  ek: 1,
  two: 2,
  do: 2,
  three: 3,
  teen: 3,
  four: 4,
  chaar: 4,
  five: 5,
  paanch: 5,
  panch: 5,
  seven: 7,
  saat: 7,
  ten: 10,
  das: 10,
  thirty: 30,
  tees: 30,
};

export function wordNumber(token) {
  if (!token) return null;
  if (/^\d+$/.test(token)) return Number(token);
  return WORD_NUMBERS[token] ?? null;
}

export const HI_NUM = {
  1: "ek",
  2: "do",
  3: "teen",
  4: "chaar",
  5: "paanch",
  7: "saat",
  10: "das",
  30: "tees",
};

export function hiCount(n) {
  return HI_NUM[n] || String(n);
}
