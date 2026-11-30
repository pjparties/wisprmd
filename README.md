# WisprMD

Voice-first prescription prototype for a short clinic visit. The doctor speaks. WisprMD turns that into medicine cards, reads them back, and — after an explicit approve — puts a Hindi voice note on a mock WhatsApp phone. The patient can ask, out loud, which pill is before food.

The microphone uses Sarvam Saaras. Sample visits under the red button run with no key.

## Run

```bash
docker compose up --build
```

Open http://localhost:3000

This starts with no `.env` file. The main screen shows `Sarvam speech needs a key`. Sample lines under the red button still run the whole visit with no microphone.

For live speech, copy `.env.example` to `.env` and set `SARVAM_API_KEY`. Restart, then hard-refresh. Boliye sends the recording to Sarvam Saaras (`saaras:v4`, code-mixed Hindi and English) with the medicine list as keyterms. The transcript comes back to this machine and is parsed here. When the card is complete, Sarvam Bulbul reads the diagnosis and the medicines aloud. Audio is not stored. Do not commit `.env`.

WhatsApp stays the mock phone. The LLM is not called.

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
