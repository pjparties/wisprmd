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

// Spoken names sent to Sarvam so the recognizer prefers real brands. Capped at the API limit.
const PINNED_KEYTERMS = [
  "paracetamol",
  "crocin",
  "dolo",
  "calpol",
  "pantop",
  "telma",
  "amlodipine",
  "azee",
  "cetzine",
  "montek",
];

export function speechKeyterms(limit = 50) {
  const preferred = MEDICINES.map((medicine) =>
    [...medicine.aliases].sort((a, b) => a.length - b.length)[0],
  );
  const terms = [];
  for (const term of [...PINNED_KEYTERMS, ...preferred]) {
    const cleaned = String(term || "").trim();
    if (!cleaned || terms.includes(cleaned)) continue;
    terms.push(cleaned);
    if (terms.length >= limit) break;
  }
  return terms;
}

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
  [/क्रोसीन/g, " crocin "],
  [/क्रोसिन/g, " crocin "],
  [/बुखार/g, " bukhar "],
  [/दिन में/g, " din mein "],
  [/एक बार/g, " ek baar "],
  [/दिन/g, " din "],
  [/क्या/g, " kya "],
  [/कब/g, " kab "],
  [/सांस नहीं/g, " saans nahi "],
  [/बेहोश/g, " behosh "],
];

// What browser speech (especially Safari) tends to write instead of the brand.
const MISHEARS = [
  [/\bgross in\b/g, "crocin"],
  [/\b(gross|croxin|crosin|crocine|krocin|krosin|kroseen|kroseen|kroseena|cross in|croc in|crocksin|crossing|crossin|crocking)\b/g, "crocin"],
  [/\bbukha+r\b/g, "bukhar"],
  [/\b(dole|doll|dollo)\b/g, "dolo"],
  [/\b(paracetamal|paracitamol|pericetamol|parycetamol|tamol)\b/g, "paracetamol"],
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

// Whisper often writes Hindi as English sounds: "teen din, din mein ek baar" → "thihin din, thin mee egwar".
const SPOKEN = [
  [/\b(thihin|tihin|thih in|teehin)\s+din\b/g, "teen din"],
  [/\bthin mee\b/g, "din mein"],
  [/\bdin mee\b/g, "din mein"],
  [/\bmee egwar\b/g, "mein ek baar"],
  [/\begwar\b/g, "ek baar"],
  [/\bekbaar\b/g, "ek baar"],
  [/\bek bar\b/g, "ek baar"],
];

const CONSONANTS = {
  क: "k", ख: "kh", ग: "g", घ: "gh", ङ: "n",
  च: "ch", छ: "chh", ज: "j", झ: "jh", ञ: "n",
  ट: "t", ठ: "th", ड: "d", ढ: "dh", ण: "n",
  त: "t", थ: "th", द: "d", ध: "dh", न: "n",
  प: "p", फ: "ph", ब: "b", भ: "bh", म: "m",
  य: "y", र: "r", ल: "l", व: "v",
  श: "sh", ष: "sh", स: "s", ह: "h",
  क़: "q", ख़: "kh", ग़: "g", ज़: "z", फ़: "f",
};

const VOWELS = {
  अ: "a", आ: "aa", इ: "i", ई: "ee", उ: "u", ऊ: "oo",
  ए: "e", ऐ: "ai", ओ: "o", औ: "au", ऋ: "ri",
};

const MATRAS = {
  "ा": "a", "ि": "i", "ी": "ee", "ु": "u", "ू": "oo",
  "े": "e", "ै": "ai", "ो": "o", "ौ": "au", "ृ": "ri", "ॉ": "o",
};

const DIGITS = { "०": "0", "१": "1", "२": "2", "३": "3", "४": "4", "५": "5", "६": "6", "७": "7", "८": "8", "९": "9" };

function transliterateDevanagari(text) {
  const chars = [...text];
  let out = "";
  for (let index = 0; index < chars.length; index += 1) {
    const char = chars[index];
    if (CONSONANTS[char]) {
      let roman = CONSONANTS[char];
      let next = index + 1;
      if (chars[next] === "़") next += 1;
      if (chars[next] === "्") {
        out += roman;
        index = next;
        continue;
      }
      if (MATRAS[chars[next]]) {
        out += roman + MATRAS[chars[next]];
        index = next;
        continue;
      }
      const atEnd = next >= chars.length || chars[next] === " " || chars[next] === "." || chars[next] === "।" || chars[next] === ",";
      out += roman + (atEnd ? "" : "a");
      continue;
    }
    if (VOWELS[char]) {
      out += VOWELS[char];
      continue;
    }
    if (DIGITS[char]) {
      out += DIGITS[char];
      continue;
    }
    if (char === "ं" || char === "ँ") {
      out += "n";
      continue;
    }
    if (char === "ः") {
      out += "h";
      continue;
    }
    if (char === "्" || char === "़") continue;
    out += char;
  }
  return out;
}

export function fold(text) {
  let s = String(text || "");
  for (const [pattern, replacement] of DEVANAGARI) s = s.replace(pattern, replacement);
  s = transliterateDevanagari(s)
    .toLowerCase()
    .replace(/[।]/g, ".")
    .replace(/[^a-z0-9.\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  for (const [pattern, replacement] of SPOKEN) s = s.replace(pattern, replacement);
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

const SNAP_SKIP = new Set(
  "patient fever feverish days thin this have with dose food time once daily every blood viral tablet tablets morning night after before three recommended feeling given taking taken doctor clinic hindi pain cold name high come take been were just also only from your them they that about their".split(
    " ",
  ),
);

function snapShortAlias(word) {
  let best = null;
  let bestDist = Infinity;
  let second = Infinity;
  for (const alias of ALIASES) {
    if (alias[0] !== word[0]) continue;
    if (Math.abs(alias.length - word.length) > 1) continue;
    const dist = editDistance(word, alias);
    if (dist < bestDist) {
      second = bestDist;
      bestDist = dist;
      best = alias;
    } else if (dist < second) {
      second = dist;
    }
  }
  if (best && bestDist <= 1 && second - bestDist >= 1) return best;
  return word;
}

function snapToAlias(word) {
  if (ALIASES.includes(word) || SNAP_SKIP.has(word) || word.length < 4) return word;
  if (word.length <= 5) return snapShortAlias(word);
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
