import "./lib/env.js";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { applyUtterance, blockers, chooseMedicine, parseCapture, patchMedicine } from "./lib/parse.js";
import { answerQuestion, voiceNote } from "./lib/qa.js";
import { synthesize } from "./lib/speak.js";
import { addInbox, approve, keys, reset, saveDraft, snapshot, updateVisit } from "./lib/store.js";
import { speechStatus, transcribeWav } from "./lib/transcribe.js";

const root = fileURLToPath(new URL(".", import.meta.url));
const publicDir = join(root, "public");
const port = Number(process.env.PORT || 3000);

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
};

function send(res, status, body, type = "application/json; charset=utf-8") {
  const payload = Buffer.isBuffer(body) || typeof body === "string" ? body : JSON.stringify(body);
  res.writeHead(status, {
    "content-type": type,
    "cache-control": "no-store",
  });
  res.end(payload);
}

function statePayload() {
  return { ...snapshot(), keys: keys(), speech: speechStatus() };
}

function withNarration(extra) {
  const current = snapshot();
  const ready = !current.blockers?.length && current.prescription?.medicines?.length;
  return {
    ...statePayload(),
    ...extra,
    narration: ready ? voiceNote(current.visit, current.prescription) : "",
  };
}

async function readRaw(req, limit) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) throw new Error("Recording too long");
    chunks.push(chunk);
  }
  return Buffer.concat(chunks);
}

async function readJson(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 100_000) throw new Error("Body too large");
    chunks.push(chunk);
  }
  if (!chunks.length) return {};
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

async function serveStatic(res, urlPath) {
  const requested = (urlPath === "/" ? "index.html" : urlPath).replace(/^\/+/, "");
  const filePath = normalize(join(publicDir, requested));
  if (!filePath.startsWith(`${publicDir}/`)) {
    send(res, 403, { error: "Forbidden" });
    return;
  }
  try {
    const body = await readFile(filePath);
    send(res, 200, body, types[extname(filePath)] || "application/octet-stream");
  } catch {
    send(res, 404, { error: "Not found" });
  }
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url || "/", "http://localhost");
  try {
    if (req.method === "GET" && url.pathname === "/api/state") {
      send(res, 200, statePayload());
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/reset") {
      reset();
      send(res, 200, statePayload());
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/visit") {
      updateVisit(await readJson(req));
      send(res, 200, statePayload());
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/speak") {
      const body = await readJson(req);
      const audio = await synthesize(body.text || "", body.language || "hi");
      send(res, 200, { audio: audio.toString("base64"), speech: speechStatus() });
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/transcribe") {
      const audio = await readRaw(req, 8_000_000);
      const text = await transcribeWav(audio, url.searchParams.get("language") || "hi");
      send(res, 200, { text, speech: speechStatus() });
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/parse") {
      const body = await readJson(req);
      const result = parseCapture(body.transcript || "");
      if (!result.ok) {
        send(res, 200, { ...statePayload(), ok: false, prompt: result.prompt });
        return;
      }
      saveDraft(result);
      send(res, 200, withNarration({ ok: true, prompt: result.prompt }));
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/correct") {
      const body = await readJson(req);
      const current = snapshot();
      const result = applyUtterance(current.prescription, body.utterance || "");
      if (result.action === "approve") {
        const voice = voiceNote(current.visit, result.prescription);
        const sent = approve(voice);
        send(res, sent.ok ? 200 : 400, sent.ok ? { ...statePayload(), ok: true } : { ...sent.state, ok: false, error: sent.error });
        return;
      }
      if (result.prescription) saveDraft(result);
      send(res, 200, withNarration({ ok: result.ok, prompt: result.prompt }));
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/choose") {
      const body = await readJson(req);
      const result = chooseMedicine(snapshot().prescription, body.key, body.medicineId);
      if (result.prescription) saveDraft(result);
      send(res, 200, withNarration({ ok: result.ok, prompt: result.prompt }));
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/patch") {
      const body = await readJson(req);
      const result = patchMedicine(snapshot().prescription, body.key, body);
      if (result.prescription) saveDraft(result);
      send(res, 200, withNarration({ ok: result.ok, prompt: result.prompt }));
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/approve") {
      const current = snapshot();
      const problems = blockers(current.prescription);
      if (problems.length) {
        send(res, 400, { ...current, keys: keys(), ok: false, error: problems[0], blockers: problems });
        return;
      }
      const voice = voiceNote(current.visit, current.prescription);
      const sent = approve(voice);
      send(res, sent.ok ? 200 : 400, sent.ok ? { ...statePayload(), ok: true } : { ok: false, error: sent.error });
      return;
    }
    if (req.method === "POST" && url.pathname === "/api/ask") {
      const body = await readJson(req);
      const current = snapshot();
      const approved = current.status === "sent" ? current.prescription : null;
      const answer = answerQuestion(approved, body.question || "", current.visit);
      if (answer.flag) addInbox(answer.flag);
      const note =
        current.visit.language !== "hi" && current.visit.language !== "en" && !keys().sarvam
          ? "Sarvam key not set. Answering in Hindi."
          : "";
      send(res, 200, { ...statePayload(), ok: true, answer: answer.text, kind: answer.kind, note });
      return;
    }
    if (req.method === "GET") {
      await serveStatic(res, url.pathname);
      return;
    }
    send(res, 404, { error: "Not found" });
  } catch (error) {
    send(res, 400, { error: error.message || "Bad request" });
  }
});

server.listen(port, "0.0.0.0", () => {
  console.log(`WisprMD listening on ${port}`);
  console.log(speechStatus() === "ready" ? "Sarvam speech ready" : "Sarvam key not set");
});
