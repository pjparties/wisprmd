import { speechKeyterms } from "./meds.js";

const ENDPOINT = "https://api.sarvam.ai/speech-to-text";

const LANGUAGE = {
  hi: "hi-IN",
  en: "en-IN",
  mr: "mr-IN",
  ta: "ta-IN",
};

export function speechStatus() {
  return process.env.SARVAM_API_KEY ? "ready" : "missing";
}

export function sarvamLanguage(language) {
  return LANGUAGE[language] || "hi-IN";
}

export function sarvamFields(language) {
  return {
    model: "saaras:v4",
    mode: "codemix",
    language_code: sarvamLanguage(language),
    keyterms: JSON.stringify(speechKeyterms()),
  };
}

function multipart(fields, file) {
  const boundary = `----wisprmd${Date.now().toString(16)}`;
  const chunks = [];
  for (const [name, value] of Object.entries(fields)) {
    chunks.push(
      Buffer.from(
        `--${boundary}\r\nContent-Disposition: form-data; name="${name}"\r\n\r\n${value}\r\n`,
      ),
    );
  }
  chunks.push(
    Buffer.from(
      `--${boundary}\r\nContent-Disposition: form-data; name="file"; filename="visit.wav"\r\nContent-Type: audio/wav\r\n\r\n`,
    ),
  );
  chunks.push(file);
  chunks.push(Buffer.from(`\r\n--${boundary}--\r\n`));
  return {
    body: Buffer.concat(chunks),
    contentType: `multipart/form-data; boundary=${boundary}`,
  };
}

function sarvamError(status, payload) {
  const message = payload?.error?.message || payload?.message;
  if (status === 403) return "Sarvam rejected the API key.";
  if (status === 429) return "Sarvam quota is used up.";
  if (typeof message === "string" && message.trim()) return message.trim();
  return `Sarvam could not transcribe (${status}).`;
}

export async function transcribeWav(buffer, language = "hi", options = {}) {
  const apiKey = options.apiKey ?? process.env.SARVAM_API_KEY;
  if (!apiKey) {
    throw new Error("Sarvam key not set. Add SARVAM_API_KEY to .env and restart.");
  }
  if (!buffer?.length || buffer.length < 8000) {
    return "";
  }
  const fetchImpl = options.fetch ?? fetch;
  const { body, contentType } = multipart(sarvamFields(language), buffer);
  let response;
  try {
    response = await fetchImpl(ENDPOINT, {
      method: "POST",
      headers: {
        "api-subscription-key": apiKey,
        "content-type": contentType,
      },
      body,
      signal: AbortSignal.timeout(25_000),
    });
  } catch (error) {
    if (error?.name === "TimeoutError" || error?.name === "AbortError") {
      throw new Error("Sarvam took too long. Speak a shorter line and tap Ruko.");
    }
    throw new Error("Could not reach Sarvam. Check the network and try again.");
  }
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(sarvamError(response.status, payload));
  return String(payload.transcript || "")
    .replace(/\s+/g, " ")
    .trim();
}
