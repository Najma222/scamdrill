<div align="center">

# 📞 ScamDrill

**Practise a scam call, safely, before a real one comes.**

Pick up a pretend call, decide what to say, and learn the tricks scammers use.<br>
Made for older people, first-time smartphone users, and anyone who answers a little too quickly.

**[Try it live](https://scamdrill-bice.vercel.app)**

![React 18](https://img.shields.io/badge/React-18-1f4fd8)
![Vite 5](https://img.shields.io/badge/Vite-5-1f4fd8)
![Voices by Sarvam AI](https://img.shields.io/badge/Voices-Sarvam_AI-1f4fd8)
![AI replies by Google Gemini](https://img.shields.io/badge/AI_replies-Google_Gemini-1f4fd8)
![English, Hindi, Kannada](https://img.shields.io/badge/English_%7C_हिंदी_%7C_ಕನ್ನಡ-101828)

<img src="docs/screenshots/home.png" width="24%" alt="Home screen with a large Take a call button and a card for each call"> <img src="docs/screenshots/ai-call.png" width="24%" alt="AI call: the caller has spoken and the screen says Your turn, speak now"> <img src="docs/screenshots/call.png" width="24%" alt="Call with ready replies: the caller's words in large text and three replies"> <img src="docs/screenshots/result.png" width="24%" alt="Result with a score and four bars showing how you did">

<br><br>
<img src="docs/screenshots/desktop.png" width="98%" alt="On a computer: the caller and Hang up on the left, captions and replies on the right">

</div>

## Why

Reading "never share your OTP" is easy. Remembering it while a stern voice says your account closes in ten minutes is hard. ScamDrill lets people feel that pressure once, in a place where nothing can go wrong.

## What it does

- **Six full calls**, each 6 to 8 turns, from a friendly hello to the trap.
- **Talk with an AI caller**, in any of the six calls. Speak or type in your own words, and the caller answers what you said. It lasts up to 8 turns.
- **Or choose from ready replies.** These calls use recorded voices and need no AI.
- **Different every time.** Opening lines, pressure lines and reply order change, and your answers change what the caller says. "Take a call" never repeats the last one.
- **Hang up whenever you like.** Declining or ending a call counts as a success.
- **Kind feedback**, never shaming. Ready-reply calls explain each answer as you go.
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
| **[Sarvam AI](https://www.sarvam.ai/)** (Bulbul v3 text-to-speech) | Natural caller voices in English, Hindi and Kannada. Scripted lines are made once and saved as MP3s, so those calls need no Sarvam key. In the AI call, Sarvam also turns your speech into text (Saaras v4) and speaks the caller's new lines |
| **[Google Gemini](https://ai.google.dev/)** | Writes the AI caller's words, and names the kind of each spoken or typed reply (refuse, question, vague, agree or share). The stages, the ending and the score are worked out by code |
| **[Upstash Redis](https://upstash.com/)** | Counts the day's AI calls and voice credit |
| **Vercel functions** (`api/`) | Keep the Gemini, Sarvam and Upstash keys off the browser |

**AI calls have a daily limit**, shared by everyone: 20 calls and ₹60 of voice credit a day, and 5 calls per internet connection. It resets at midnight, India time. When it is reached, the app offers the same call with recorded voices, which has no limit.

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

No keys are needed for calls with ready replies. To try typed replies too:

1. Copy `.env.example` to `.env` and add your Gemini key.
2. Restart `npm run dev`. It runs the server functions on your computer.

The AI caller works only on the deployed site for now, because it needs the daily counter (see Deploy).

Never commit `.env`.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the app |
| `npm run build` | Builds it for the web |
| `npm run check:calls` | Checks languages, call length and masked numbers |
| `npm run check:score` | Plays every call five ways and checks the scores |
| `npm run voices` | Lists missing recordings and their character count. Sends nothing |
| `npm run voices -- --yes` | Makes the missing recordings with Sarvam (needs `SARVAM_API_KEY`) |

**Deploy:** import the repo in Vercel and add `GEMINI_API_KEY` and `GEMINI_MODEL`. For the AI caller, also:

1. Add `SARVAM_API_KEY`. Without it, the caller uses the device's voice and you reply by typing or buttons.
2. In **Storage**, add **Upstash for Redis** (the free plan is enough) and connect it to the project. It sets `KV_REST_API_URL` and `KV_REST_API_TOKEN`.
3. Redeploy. Without the store, AI calls stay off and all other calls still work.

The limits are at the top of `api/_limit.js`.

## What's next

- [ ] A "That's suspicious" button during calls
- [ ] Genuine calls, so people learn to check rather than fear every call
- [ ] More scenarios, and passport stamps

## Credits

Voices by [Sarvam AI](https://www.sarvam.ai/). Typeface: [Anek](https://fonts.google.com/specimen/Anek+Latin) by Ek Type, under the Open Font License.
