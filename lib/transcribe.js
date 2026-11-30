import { env, pipeline } from "@xenova/transformers";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
env.cacheDir = process.env.MODEL_CACHE || join(root, ".cache");
env.allowLocalModels = true;

let status = "loading";
let transcriberPromise;

function load() {
  if (!transcriberPromise) {
    transcriberPromise = pipeline("automatic-speech-recognition", "Xenova/whisper-base")
      .then((transcriber) => {
        status = "ready";
        console.log("Local speech model ready");
        return transcriber;
      })
      .catch((error) => {
        status = "error";
        transcriberPromise = null;
        throw error;
      });
  }
  return transcriberPromise;
}

export function warmupSpeech() {
  load().catch((error) => {
    console.error("Speech model failed to load:", error.message);
  });
}

export function speechStatus() {
  return status;
}

function resample(input, fromRate, toRate) {
  if (fromRate === toRate) return input;
  const length = Math.max(1, Math.round((input.length * toRate) / fromRate));
  const output = new Float32Array(length);
  for (let index = 0; index < length; index += 1) {
    const position = (index * fromRate) / toRate;
    const left = Math.floor(position);
    const fraction = position - left;
    const a = input[left] || 0;
    const b = input[Math.min(left + 1, input.length - 1)] || a;
    output[index] = a + (b - a) * fraction;
  }
  return output;
}

function wavToMono(buffer) {
  if (buffer.length < 44 || buffer.toString("ascii", 0, 4) !== "RIFF") {
    throw new Error("Recording was not a wav file");
  }
  const view = new DataView(buffer.buffer, buffer.byteOffset, buffer.byteLength);
  let offset = 12;
  let channels = 1;
  let sampleRate = 16000;
  let bits = 16;
  let dataOffset = -1;
  let dataSize = 0;
  while (offset + 8 <= buffer.length) {
    const id = buffer.toString("ascii", offset, offset + 4);
    const size = view.getUint32(offset + 4, true);
    const start = offset + 8;
    if (id === "fmt ") {
      channels = view.getUint16(start + 2, true);
      sampleRate = view.getUint32(start + 4, true);
      bits = view.getUint16(start + 14, true);
    } else if (id === "data") {
      dataOffset = start;
      dataSize = size;
      break;
    }
    offset = start + size + (size % 2);
  }
  if (dataOffset < 0) throw new Error("Recording had no audio");
  if (bits !== 16) throw new Error("Recording must be 16-bit audio");
  const frames = Math.floor(dataSize / (2 * channels));
  const mono = new Float32Array(frames);
  for (let frame = 0; frame < frames; frame += 1) {
    let sum = 0;
    for (let channel = 0; channel < channels; channel += 1) {
      sum += view.getInt16(dataOffset + (frame * channels + channel) * 2, true);
    }
    mono[frame] = sum / channels / 32768;
  }
  return resample(mono, sampleRate, 16000);
}

const WHISPER_LANGUAGE = {
  hi: "hindi",
  en: "english",
  mr: "marathi",
  ta: "tamil",
};

export async function transcribeWav(buffer, language = "hi") {
  const audio = wavToMono(buffer);
  if (audio.length < 16000 * 0.3) {
    return "";
  }
  const transcriber = await load();
  const result = await transcriber(audio, {
    language: WHISPER_LANGUAGE[language] || "hindi",
    task: "transcribe",
  });
  return String(result?.text || "")
    .replace(/\[(?:blank|silence|music)[^\]]*\]/gi, "")
    .replace(/\((?:blank|silence)[^)]*\)/gi, "")
    .trim();
}
