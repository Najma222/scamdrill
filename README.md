# ScamDrill

Practise handling scam calls and messages safely, in English, Hindi and Kannada.

ScamDrill is for older people, people new to digital payments, and anyone who tends to answer quickly. It feels like a real call, but every screen says **PRACTICE ONLY**. There is no login: everyone is a guest and each practice starts fresh.

## What you can practise

| Practice | Type |
| --- | --- |
| Ration card call | Longer call, 6 to 8 turns, changes with your choices |
| Police call | Short drill, 3 steps |
| Bank KYC message | Short drill, 2 steps |
| UPI request | Short drill, 1 step |

In the longer call you can answer, decline, question the caller, check for yourself or hang up at any turn. Hanging up early counts as a success. The result shows where the trap was, which tricks were used, and one sentence to say next time.

## Safety and privacy

- No real calls, SMS, payments or working scam links. Organisations and numbers are made up.
- The app never asks for an OTP, PIN, Aadhaar, bank or card number.
- The optional guest name stays in memory. It is not saved, spoken in audio or sent anywhere.
- Only the chosen language is remembered on the device.
- Typed replies are optional and go to Google's Gemini. In the longer calls, the guest name and numbers of 4 or more digits are removed on the device first. Don't type real details.

If you have lost money to a scam in India, call **1930** and your bank.

## Run it

You need Node.js 22.9 or newer.

```bash
npm install
npm run dev
```

All button choices work this way, with no keys needed.

### Typed replies (optional)

1. Copy `.env.example` to `.env` and add your Gemini key.
2. Run `npx vercel dev`.

Without AI, the app asks people to use the buttons instead. Never commit `.env`.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the app for development |
| `npm run build` | Build for production |
| `npm run check:calls` | Check every call: 3 languages, 6 to 8 turns, masked numbers |
| `npm run voices` | Show missing voice files and the character count. Sends nothing |
| `npm run voices -- --yes` | Create the missing voice files (needs `SARVAM_API_KEY`) |

## Deploy

Import the repo in Vercel and add `GEMINI_API_KEY` and `GEMINI_MODEL` as environment variables. The Sarvam key is not needed there.

## Built with

React, Vite, one Vercel function (`api/chat.js`), Google Gemini for typed replies, and Sarvam for recorded voices. Some illustrations are from [unDraw](https://undraw.co).

More detail is in [docs/PRD.md](docs/PRD.md).
