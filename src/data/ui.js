// All interface text. Call text lives in calls.json and parts.json.
export const LANGS=[['en','English'],['hi','हिंदी'],['kn','ಕನ್ನಡ']]

export const UI={
 "en": {
  "practice": "PRACTICE ONLY",
  "back": "Back",
  "home": "Home",
  "language": "Language",
  "selected": "Selected",
  "introTitle": "This is practice",
  "intro": [
   "Nothing here is real. No money can be lost.",
   "Never enter real details.",
   "Choose what you would really do. Take your time.",
   "You can go back and change an answer."
  ],
  "start": "Start",
  "leaveTitle": "Stop this call?",
  "leaveText": "Your answers so far will be cleared.",
  "stay": "Keep going",
  "leave": "Stop call",
  "type": "Or type your reply",
  "typeHint": "Your words are sent to Google's AI. Don't type real details.",
  "typeEmpty": "Write a reply first, or choose a button above.",
  "send": "Send",
  "wait": "Waiting…",
  "off": "Typed replies are not available right now. Choose a reply above, or try again.",
  "go": "Continue",
  "score": "Your score",
  "help": "Lost money or shared details? Call 1930 and your bank.",
  "call": {
   "length": "6 to 8 turns",
   "setup": "Before the call",
   "name": "Guest name (a nickname is fine)",
   "nameHint": "The caller will use it. It stays on this screen and is never saved.",
   "nameBad": "Please use letters only, no numbers.",
   "skip": "Skip",
   "level": "How hard?",
   "levels": {
    "easy": [
     "Easy",
     "Shows a clue on each turn"
    ],
    "medium": [
     "Medium",
     "No clues"
    ],
    "tricky": [
     "Tricky",
     "A calm, polite caller"
    ]
   },
   "incoming": "Incoming practice call",
   "unknown": "Unknown caller",
   "ringHint": "Take your time. It will keep ringing.",
   "answer": "Answer",
   "decline": "Decline",
   "hangup": "Hang up",
   "onCall": "Practice call",
   "caller": "Caller",
   "you": "You",
   "clue": "Clue",
   "replay": "Play again",
   "soundOff": "Turn sound off",
   "soundOn": "Turn sound on",
   "moods": {
    "safe": "Safe choice",
    "unsure": "Be careful",
    "risky": "Risky choice"
   },
   "end": {
    "decline": [
     "Well done. You declined.",
     "You never have to answer an unknown number."
    ],
    "hangup": [
     "Well done. You hung up.",
     "Ending the call is always a good answer. You do not need to be polite."
    ],
    "finished": [
     "You did not fall for the trap",
     "The caller got no code or money from you. Next time you can hang up sooner."
    ],
    "trapped": [
     "Let's try once more",
     "Nothing was lost. This trick fools many careful people."
    ]
   },
   "trapTitle": "Where the trap was",
   "before": "You left before the caller got that far.",
   "tactics": {
    "familiarity": "Acting familiar",
    "urgency": "Making you rush",
    "fear": "Scaring you",
    "reward": "Offering a reward",
    "secrecy": "Asking for secrecy",
    "details": "Using your details to win trust",
    "authority": "Claiming to be official",
    "fakeproof": "Showing fake proof",
    "pity": "Playing on your kindness",
    "questions": "Asking small questions first",
    "code": "Asking for your OTP",
    "pin": "Asking for your PIN",
    "link": "Sending you a link",
    "app": "Asking you to install an app",
    "payment": "Asking you to pay"
   },
   "sayTitle": "Say this next time",
   "retry": "Try this call again",
   "speaking": "Caller is speaking",
   "say": "What do you say?",
   "type": "Type a reply instead",
   "timeline": "How the call went",
   "hungup": "You hung up",
   "keys": "Keyboard: 1, 2, 3 to reply. R to play again. Esc to go back.",
   "declined": "You declined the call",
   "barsTitle": "How you did",
   "bars": {
    "calm": "Stayed calm under pressure",
    "checked": "Checked for yourself",
    "details": "Protected details",
    "ended": "Ended the call in time"
   },
   "worst": "What cost you most",
   "best": "Your best move",
   "instead": "Safer to say:",
   "better": "{n} points better than last time ({p}%)",
   "same": "Same as last time ({p}%)",
   "lower": "Last time you scored {p}%. Every try helps.",
   "tapHear": "Tap to hear",
   "unheard": {
    "blocked": "The sound did not play. Tap the button, or read the words above.",
    "novoice": "This phone has no voice for this language. Please read the words above."
   },
   "unscored": "Not scored"
  },
  "heroTitle": "Practise a scam call, safely",
  "heroText": "We pick one for you. Nothing is real.",
  "take": "Take a call",
  "or": "Or choose one",
  "surprise": [
   "A surprise call",
   "You will find out who it is when you answer."
  ],
  "another": "Take a different call",
  "answerThis": "Answer this call",
  "undo": "Change my last answer",
  "unclear": "That was not clear, so it was not scored. Try again, or choose a reply above.",
  "live": {
   "scripted": "Practise this call without AI",
   "blocked": {"site": ["Today's AI calls are finished", "ScamDrill can make only a few AI calls each day, and all of them have been used. New ones start after midnight, India time. You can still practise this call now with recorded voices."], "you": ["You have used today's 3 AI calls", "Well done for practising. You can have 3 more tomorrow. People who share your internet connection share these calls too. You can still practise this call now with recorded voices."], "down": ["AI calls are taking a break", "The AI caller is not available right now. You can still practise this call with recorded voices."]},
   "start": "Talk with an AI caller",
   "buttons": "Choose replies instead",
   "title": "Talk with an AI caller",
   "how": "The caller speaks, then you answer in your own words. It lasts up to 8 turns. Hang up whenever you like.",
   "warn": "Don't say or type real names, numbers, OTPs or bank details.",
   "privacy": "Your voice goes to Sarvam to become text. The text goes to Google's AI, which writes the caller's words. We do not keep your voice or your words.",
   "allow": "Use the microphone",
   "asking": "Waiting for permission…",
   "typeInstead": "Type instead",
   "speaking": "Caller speaking",
   "thinking": "Thinking",
   "yours": "Your turn",
   "speakNow": "Your turn, speak now",
   "done": "I'm done",
   "speak": "Tap to speak",
   "orChoose": "Or choose a reply",
   "again": "I did not catch that. Please say it once more.",
   "useButtons": "Still not clear. Choose a reply or type instead.",
   "noMic": "The microphone is not available. Choose a reply or type instead.",
   "noListen": "Listening is not working right now. Choose a reply or type instead.",
   "slow": "The AI was slow, so the caller used a ready-made line.",
   "slowUnscored": "The AI was slow, so the caller used a ready-made line. Your last reply was not scored."
  }
 },
 "hi": {
  "practice": "सिर्फ़ अभ्यास",
  "back": "पीछे",
  "home": "होम",
  "language": "भाषा",
  "selected": "चुनी हुई",
  "introTitle": "यह सिर्फ़ अभ्यास है",
  "intro": [
   "यहाँ कुछ भी असली नहीं है। आपके पैसे नहीं जाएँगे।",
   "असली जानकारी न डालें।",
   "वही चुनें जो आप सच में करेंगे। आराम से सोचें।",
   "आप पीछे जाकर अपना जवाब बदल सकते हैं।"
  ],
  "start": "शुरू करें",
  "leaveTitle": "यह कॉल बंद करें?",
  "leaveText": "अब तक के आपके जवाब मिट जाएँगे।",
  "stay": "जारी रखें",
  "leave": "कॉल बंद करें",
  "type": "या अपना जवाब लिखें",
  "typeHint": "आपका लिखा जवाब Google के AI को भेजा जाता है। निजी जानकारी न लिखें।",
  "typeEmpty": "पहले जवाब लिखें, या ऊपर कोई बटन चुनें।",
  "send": "भेजें",
  "wait": "रुकिए…",
  "off": "लिखकर जवाब देना अभी उपलब्ध नहीं है। ऊपर से जवाब चुनें, या फिर कोशिश करें।",
  "go": "आगे बढ़ें",
  "score": "आपका स्कोर",
  "help": "पैसे गए या जानकारी दी? 1930 और अपने बैंक को कॉल करें।",
  "call": {
   "length": "6 से 8 बार बातचीत",
   "setup": "कॉल से पहले",
   "name": "मेहमान का नाम (उपनाम भी ठीक है)",
   "nameHint": "फ़ोन करने वाला यही नाम लेगा। यह इसी स्क्रीन पर रहता है, कहीं सेव नहीं होता।",
   "nameBad": "सिर्फ़ अक्षर लिखें, अंक नहीं।",
   "skip": "छोड़ें",
   "level": "कितना कठिन?",
   "levels": {
    "easy": [
     "आसान",
     "हर बार एक संकेत दिखेगा"
    ],
    "medium": [
     "मध्यम",
     "कोई संकेत नहीं"
    ],
    "tricky": [
     "मुश्किल",
     "शांत और विनम्र कॉलर"
    ]
   },
   "incoming": "अभ्यास कॉल आ रही है",
   "unknown": "अनजान कॉलर",
   "ringHint": "आराम से सोचें। घंटी बजती रहेगी।",
   "answer": "उठाएँ",
   "decline": "काट दें",
   "hangup": "फ़ोन काटें",
   "onCall": "अभ्यास कॉल",
   "caller": "कॉलर",
   "you": "आप",
   "clue": "संकेत",
   "replay": "फिर सुनें",
   "soundOff": "आवाज़ बंद करें",
   "soundOn": "आवाज़ चालू करें",
   "moods": {
    "safe": "सुरक्षित जवाब",
    "unsure": "सावधान रहें",
    "risky": "जोखिम भरा जवाब"
   },
   "end": {
    "decline": [
     "शाबाश। आपने कॉल काट दी।",
     "अनजान नंबर उठाना ज़रूरी नहीं है।"
    ],
    "hangup": [
     "शाबाश। आपने फ़ोन काट दिया।",
     "फ़ोन काटना हमेशा अच्छा जवाब है। विनम्र रहना ज़रूरी नहीं।"
    ],
    "finished": [
     "आप जाल में नहीं फँसे",
     "फ़ोन करने वाले को आपसे न कोड मिला, न पैसे। अगली बार आप और जल्दी फ़ोन काट सकते हैं।"
    ],
    "trapped": [
     "चलिए, एक बार और कोशिश करें",
     "कोई नुकसान नहीं हुआ। इस चाल में कई सावधान लोग भी फँस जाते हैं।"
    ]
   },
   "trapTitle": "जाल कहाँ था",
   "before": "कॉलर के वहाँ पहुँचने से पहले ही आपने बात खत्म कर दी।",
   "tactics": {
    "familiarity": "जान-पहचान जताना",
    "urgency": "जल्दी मचाना",
    "fear": "डराना",
    "reward": "इनाम का लालच",
    "secrecy": "बात छिपाने को कहना",
    "details": "आपकी जानकारी से भरोसा जीतना",
    "authority": "खुद को अधिकारी बताना",
    "fakeproof": "नकली सबूत दिखाना",
    "pity": "आपकी दया का फ़ायदा उठाना",
    "questions": "पहले छोटे सवाल पूछना",
    "code": "आपका OTP माँगना",
    "pin": "आपका PIN माँगना",
    "link": "लिंक भेजना",
    "app": "ऐप डालने को कहना",
    "payment": "पैसे माँगना"
   },
   "sayTitle": "अगली बार यह कहें",
   "retry": "यही कॉल फिर आज़माएँ",
   "speaking": "कॉलर बोल रहा है",
   "say": "आप क्या कहेंगे?",
   "type": "लिखकर जवाब दें",
   "timeline": "कॉल कैसे चली",
   "hungup": "आपने फ़ोन काट दिया",
   "keys": "कीबोर्ड: जवाब के लिए 1, 2, 3। फिर सुनने के लिए R। पीछे जाने के लिए Esc।",
   "declined": "आपने कॉल नहीं उठाई",
   "barsTitle": "आपने कैसा किया",
   "bars": {
    "calm": "दबाव में शांत रहे",
    "checked": "खुद जाँच की बात की",
    "details": "अपनी जानकारी बचाई",
    "ended": "समय पर कॉल खत्म की"
   },
   "worst": "सबसे ज़्यादा नुकसान यहाँ हुआ",
   "best": "आपका सबसे अच्छा कदम",
   "instead": "यह कहना ज़्यादा सुरक्षित है:",
   "better": "पिछली बार ({p}%) से {n} अंक ज़्यादा",
   "same": "पिछली बार जितना ही ({p}%)",
   "lower": "पिछली बार आपको {p}% मिले थे। हर कोशिश काम आती है।",
   "tapHear": "सुनने के लिए दबाएँ",
   "unheard": {
    "blocked": "आवाज़ नहीं चली। बटन दबाएँ, या ऊपर लिखे शब्द पढ़ें।",
    "novoice": "इस फ़ोन में हिंदी आवाज़ नहीं है। कृपया ऊपर लिखे शब्द पढ़ें।"
   },
   "unscored": "अंक नहीं गिने गए"
  },
  "heroTitle": "ठगी वाली कॉल का सुरक्षित अभ्यास",
  "heroText": "कॉल हम चुनेंगे। कुछ भी असली नहीं है।",
  "take": "कॉल लें",
  "or": "या खुद चुनें",
  "surprise": [
   "अचानक आई कॉल",
   "कौन है, यह कॉल उठाने पर पता चलेगा।"
  ],
  "another": "कोई दूसरी कॉल लें",
  "answerThis": "यह कॉल उठाएँ",
  "undo": "पिछला जवाब बदलें",
  "unclear": "जवाब साफ़ नहीं था, इसलिए उसके अंक नहीं गिने गए। फिर से लिखें, या ऊपर से जवाब चुनें।",
  "live": {
   "scripted": "यह कॉल AI के बिना करें",
   "blocked": {"site": ["आज की AI कॉल पूरी हो गई हैं", "ScamDrill में रोज़ कुछ ही AI कॉल हो सकती हैं, और आज की सभी हो चुकी हैं। नई कॉल रात 12 बजे के बाद शुरू होंगी। आप यह अभ्यास अभी भी रिकॉर्ड की हुई आवाज़ों के साथ कर सकते हैं।"], "you": ["आपकी आज की 3 AI कॉल पूरी हो गई हैं", "अभ्यास करने के लिए शाबाश। कल आप 3 कॉल और कर सकते हैं। एक ही इंटरनेट कनेक्शन वाले लोगों की कॉल साथ में गिनी जाती हैं। आप यह अभ्यास अभी भी रिकॉर्ड की हुई आवाज़ों के साथ कर सकते हैं।"], "down": ["AI कॉल अभी बंद हैं", "AI कॉलर अभी उपलब्ध नहीं है। आप यह अभ्यास रिकॉर्ड की हुई आवाज़ों के साथ कर सकते हैं।"]},
   "start": "AI कॉलर से बात करें",
   "buttons": "इसके बजाय जवाब चुनें",
   "title": "AI कॉलर से बात करें",
   "how": "पहले कॉलर बोलेगा, फिर आप अपने शब्दों में जवाब दें। बातचीत ज़्यादा से ज़्यादा 8 बार चलेगी। जब चाहें फ़ोन काट दें।",
   "warn": "असली नाम, नंबर, OTP या बैंक की जानकारी न बोलें, न लिखें।",
   "privacy": "आपकी आवाज़ को लिखित शब्दों में बदलने के लिए Sarvam को भेजा जाता है। वे शब्द Google के AI को जाते हैं, जो कॉलर की बात लिखता है। हम आपकी आवाज़ या शब्द नहीं रखते।",
   "allow": "माइक इस्तेमाल करें",
   "asking": "अनुमति का इंतज़ार…",
   "typeInstead": "लिखकर जवाब दें",
   "speaking": "कॉलर बोल रहा है",
   "thinking": "सोच रहा है",
   "yours": "आपकी बारी",
   "speakNow": "आपकी बारी, अब बोलिए",
   "done": "बोल लिया",
   "speak": "बोलने के लिए दबाएँ",
   "orChoose": "या जवाब चुनें",
   "again": "ठीक से सुनाई नहीं दिया। कृपया एक बार फिर बोलिए।",
   "useButtons": "अब भी साफ़ नहीं हुआ। जवाब चुनें या लिखें।",
   "noMic": "माइक नहीं चल रहा। जवाब चुनें या लिखें।",
   "noListen": "अभी आवाज़ सुनना काम नहीं कर रहा। जवाब चुनें या लिखें।",
   "slow": "AI को देर हुई, इसलिए कॉलर ने पहले से तैयार बात कही।",
   "slowUnscored": "AI को देर हुई, इसलिए कॉलर ने पहले से तैयार बात कही। आपके पिछले जवाब के अंक नहीं गिने गए।"
  }
 },
 "kn": {
  "practice": "ಕೇವಲ ಅಭ್ಯಾಸ",
  "back": "ಹಿಂದೆ",
  "home": "ಮುಖಪುಟ",
  "language": "ಭಾಷೆ",
  "selected": "ಆಯ್ಕೆಯಾಗಿದೆ",
  "introTitle": "ಇದು ಕೇವಲ ಅಭ್ಯಾಸ",
  "intro": [
   "ಇಲ್ಲಿ ಯಾವುದೂ ನಿಜವಲ್ಲ. ನಿಮ್ಮ ಹಣ ಹೋಗುವುದಿಲ್ಲ.",
   "ನಿಜವಾದ ವಿವರ ಹಾಕಬೇಡಿ.",
   "ನೀವು ನಿಜವಾಗಿ ಮಾಡುವುದನ್ನೇ ಆರಿಸಿ. ನಿಧಾನವಾಗಿ ಯೋಚಿಸಿ.",
   "ಹಿಂದೆ ಹೋಗಿ ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಬದಲಾಯಿಸಬಹುದು."
  ],
  "start": "ಪ್ರಾರಂಭಿಸಿ",
  "leaveTitle": "ಈ ಕರೆ ನಿಲ್ಲಿಸಬೇಕೇ?",
  "leaveText": "ಇಲ್ಲಿಯವರೆಗಿನ ನಿಮ್ಮ ಉತ್ತರಗಳು ಅಳಿಸಿಹೋಗುತ್ತವೆ.",
  "stay": "ಮುಂದುವರಿಸಿ",
  "leave": "ಕರೆ ನಿಲ್ಲಿಸಿ",
  "type": "ಅಥವಾ ನಿಮ್ಮ ಉತ್ತರ ಬರೆಯಿರಿ",
  "typeHint": "ನೀವು ಬರೆದದ್ದನ್ನು Google ನ AI ಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ. ವೈಯಕ್ತಿಕ ವಿವರ ಬರೆಯಬೇಡಿ.",
  "typeEmpty": "ಮೊದಲು ಉತ್ತರ ಬರೆಯಿರಿ, ಅಥವಾ ಮೇಲಿನ ಬಟನ್ ಆಯ್ಕೆಮಾಡಿ.",
  "send": "ಕಳುಹಿಸಿ",
  "wait": "ನಿರೀಕ್ಷಿಸಿ…",
  "off": "ಬರೆದು ಉತ್ತರಿಸುವುದು ಈಗ ಲಭ್ಯವಿಲ್ಲ. ಮೇಲಿನ ಉತ್ತರ ಆಯ್ಕೆಮಾಡಿ, ಅಥವಾ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
  "go": "ಮುಂದುವರಿಸಿ",
  "score": "ನಿಮ್ಮ ಅಂಕ",
  "help": "ಹಣ ಹೋಯಿತೇ ಅಥವಾ ವಿವರ ಹಂಚಿದಿರಾ? 1930 ಮತ್ತು ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ಗೆ ಕರೆ ಮಾಡಿ.",
  "call": {
   "length": "6 ರಿಂದ 8 ಬಾರಿ ಮಾತು",
   "setup": "ಕರೆಗೂ ಮೊದಲು",
   "name": "ಅತಿಥಿ ಹೆಸರು (ಅಡ್ಡಹೆಸರೂ ಸರಿ)",
   "nameHint": "ಕರೆ ಮಾಡುವವರು ಈ ಹೆಸರು ಬಳಸುತ್ತಾರೆ. ಇದು ಈ ಪರದೆಯಲ್ಲೇ ಇರುತ್ತದೆ, ಎಲ್ಲಿಯೂ ಉಳಿಸುವುದಿಲ್ಲ.",
   "nameBad": "ಅಕ್ಷರಗಳನ್ನು ಮಾತ್ರ ಬರೆಯಿರಿ, ಅಂಕಿಗಳು ಬೇಡ.",
   "skip": "ಬಿಟ್ಟುಬಿಡಿ",
   "level": "ಎಷ್ಟು ಕಷ್ಟ?",
   "levels": {
    "easy": [
     "ಸುಲಭ",
     "ಪ್ರತಿ ಬಾರಿ ಒಂದು ಸುಳಿವು ಕಾಣುತ್ತದೆ"
    ],
    "medium": [
     "ಮಧ್ಯಮ",
     "ಸುಳಿವು ಇಲ್ಲ"
    ],
    "tricky": [
     "ಕಠಿಣ",
     "ಶಾಂತ, ವಿನಯದ ಕರೆದಾರ"
    ]
   },
   "incoming": "ಅಭ್ಯಾಸದ ಕರೆ ಬರುತ್ತಿದೆ",
   "unknown": "ಅಪರಿಚಿತ ಕರೆ",
   "ringHint": "ನಿಧಾನವಾಗಿ ಯೋಚಿಸಿ. ರಿಂಗ್ ಆಗುತ್ತಲೇ ಇರುತ್ತದೆ.",
   "answer": "ಸ್ವೀಕರಿಸಿ",
   "decline": "ತಿರಸ್ಕರಿಸಿ",
   "hangup": "ಕರೆ ಮುಗಿಸಿ",
   "onCall": "ಅಭ್ಯಾಸದ ಕರೆ",
   "caller": "ಕರೆ ಮಾಡಿದವರು",
   "you": "ನೀವು",
   "clue": "ಸುಳಿವು",
   "replay": "ಮತ್ತೆ ಕೇಳಿ",
   "soundOff": "ಧ್ವನಿ ಆಫ್ ಮಾಡಿ",
   "soundOn": "ಧ್ವನಿ ಆನ್ ಮಾಡಿ",
   "moods": {
    "safe": "ಸುರಕ್ಷಿತ ಆಯ್ಕೆ",
    "unsure": "ಎಚ್ಚರ ಇರಲಿ",
    "risky": "ಅಪಾಯದ ಆಯ್ಕೆ"
   },
   "end": {
    "decline": [
     "ಶಭಾಷ್. ನೀವು ಕರೆ ತಿರಸ್ಕರಿಸಿದಿರಿ.",
     "ಅಪರಿಚಿತ ಸಂಖ್ಯೆಯ ಕರೆ ಸ್ವೀಕರಿಸಲೇಬೇಕೆಂದಿಲ್ಲ."
    ],
    "hangup": [
     "ಶಭಾಷ್. ನೀವು ಕರೆ ಮುಗಿಸಿದಿರಿ.",
     "ಕರೆ ಮುಗಿಸುವುದು ಯಾವಾಗಲೂ ಒಳ್ಳೆಯ ಉತ್ತರ. ವಿನಯ ತೋರಲೇಬೇಕೆಂದಿಲ್ಲ."
    ],
    "finished": [
     "ನೀವು ಬಲೆಗೆ ಬೀಳಲಿಲ್ಲ",
     "ಕರೆ ಮಾಡಿದವರಿಗೆ ನಿಮ್ಮಿಂದ ಕೋಡ್ ಅಥವಾ ಹಣ ಸಿಗಲಿಲ್ಲ. ಮುಂದಿನ ಬಾರಿ ಇನ್ನೂ ಬೇಗ ಕರೆ ಕಟ್ ಮಾಡಬಹುದು."
    ],
    "trapped": [
     "ಇನ್ನೊಮ್ಮೆ ಪ್ರಯತ್ನಿಸೋಣ",
     "ಏನೂ ನಷ್ಟವಾಗಿಲ್ಲ. ಜಾಗರೂಕರಾದ ಅನೇಕರೂ ಈ ತಂತ್ರಕ್ಕೆ ಮೋಸಹೋಗುತ್ತಾರೆ."
    ]
   },
   "trapTitle": "ಬಲೆ ಎಲ್ಲಿತ್ತು",
   "before": "ಕರೆ ಮಾಡಿದವರು ಅಲ್ಲಿಗೆ ಬರುವ ಮೊದಲೇ ನೀವು ಮುಗಿಸಿದಿರಿ.",
   "tactics": {
    "familiarity": "ಪರಿಚಯ ಇರುವಂತೆ ನಟಿಸುವುದು",
    "urgency": "ಅವಸರ ಮಾಡುವುದು",
    "fear": "ಹೆದರಿಸುವುದು",
    "reward": "ಬಹುಮಾನದ ಆಮಿಷ",
    "secrecy": "ಗುಟ್ಟಾಗಿಡಲು ಹೇಳುವುದು",
    "details": "ನಿಮ್ಮ ವಿವರ ಹೇಳಿ ನಂಬಿಕೆ ಗಳಿಸುವುದು",
    "authority": "ಅಧಿಕೃತ ವ್ಯಕ್ತಿ ಎಂದು ಹೇಳಿಕೊಳ್ಳುವುದು",
    "fakeproof": "ನಕಲಿ ಸಾಕ್ಷಿ ತೋರಿಸುವುದು",
    "pity": "ನಿಮ್ಮ ಕರುಣೆಯ ಲಾಭ ಪಡೆಯುವುದು",
    "questions": "ಮೊದಲು ಸಣ್ಣ ಪ್ರಶ್ನೆ ಕೇಳುವುದು",
    "code": "ನಿಮ್ಮ OTP ಕೇಳುವುದು",
    "pin": "ನಿಮ್ಮ PIN ಕೇಳುವುದು",
    "link": "ಲಿಂಕ್ ಕಳುಹಿಸುವುದು",
    "app": "ಆ್ಯಪ್ ಹಾಕಲು ಹೇಳುವುದು",
    "payment": "ಹಣ ಕೇಳುವುದು"
   },
   "sayTitle": "ಮುಂದಿನ ಬಾರಿ ಹೀಗೆ ಹೇಳಿ",
   "retry": "ಇದೇ ಕರೆ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
   "speaking": "ಕರೆ ಮಾಡಿದವರು ಮಾತನಾಡುತ್ತಿದ್ದಾರೆ",
   "say": "ನೀವು ಏನು ಹೇಳುತ್ತೀರಿ?",
   "type": "ಬರೆದು ಉತ್ತರಿಸಿ",
   "timeline": "ಕರೆ ಹೇಗೆ ನಡೆಯಿತು",
   "hungup": "ನೀವು ಕರೆ ಮುಗಿಸಿದಿರಿ",
   "keys": "ಕೀಬೋರ್ಡ್: ಉತ್ತರಿಸಲು 1, 2, 3. ಮತ್ತೆ ಕೇಳಲು R. ಹಿಂದೆ ಹೋಗಲು Esc.",
   "declined": "ನೀವು ಕರೆ ಸ್ವೀಕರಿಸಲಿಲ್ಲ",
   "barsTitle": "ನೀವು ಹೇಗೆ ಮಾಡಿದಿರಿ",
   "bars": {
    "calm": "ಒತ್ತಡದಲ್ಲೂ ಶಾಂತವಾಗಿದ್ದಿರಿ",
    "checked": "ನೀವೇ ಪರಿಶೀಲಿಸುವ ಮಾತಾಡಿದಿರಿ",
    "details": "ವಿವರಗಳನ್ನು ಕಾಪಾಡಿದಿರಿ",
    "ended": "ಸಮಯಕ್ಕೆ ಕರೆ ಮುಗಿಸಿದಿರಿ"
   },
   "worst": "ಹೆಚ್ಚು ಅಂಕ ಕಳೆದದ್ದು ಇಲ್ಲಿ",
   "best": "ನಿಮ್ಮ ಅತ್ಯುತ್ತಮ ನಡೆ",
   "instead": "ಹೀಗೆ ಹೇಳುವುದು ಹೆಚ್ಚು ಸುರಕ್ಷಿತ:",
   "better": "ಕಳೆದ ಬಾರಿಗಿಂತ ({p}%) {n} ಅಂಕ ಹೆಚ್ಚು",
   "same": "ಕಳೆದ ಬಾರಿಯಷ್ಟೇ ({p}%)",
   "lower": "ಕಳೆದ ಬಾರಿ ನಿಮಗೆ {p}% ಸಿಕ್ಕಿತ್ತು. ಪ್ರತಿ ಪ್ರಯತ್ನವೂ ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
   "tapHear": "ಕೇಳಲು ಒತ್ತಿ",
   "unheard": {
    "blocked": "ಧ್ವನಿ ಬರಲಿಲ್ಲ. ಬಟನ್ ಒತ್ತಿ, ಅಥವಾ ಮೇಲಿನ ಮಾತುಗಳನ್ನು ಓದಿ.",
    "novoice": "ಈ ಫೋನ್‌ನಲ್ಲಿ ಕನ್ನಡ ಧ್ವನಿ ಇಲ್ಲ. ದಯವಿಟ್ಟು ಮೇಲಿನ ಮಾತುಗಳನ್ನು ಓದಿ."
   },
   "unscored": "ಅಂಕ ನೀಡಿಲ್ಲ"
  },
  "heroTitle": "ವಂಚನೆ ಕರೆಯ ಸುರಕ್ಷಿತ ಅಭ್ಯಾಸ",
  "heroText": "ಕರೆಯನ್ನು ನಾವೇ ಆರಿಸುತ್ತೇವೆ. ಯಾವುದೂ ನಿಜವಲ್ಲ.",
  "take": "ಕರೆ ಸ್ವೀಕರಿಸಿ",
  "or": "ಅಥವಾ ನೀವೇ ಆರಿಸಿ",
  "surprise": [
   "ಅನಿರೀಕ್ಷಿತ ಕರೆ",
   "ಯಾರೆಂದು ಕರೆ ಸ್ವೀಕರಿಸಿದಾಗ ತಿಳಿಯುತ್ತದೆ."
  ],
  "another": "ಬೇರೆ ಕರೆ ಸ್ವೀಕರಿಸಿ",
  "answerThis": "ಈ ಕರೆ ಸ್ವೀಕರಿಸಿ",
  "undo": "ಹಿಂದಿನ ಉತ್ತರ ಬದಲಿಸಿ",
  "unclear": "ಉತ್ತರ ಸ್ಪಷ್ಟವಾಗಿರಲಿಲ್ಲ, ಆದ್ದರಿಂದ ಅದಕ್ಕೆ ಅಂಕ ನೀಡಿಲ್ಲ. ಮತ್ತೆ ಬರೆಯಿರಿ, ಅಥವಾ ಮೇಲಿನ ಉತ್ತರ ಆರಿಸಿ.",
  "live": {
   "scripted": "AI ಇಲ್ಲದೆ ಈ ಕರೆ ಅಭ್ಯಾಸ ಮಾಡಿ",
   "blocked": {"site": ["ಇಂದಿನ AI ಕರೆಗಳು ಮುಗಿದಿವೆ", "ScamDrill ನಲ್ಲಿ ದಿನಕ್ಕೆ ಕೆಲವು AI ಕರೆಗಳು ಮಾತ್ರ ಸಾಧ್ಯ, ಇಂದಿನವು ಎಲ್ಲವೂ ಮುಗಿದಿವೆ. ರಾತ್ರಿ 12 ಗಂಟೆಯ ನಂತರ ಹೊಸ ಕರೆಗಳು ಸಿಗುತ್ತವೆ. ಧ್ವನಿಮುದ್ರಿತ ಕರೆಯೊಂದಿಗೆ ನೀವು ಈಗಲೂ ಅಭ್ಯಾಸ ಮಾಡಬಹುದು."], "you": ["ನಿಮ್ಮ ಇಂದಿನ 3 AI ಕರೆಗಳು ಮುಗಿದಿವೆ", "ಅಭ್ಯಾಸ ಮಾಡಿದ್ದಕ್ಕೆ ಶಭಾಷ್. ನಾಳೆ ಇನ್ನೂ 3 ಕರೆ ಮಾಡಬಹುದು. ಒಂದೇ ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕ ಬಳಸುವವರ ಕರೆಗಳನ್ನು ಒಟ್ಟಿಗೆ ಎಣಿಸಲಾಗುತ್ತದೆ. ಧ್ವನಿಮುದ್ರಿತ ಕರೆಯೊಂದಿಗೆ ನೀವು ಈಗಲೂ ಅಭ್ಯಾಸ ಮಾಡಬಹುದು."], "down": ["AI ಕರೆಗಳು ಸದ್ಯಕ್ಕೆ ಲಭ್ಯವಿಲ್ಲ", "AI ಕರೆ ಮಾಡುವವರು ಈಗ ಲಭ್ಯವಿಲ್ಲ. ಧ್ವನಿಮುದ್ರಿತ ಕರೆಯೊಂದಿಗೆ ನೀವು ಅಭ್ಯಾಸ ಮಾಡಬಹುದು."]},
   "start": "AI ಕರೆಗಾರರ ಜೊತೆ ಮಾತಾಡಿ",
   "buttons": "ಬದಲಿಗೆ ಉತ್ತರ ಆರಿಸಿ",
   "title": "AI ಕರೆಗಾರರ ಜೊತೆ ಮಾತಾಡಿ",
   "how": "ಮೊದಲು ಕರೆ ಮಾಡಿದವರು ಮಾತಾಡುತ್ತಾರೆ, ನಂತರ ನೀವು ನಿಮ್ಮ ಮಾತಿನಲ್ಲಿ ಉತ್ತರಿಸಿ. ಹೆಚ್ಚೆಂದರೆ 8 ಬಾರಿ ಮಾತುಕತೆ. ಯಾವಾಗ ಬೇಕಾದರೂ ಕರೆ ಕಟ್ ಮಾಡಿ.",
   "warn": "ನಿಜವಾದ ಹೆಸರು, ಸಂಖ್ಯೆ, OTP ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ಹೇಳಬೇಡಿ, ಬರೆಯಬೇಡಿ.",
   "privacy": "ನಿಮ್ಮ ಧ್ವನಿಯನ್ನು ಪಠ್ಯವಾಗಿಸಲು Sarvam ಗೆ ಕಳುಹಿಸುತ್ತೇವೆ. ಆ ಪಠ್ಯ Google ನ AI ಗೆ ಹೋಗುತ್ತದೆ, ಅದು ಕರೆ ಮಾಡಿದವರ ಮಾತು ಬರೆಯುತ್ತದೆ. ನಿಮ್ಮ ಧ್ವನಿ ಅಥವಾ ಮಾತುಗಳನ್ನು ನಾವು ಉಳಿಸುವುದಿಲ್ಲ.",
   "allow": "ಮೈಕ್ ಬಳಸಿ",
   "asking": "ಅನುಮತಿಗಾಗಿ ಕಾಯುತ್ತಿದೆ…",
   "typeInstead": "ಬರೆದು ಉತ್ತರಿಸಿ",
   "speaking": "ಕರೆ ಮಾಡಿದವರು ಮಾತಾಡುತ್ತಿದ್ದಾರೆ",
   "thinking": "ಯೋಚಿಸುತ್ತಿದೆ",
   "yours": "ನಿಮ್ಮ ಸರದಿ",
   "speakNow": "ನಿಮ್ಮ ಸರದಿ, ಈಗ ಮಾತಾಡಿ",
   "done": "ಮುಗಿಯಿತು",
   "speak": "ಮಾತಾಡಲು ಒತ್ತಿ",
   "orChoose": "ಅಥವಾ ಉತ್ತರ ಆರಿಸಿ",
   "again": "ಸರಿಯಾಗಿ ಕೇಳಿಸಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಇನ್ನೊಮ್ಮೆ ಹೇಳಿ.",
   "useButtons": "ಇನ್ನೂ ಸ್ಪಷ್ಟವಾಗಿಲ್ಲ. ಉತ್ತರ ಆರಿಸಿ ಅಥವಾ ಬರೆಯಿರಿ.",
   "noMic": "ಮೈಕ್ ಲಭ್ಯವಿಲ್ಲ. ಉತ್ತರ ಆರಿಸಿ ಅಥವಾ ಬರೆಯಿರಿ.",
   "noListen": "ಈಗ ಧ್ವನಿ ಕೇಳಿಸಿಕೊಳ್ಳಲು ಆಗುತ್ತಿಲ್ಲ. ಉತ್ತರ ಆರಿಸಿ ಅಥವಾ ಬರೆಯಿರಿ.",
   "slow": "AI ನಿಧಾನವಾಯಿತು, ಆದ್ದರಿಂದ ಕರೆ ಮಾಡಿದವರು ಸಿದ್ಧ ಮಾತು ಹೇಳಿದರು.",
   "slowUnscored": "AI ನಿಧಾನವಾಯಿತು, ಆದ್ದರಿಂದ ಕರೆ ಮಾಡಿದವರು ಸಿದ್ಧ ಮಾತು ಹೇಳಿದರು. ನಿಮ್ಮ ಹಿಂದಿನ ಉತ್ತರಕ್ಕೆ ಅಂಕ ನೀಡಿಲ್ಲ."
  }
 }
}
