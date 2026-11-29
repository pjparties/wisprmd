const clinicPhone = "011-4000-0000";

function fresh() {
  return {
    visit: {
      patientName: "Ramesh Kumar",
      phone: "+91 98100 00000",
      language: "hi",
      age: 58,
      doctor: "Dr Sharma",
      clinicPhone,
    },
    prescription: null,
    readback: "",
    prompt: "",
    blockers: [],
    status: "idle",
    messages: [],
    inbox: [],
  };
}

let db = fresh();

export function snapshot() {
  return structuredClone(db);
}

export function reset() {
  db = fresh();
  return snapshot();
}

export function updateVisit(patch) {
  db.visit = {
    ...db.visit,
    patientName: patch.patientName?.trim() || db.visit.patientName,
    phone: patch.phone?.trim() || db.visit.phone,
    language: ["hi", "en", "mr", "ta"].includes(patch.language) ? patch.language : db.visit.language,
  };
  return snapshot();
}

export function saveDraft(result) {
  db.prescription = result.prescription;
  db.readback = result.readback || "";
  db.prompt = result.prompt || "";
  db.blockers = result.blockers || [];
  db.status = "draft";
  return snapshot();
}

export function approve(voiceText) {
  if (!db.prescription) return { ok: false, error: "Nothing to send" };
  if (db.blockers?.length) return { ok: false, error: "Resolve the yellow fields first", state: snapshot() };
  db.status = "sent";
  db.messages.push({
    id: `m-${db.messages.length + 1}`,
    to: db.visit.phone,
    patientName: db.visit.patientName,
    at: new Date().toISOString(),
    text: voiceText,
    voiceText,
    diagnosis: db.prescription.diagnosis,
    medicines: db.prescription.medicines,
  });
  return { ok: true, state: snapshot() };
}

export function addInbox(flag) {
  if (!flag) return snapshot();
  db.inbox.unshift({
    id: `q-${db.inbox.length + 1}`,
    at: new Date().toISOString(),
    level: flag.level,
    text: flag.text,
  });
  return snapshot();
}

export function keys() {
  return {
    llm: Boolean(process.env.LLM_API_KEY),
    whatsapp: Boolean(process.env.WHATSAPP_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID),
    sarvam: Boolean(process.env.SARVAM_API_KEY),
  };
}
