# PRD: ScamDrill (updated 29 Dec 2026)

## Goal and users
Elderly people and others new to digital scams practise responding safely.

## Dates (IST)
Round 2: 29 Dec 11:59 PM. Round 3: 30 Dec to 1 Jan (GitHub, live link, video), only if shortlisted.

## Already in the starter
Home with "Take a call" (never the last call again), six full calls of 6 to 8 turns, guest name, three levels, random lines and shuffled choices, score ring, trap and tricks on the result, typed AI reply with button fallback. English, Hindi and Kannada. Light and dark. Result timeline. Two-sided layout from 900px wide; Hang up is always on screen.
Next: spoken replies, "That's suspicious" button, genuine calls, more scenarios, passport stamps.

## Flow
Language (first visit) -> home -> "This is practice" -> guest name and level -> ringing -> call (listen, reply, feedback) x 6 to 8 -> result -> same call again, or another. Back undoes the last choice and its points.

## Rules
- Guest only: no login or accounts. Every practice starts fresh.
- Calls are longer, natural conversations. The caller opens by name (an optional guest nickname, kept in memory and shown only in captions; never saved, spoken in audio or sent) ("Hello, is this ...?") because real scammers often know it.
- Safe 2, unsure 1, risky 0. Score = earned / maximum, calculated by code. In typed replies AI only picks the category. Longer calls: hanging up or declining without a risky choice scores 100; falling for the trap is capped at 40.
- "Practice only" on every screen. Fictional names. No real data collected. Only the chosen language is remembered, on the device.
- The API key stays in the serverless function.
- Free-tier Gemini inputs may be used by Google: never type personal details.

## Step by step
1. Install Node.js (current LTS) and Git.
2. Unzip, open a terminal in the folder, run `npm install`.
3. `npm run dev` and test the button drills (typed replies will not work here).
4. Create a free key in Google AI Studio. Copy `.env.example` to `.env` and paste it.
5. Add the Gemini key to `.env`, restart `npm run dev` and test typed replies.
6. Push to a public GitHub repo. Check that `.env` is not in it.
7. Import the repo in Vercel, add GEMINI_API_KEY and GEMINI_MODEL in Environment Variables, deploy.
8. Open the live link on a phone in a private window.

## Next work, in order
1. Test all drills with AI on and off.
2. One more language (Hindi or Kannada): add translated text, set the voice language, pass it to api/chat.js.
3. Larger text toggle and keyboard check.
4. Ask 3-5 people to try it, with consent; fix what confuses them.
5. Record a 2-minute video: problem 20s, drill with a mistake 60s, result 25s, impact 15s.

## Done when
- All drills finish on a phone, with AI on and off.
- No key in the repo or browser.
- A first-time user finishes without help.

## Not building
Real calls or SMS, accounts, database, scam detection.

## Credits
Illustrations: unDraw (undraw.co).

## Voices
Sarvam Bulbul v3. Run `npm run voices` once; MP3s are saved in public/audio and committed. No Sarvam key is needed on the live site. AI replies use the browser voice, which may lack Hindi or Kannada on some devices. Have Hindi and Kannada text checked by a fluent speaker.
