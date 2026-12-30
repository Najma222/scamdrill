<div align="center">

# 📞 ScamDrill

**Practise a scam call, safely, before a real one comes.**

Pick up a pretend call, decide what to say, and learn the tricks scammers use.<br>
Made for older people, first-time smartphone users, and anyone who answers a little too quickly.

![React 18](https://img.shields.io/badge/React-18-1f4fd8)
![Vite 5](https://img.shields.io/badge/Vite-5-1f4fd8)
![Voices by Sarvam AI](https://img.shields.io/badge/Voices-Sarvam_AI-1f4fd8)
![Replies by Google Gemini](https://img.shields.io/badge/Typed_replies-Google_Gemini-1f4fd8)
![English, Hindi, Kannada](https://img.shields.io/badge/English_%7C_हिंदी_%7C_ಕನ್ನಡ-101828)

<img src="docs/screenshots/home.png" width="24%" alt="Home screen with a large Take a call button and a card for each call"> <img src="docs/screenshots/ringing.png" width="24%" alt="Incoming practice call with Decline and Answer"> <img src="docs/screenshots/call.png" width="24%" alt="During a call: the caller's words in large text and three replies"> <img src="docs/screenshots/result.png" width="24%" alt="Result with a score and a sentence to say next time">

<br><br>
<img src="docs/screenshots/desktop.png" width="98%" alt="On a computer: the caller and Hang up on the left, captions and replies on the right">

</div>

## Why

Reading "never share your OTP" is easy. Remembering it while a stern voice says your account closes in ten minutes is hard. ScamDrill lets people feel that pressure once, in a place where nothing can go wrong.

## What it does

- **Six full calls**, each 6 to 8 turns, from a friendly hello to the trap.
- **Different every time.** Opening lines, pressure lines and reply order change, and your answers change what the caller says. "Take a call" never repeats the last one.
- **Hang up whenever you like.** Declining or ending a call counts as a success.
- **Kind feedback** after each reply, never shaming.
- **A clear result:** where the trap was, which tricks were used, and one sentence to say next time, with a timeline of the whole call.
- **Fits any screen:** a phone layout, and a two-sided one for laptops and large monitors.
- **Three levels:** Easy shows clues, Medium has none, and Tricky has a calmer caller.
- **English, Hindi and Kannada**, with light and dark screens.

| Call | How it tries to trick you |
| --- | --- |
| 🌾 Ration card | A surprise benefit, then an OTP or a link |
| 📦 Parcel and fake police | "Digital arrest", secrecy and a transfer |
| 🏦 Bank KYC | A blocked account, then an OTP or a link |
| 💸 Money sent by mistake | A sad story, then your UPI PIN |
| 💡 Electricity cut tonight | A threat, then an app or a tiny payment |
| 💼 Job with a fee | Easy money, then a "refundable" fee |

The research behind them is in [docs/SCENARIOS.md](docs/SCENARIOS.md).

## How it works

<img src="docs/how-it-works.svg" width="100%" alt="Take a call. It rings: decline to go to the result, or answer. The caller speaks, you choose or type a reply and get feedback, then the next turn begins. Hanging up, or the end of the call, leads to the result and score.">

| Part | Used for |
| --- | --- |
| **React and Vite** | The app |
| **[Sarvam AI](https://www.sarvam.ai/)** (Bulbul v3 text-to-speech) | Natural caller voices in English, Hindi and Kannada. They are made once and saved as MP3s, so scripted calls need no Sarvam key. The live AI call also uses Sarvam to hear the user (Saaras v4) and to speak |
| **[Google Gemini](https://ai.google.dev/)** | Names the kind of an optional typed reply (refuse, question, vague, agree or share). The score itself is worked out by code |
| **Vercel functions** (`api/`) | Keep the Gemini and Sarvam keys off the browser |

If a line has no saved recording yet, the device's own voice reads it. If there is no voice or no AI, captions and buttons still work.

## Safety and privacy

- **PRACTICE ONLY** stays on every screen.
- No login and no accounts. Everyone is a guest.
- No real calls, payments, installs or links. Organisations and numbers are made up.
- The app never asks for a real OTP, PIN, Aadhaar, bank or card number.
- The optional guest name stays in memory. It is never saved, spoken aloud or sent.
- In the live AI call, your voice goes to Sarvam to become text. The app asks before using the microphone and does not keep recordings. To count AI calls, it stores a scrambled form of your internet address for up to 2 days.
- Typed and spoken replies go to Google's Gemini as text. The guest name and long numbers are removed from that text first. Even so, don't say or type real details.
- Only the chosen language and the last score of each call are remembered, on the device. Replies are never saved.

> **Lost money or shared details in India?** Call **1930** and your bank straight away.

## Accessibility

Large text, tap targets of at least 56px, visible focus, full keyboard use, no time limits, and no movement when reduced motion is on. Shortcuts: `1` `2` `3` to reply, `R` to replay, `Esc` to go back. Leaving a call always asks first.

## Run it

You need [Node.js](https://nodejs.org/) 22.9 or newer.

```bash
git clone https://github.com/Najma222/scamdrill.git
cd scamdrill
npm install
npm run dev
```

No keys are needed for the calls. To try typed replies too:

1. Copy `.env.example` to `.env` and add your Gemini key.
2. Restart `npm run dev`. It runs the typed-reply function on your computer.

Never commit `.env`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the app |
| `npm run build` | Builds it for the web |
| `npm run check:calls` | Checks languages, call length and masked numbers |
| `npm run check:score` | Plays every call five ways and checks the scores |
| `npm run voices` | Lists missing recordings and their character count. Sends nothing |
| `npm run voices -- --yes` | Makes the missing recordings with Sarvam (needs `SARVAM_API_KEY`) |

**Deploy:** import the repo in Vercel, then add `GEMINI_API_KEY` and `GEMINI_MODEL`. The live AI call also needs `SARVAM_API_KEY`; without it, the caller uses the device's voice and you reply by typing or buttons.

**Daily limit for AI calls:** 20 a day for the whole site, 5 per visitor, and at most ₹60 of voice credit a day. The count needs a free Redis store: in Vercel, add **Upstash Redis** to the project (it sets `KV_REST_API_URL` and `KV_REST_API_TOKEN`), then redeploy. Without the store, AI calls stay off and scripted calls still work.

## What's next

- [ ] Spoken AI calls for every scam (the electricity call is first)
- [ ] A "That's suspicious" button during calls
- [ ] Genuine calls, so people learn to check rather than fear every call
- [ ] More scenarios, and passport stamps

## Credits

Voices by [Sarvam AI](https://www.sarvam.ai/). Typeface: [Anek](https://fonts.google.com/specimen/Anek+Latin) by Ek Type, under the Open Font License.
