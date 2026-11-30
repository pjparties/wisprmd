# WisprMD

Voice-first prescription prototype for a short clinic visit. The doctor speaks. WisprMD turns that into medicine cards, reads them back, and — after an explicit approve — puts a Hindi voice note on a mock WhatsApp phone. The patient can ask, out loud, which pill is before food.

No API keys are required.

## Run

```bash
docker compose up --build
```

Open http://localhost:3000

This starts with no `.env` file. The main screen shows `LLM key not set`, `WhatsApp key not set`, and `Sarvam key not set`. Spoken audio is transcribed on this machine with Whisper, so medicine names are not left to the browser. The first recording downloads that model once. Sample lines under the red button run the whole visit with no microphone.

Copy `.env.example` to `.env` only if you want the status chips to see placeholder keys. Do not commit real keys. Keyed services are not called; a set key still stays on this machine, and WhatsApp remains the mock phone.

## Try the visit

1. **Fever visit** — Paracetamol 650 TDS after food for 5 days, Pantop 40 before breakfast. Duration is yellow. Tap `10 din` on Pantop, then **Approve and send**.
2. **BP visit** — blue Amlodipine after food, white Telmisartan at night. Approve, open **Patient**, and tap `Ye neeli goli khane se pehle leni hai ya baad mein?`
3. **Noisy, dose missed** — keeps what was heard and blocks send until the yellow fields are filled.
4. **Unclear name** — asks Pantoprazole or Pentids instead of guessing.

Patient questions are answered only from the approved parchi. A sugar question and “saans nahi aa rahi” are handled on purpose: one is refused, the other says to call 108.

Audio is not stored. Restarting the container clears the visit.

## Tests

```bash
node --test
```
