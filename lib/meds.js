// Catalog of medicines a high-volume Indian GP actually says out loud.
// shortcut: one generic per brand family, upgrade to a full formulary when the list outgrows the demo.
export const MEDICINES = [
  {
    id: "paracetamol",
    name: "Paracetamol",
    aliases: ["paracetamol", "crocin", "dolo", "calpol", "pacimol", "pyrigesic"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "pantoprazole",
    name: "Pantoprazole",
    aliases: ["pantoprazole", "pantop", "pantocid", "pan forty"],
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
    aliases: ["amoxicillin", "novamox", "almox"],
    color: "red",
    colorEn: "red",
    colorHi: "laal",
  },
  {
    id: "domperidone",
    name: "Domperidone",
    aliases: ["domperidone", "domstal", "motilium"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "pan-d",
    name: "Pantoprazole + Domperidone",
    aliases: ["pan d", "pand", "pantop d", "pantocid d"],
    color: "yellow",
    colorEn: "yellow",
    colorHi: "peeli",
  },
  {
    id: "cetirizine",
    name: "Cetirizine",
    aliases: ["cetirizine", "cetrizine", "cetzine", "okacet", "alerid"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "levocetirizine",
    name: "Levocetirizine",
    aliases: ["levocetirizine", "levocet", "levorid", "xyzal"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "montelukast",
    name: "Montelukast",
    aliases: ["montelukast", "montair", "montek"],
    color: "pink",
    colorEn: "pink",
    colorHi: "gulabi",
  },
  {
    id: "fexofenadine",
    name: "Fexofenadine",
    aliases: ["fexofenadine", "allegra"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "azithromycin",
    name: "Azithromycin",
    aliases: ["azithromycin", "azee", "azithral"],
    color: "red",
    colorEn: "red",
    colorHi: "laal",
  },
  {
    id: "amoxicillin-clav",
    name: "Amoxicillin + Clavulanate",
    aliases: ["augmentin", "clavam", "moxclav", "clamp"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "cefixime",
    name: "Cefixime",
    aliases: ["cefixime", "taxim", "zifi", "mahacef"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "ciprofloxacin",
    name: "Ciprofloxacin",
    aliases: ["ciprofloxacin", "ciplox", "cifran"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "ofloxacin",
    name: "Ofloxacin",
    aliases: ["ofloxacin", "zanocin", "oflox"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "doxycycline",
    name: "Doxycycline",
    aliases: ["doxycycline", "doxt", "microdox"],
    color: "blue",
    colorEn: "blue",
    colorHi: "neeli",
  },
  {
    id: "metronidazole",
    name: "Metronidazole",
    aliases: ["metronidazole", "metrogyl", "flagyl"],
    color: "yellow",
    colorEn: "yellow",
    colorHi: "peeli",
  },
  {
    id: "albendazole",
    name: "Albendazole",
    aliases: ["albendazole", "zentel", "bandy"],
    color: "pink",
    colorEn: "pink",
    colorHi: "gulabi",
  },
  {
    id: "ondansetron",
    name: "Ondansetron",
    aliases: ["ondansetron", "emeset", "ondem"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "omeprazole",
    name: "Omeprazole",
    aliases: ["omeprazole", "omez"],
    color: "yellow",
    colorEn: "yellow",
    colorHi: "peeli",
  },
  {
    id: "rabeprazole",
    name: "Rabeprazole",
    aliases: ["rabeprazole", "razo"],
    color: "yellow",
    colorEn: "yellow",
    colorHi: "peeli",
  },
  {
    id: "ibuprofen",
    name: "Ibuprofen",
    aliases: ["ibuprofen", "brufen"],
    color: "pink",
    colorEn: "pink",
    colorHi: "gulabi",
  },
  {
    id: "combiflam",
    name: "Ibuprofen + Paracetamol",
    aliases: ["combiflam"],
    color: "red",
    colorEn: "red",
    colorHi: "laal",
  },
  {
    id: "diclofenac",
    name: "Diclofenac",
    aliases: ["diclofenac", "voveran"],
    color: "yellow",
    colorEn: "yellow",
    colorHi: "peeli",
  },
  {
    id: "aceclofenac",
    name: "Aceclofenac",
    aliases: ["aceclofenac", "zerodol"],
    color: "yellow",
    colorEn: "yellow",
    colorHi: "peeli",
  },
  {
    id: "mefenamic",
    name: "Mefenamic acid",
    aliases: ["mefenamic", "meftal", "meftal spas"],
    color: "red",
    colorEn: "red",
    colorHi: "laal",
  },
  {
    id: "dicyclomine",
    name: "Dicyclomine",
    aliases: ["dicyclomine", "cyclopam"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "drotaverine",
    name: "Drotaverine",
    aliases: ["drotaverine", "drotin"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "metformin",
    name: "Metformin",
    aliases: ["metformin", "glycomet", "gluconorm"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "glimepiride",
    name: "Glimepiride",
    aliases: ["glimepiride", "amaryl"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "atorvastatin",
    name: "Atorvastatin",
    aliases: ["atorvastatin", "atorva", "tonact"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "rosuvastatin",
    name: "Rosuvastatin",
    aliases: ["rosuvastatin", "rosuvas"],
    color: "pink",
    colorEn: "pink",
    colorHi: "gulabi",
  },
  {
    id: "aspirin",
    name: "Aspirin",
    aliases: ["aspirin", "ecosprin", "disprin"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "clopidogrel",
    name: "Clopidogrel",
    aliases: ["clopidogrel", "clopilet"],
    color: "pink",
    colorEn: "pink",
    colorHi: "gulabi",
  },
  {
    id: "losartan",
    name: "Losartan",
    aliases: ["losartan", "losar", "repace"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "cilnidipine",
    name: "Cilnidipine",
    aliases: ["cilnidipine", "cilacar"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "atenolol",
    name: "Atenolol",
    aliases: ["atenolol", "aten"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "thyroxine",
    name: "Thyroxine",
    aliases: ["thyroxine", "thyronorm", "eltroxin"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "salbutamol",
    name: "Salbutamol",
    aliases: ["salbutamol", "asthalin"],
    color: "blue",
    colorEn: "blue",
    colorHi: "neeli",
  },
  {
    id: "levosalbutamol",
    name: "Levosalbutamol",
    aliases: ["levosalbutamol", "levolin"],
    color: "blue",
    colorEn: "blue",
    colorHi: "neeli",
  },
  {
    id: "prednisolone",
    name: "Prednisolone",
    aliases: ["prednisolone", "wysolone"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "pregabalin",
    name: "Pregabalin",
    aliases: ["pregabalin", "pregalin"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "clonazepam",
    name: "Clonazepam",
    aliases: ["clonazepam", "petril", "lonazep"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "calcium",
    name: "Calcium + Vitamin D",
    aliases: ["shelcal", "calcirol"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "iron",
    name: "Iron",
    aliases: ["orofer", "dexorange", "folvite"],
    color: "red",
    colorEn: "red",
    colorHi: "laal",
  },
  {
    id: "bcomplex",
    name: "B-complex",
    aliases: ["becosules", "zincovit", "neurobion", "supradyn"],
    color: "red",
    colorEn: "red",
    colorHi: "laal",
  },
  {
    id: "ors",
    name: "ORS",
    aliases: ["ors", "electral"],
    color: "white",
    colorEn: "white",
    colorHi: "safed",
  },
  {
    id: "ascoril",
    name: "Ascoril",
    aliases: ["ascoril"],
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

// What browser speech (especially Safari) tends to write instead of the brand.
const MISHEARS = [
  [/\bgross in\b/g, "crocin"],
  [/\b(gross|croxin|crosin|crocine|krocin|cross in|croc in|crocksin|crossing|crossin|crocking)\b/g, "crocin"],
  [/\b(paracetamal|paracitamol|pericetamol|parycetamol)\b/g, "paracetamol"],
  [/\bpara\s*cetamol\b/g, "paracetamol"],
  [/\bpara\s*citamol\b/g, "paracetamol"],
  [/\bsetamol\b/g, "paracetamol"],
  [/\bpan\s*top\b/g, "pantop"],
  [/\bcetri\s*zine\b/g, "cetirizine"],
  [/\bcitri\s*zine\b/g, "cetirizine"],
  [/\bazi\s*thromycin\b/g, "azithromycin"],
  [/\bome\s*prazole\b/g, "omeprazole"],
  [/\btaxim\s*o\b/g, "taxim"],
  [/\bmontek\s*lc\b/g, "montek levocet"],
  [/\bmeftal\s*spas\b/g, "meftal spas"],
];

export function fold(text) {
  let s = String(text || "");
  for (const [pattern, replacement] of DEVANAGARI) s = s.replace(pattern, replacement);
  s = s
    .toLowerCase()
    .replace(/[।]/g, ".")
    .replace(/[^a-z0-9.\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  for (const [pattern, replacement] of MISHEARS) s = s.replace(pattern, replacement);
  return s
    .split(" ")
    .map(snapToAlias)
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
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

const ALIASES = MEDICINES.flatMap((medicine) => medicine.aliases);

function snapToAlias(word) {
  if (word.length < 6 || ALIASES.includes(word)) return word;
  let best = { alias: word, score: 0 };
  let second = 0;
  for (const alias of ALIASES) {
    const score = 1 - editDistance(word, alias) / Math.max(word.length, alias.length);
    if (score > best.score) {
      second = best.score;
      best = { alias, score };
    } else if (score > second) {
      second = score;
    }
  }
  if (best.score >= 0.78 && best.score - second >= 0.12) return best.alias;
  return word;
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
