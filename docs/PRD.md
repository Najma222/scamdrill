# PRD: ScamDrill (updated 29 Dec 2026)

## Goal and users
Elderly people and others new to digital scams practise responding safely.

## Dates (IST)
Round 2: 29 Dec 11:59 PM. Round 3: 30 Dec to 1 Jan (GitHub, live link, video), only if shortlisted.

## Already in the starter
Home with "Take a call" (never the last call again), six full calls of 6 to 8 turns, guest name, three levels, random lines and shuffled choices, score ring, trap and tricks on the result, typed AI reply with button fallback. English, Hindi and Kannada. Light and dark. Result timeline. Two-sided layout from 900px wide; Hang up is always on screen.
Next: spoken replies, "That's suspicious" button, genuine calls, more scenarios, passport stamps.

## Flow
Language (first visit) -> home -> "This is practice" -> guest name and level -> ringing -> call (listen, reply, feedback) x 6 to 8 -> result -> same call again, or another. During a call the logo, Back, Home, Esc and the browser's back button ask "Stop this call?"; there you can also change the last answer, which removes its points. Hang up never asks.

## Live AI call (electricity scam only, for now)
Setup (warning, privacy note, level) -> microphone permission, or type -> ringing -> up to 8 turns -> result.
- Loop: caller speaks -> microphone opens -> user speaks -> Sarvam turns it into text -> Gemini names the reply and writes the caller's next words -> Sarvam speaks them. The microphone is never open while the caller speaks, and is released after every reply.
- The app controls the stages (PLAN in src/lib/call.js), the score and the end. Gemini returns only user_intent, caller_line, tactic and suggested_replies.
- Listening ends after 1.8 seconds of silence, 9 seconds without speech, or 20 seconds. Not heard or unclear: ask once more, then buttons or typing. Never scored.
- AI slower than 6 seconds: the caller uses a script line. Voice failing: the phone's voice, then "Tap to hear".
- Names, and numbers in digits or words, are removed before Gemini. Recordings and words are never saved or logged.
- Server functions: api/start.js, api/live.js, api/listen.js, api/say.js. Only lines our server wrote can be spoken.
- Daily limit (api/_limit.js): 20 AI calls and Rs 60 of Sarvam credit a day for the whole site, and 5 calls per visitor, by the date in India. Whichever comes first stops new calls. api/start.js counts the call and gives a pass; the other three refuse without one. One call can use at most 20 AI answers, 10 spoken lines (1200 letters) and 16 recordings (160 seconds), about Rs 5.
- The counts are kept in Upstash Redis. If the store is missing or down, nothing paid runs; scripted calls still work. Visitors are told apart by a scrambled form of their internet address, deleted within 2 days, so people sharing a connection share the 5 calls.

## Rules
- Guest only: no login or accounts. Every practice starts fresh.
- Calls are longer, natural conversations. The caller opens by name (an optional guest nickname, kept in memory and shown only in captions; never saved, spoken in audio or sent) ("Hello, is this ...?") because real scammers often know it.
- Score, always worked out by code (src/lib/score.js): refuse or check 100, question 70, vague 45, agree 15, share, pay or install 0. Stage weights: greeting 5, familiarity 10, hook 15, pressure 25, trap 45; turns in one stage are averaged. Stages never reached count as 100, so hanging up early is rewarded. Decline scores 100. Falling for the trap: at most 40. Genuine calls use a table where asking and checking both score 100. AI only names the kind of a typed reply; unclear replies are never scored.
- The result shows up to four bars (only what the call tested), the costliest reply, the best move and the change since the last try.
- "Practice only" on every screen. Fictional names. No real data collected. Only the chosen language and the last score of each call are remembered, on the device.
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
Real calls or SMS, accounts, user database, scam detection.

## Credits
Illustrations: unDraw (undraw.co).

## Voices
Sarvam Bulbul v3. Run `npm run voices` once; MP3s are saved in public/audio and committed. The scripted calls need no Sarvam key on the live site; the live AI call does (SARVAM_API_KEY). AI replies use the browser voice, which may lack Hindi or Kannada on some devices. Have Hindi and Kannada text checked by a fluent speaker.
