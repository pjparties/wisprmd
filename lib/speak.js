const ENDPOINT = "https://api.sarvam.ai/text-to-speech";

const LANGUAGE = {
  hi: "hi-IN",
  en: "en-IN",
  mr: "mr-IN",
  ta: "ta-IN",
};

export function speechRequest(text, language = "hi") {
  const code = LANGUAGE[language] || (String(language).includes("-") ? language : "hi-IN");
  return {
    text: String(text || "").replace(/\s+/g, " ").trim().slice(0, 2500),
    language_code: code,
    model: "bulbul:v4-flash",
    speaker: code === "en-IN" ? "ritu_en_medical" : code === "mr-IN" ? "ritu_mr_narration" : code === "ta-IN" ? "gokul_ta_narration" : "ritu_hi_medical",
    pace: 0.95,
    enable_preprocessing: true,
  };
}

function sarvamError(status, payload) {
  const message = payload?.error?.message || payload?.message;
  if (status === 403) return "Sarvam rejected the API key.";
  if (status === 429) return "Sarvam quota is used up.";
  if (typeof message === "string" && message.trim()) {
    const clean = message.trim();
    return clean.length > 180 ? "Sarvam could not speak that line." : clean;
  }
  return `Sarvam could not speak (${status}).`;
}

export async function synthesize(text, language = "hi", options = {}) {
  const apiKey = options.apiKey ?? process.env.SARVAM_API_KEY;
  const request = speechRequest(text, language);
  if (!request.text) throw new Error("Nothing to speak.");
  if (!apiKey) throw new Error("Sarvam key not set. Add SARVAM_API_KEY to .env and restart.");
  const fetchImpl = options.fetch ?? fetch;
  let response;
  try {
    response = await fetchImpl(ENDPOINT, {
      method: "POST",
      headers: {
        "api-subscription-key": apiKey,
        "content-type": "application/json",
      },
      body: JSON.stringify(request),
      signal: AbortSignal.timeout(25_000),
    });
  } catch (error) {
    if (error?.name === "TimeoutError" || error?.name === "AbortError") {
      throw new Error("Sarvam took too long to speak. Try again.");
    }
    throw new Error("Could not reach Sarvam. Check the network and try again.");
  }
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(sarvamError(response.status, payload));
  const audio = Buffer.from(String(payload.audios?.[0] || ""), "base64");
  if (audio.length < 44) throw new Error("Sarvam returned no audio.");
  return audio;
}
