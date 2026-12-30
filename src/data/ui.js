// All interface text. Drill text lives in scenarios.json.
export const LANGS=[['en','English'],['hi','हिंदी'],['kn','ಕನ್ನಡ']]

export const UI={
 en:{practice:'PRACTICE ONLY',
  back:'Back',home:'Home',language:'Language',selected:'Selected',
  homeTitle:'Choose a practice',homeText:'Learn to spot a scam, safely.',steps:n=>n===1?'1 step':`${n} steps`,
  introTitle:'This is practice',intro:['Nothing here is real. No money can be lost.','Never enter real details.','Choose what you would really do. Take your time.','You can go back and change an answer.'],start:'Start',
  step:(n,all)=>`Step ${n} of ${all}`,choose:'What would you do?',
  leaveTitle:'Stop this practice?',leaveText:'Your answers so far will be cleared.',stay:'Keep practising',leave:'Stop and go home',
  play:'Play voice',type:'Or type your reply',typeHint:"Your words are sent to Google's AI. Do not type personal details.",typeEmpty:'Write a reply first, or choose a button above.',
  send:'Send',wait:'Waiting…',off:'Typed replies are not available now. Please choose a button above.',go:'Continue',score:'Your score',sign:'Warning sign',help:'Lost money or shared details? Call 1930 and your bank.',again:'Try another drill',tip:'Tip'},
 hi:{practice:'सिर्फ़ अभ्यास',
  back:'पीछे',home:'होम',language:'भाषा',selected:'चुनी हुई',
  homeTitle:'एक अभ्यास चुनें',homeText:'ठगी को सुरक्षित तरीके से पहचानना सीखें।',steps:n=>`${n} चरण`,
  introTitle:'यह सिर्फ़ अभ्यास है',intro:['यहाँ कुछ भी असली नहीं है। आपके पैसे नहीं जाएँगे।','असली जानकारी न डालें।','वही चुनें जो आप सच में करेंगे। आराम से सोचें।','आप पीछे जाकर अपना जवाब बदल सकते हैं।'],start:'शुरू करें',
  step:(n,all)=>`चरण ${n} / ${all}`,choose:'आप क्या करेंगे?',
  leaveTitle:'अभ्यास बंद करें?',leaveText:'अब तक के आपके जवाब मिट जाएँगे।',stay:'अभ्यास जारी रखें',leave:'बंद करके होम पर जाएँ',
  play:'आवाज़ सुनें',type:'या अपना जवाब लिखें',typeHint:'आपका लिखा जवाब Google के AI को भेजा जाता है। निजी जानकारी न लिखें।',typeEmpty:'पहले जवाब लिखें, या ऊपर कोई बटन चुनें।',
  send:'भेजें',wait:'रुकिए…',off:'लिखकर जवाब देना अभी उपलब्ध नहीं है। ऊपर कोई बटन चुनें।',go:'आगे बढ़ें',score:'आपका स्कोर',sign:'खतरे का संकेत',help:'पैसे गए या जानकारी दी? 1930 और अपने बैंक को कॉल करें।',again:'दूसरा अभ्यास करें',tip:'सुझाव'},
 kn:{practice:'ಕೇವಲ ಅಭ್ಯಾಸ',
  back:'ಹಿಂದೆ',home:'ಮುಖಪುಟ',language:'ಭಾಷೆ',selected:'ಆಯ್ಕೆಯಾಗಿದೆ',
  homeTitle:'ಒಂದು ಅಭ್ಯಾಸ ಆರಿಸಿ',homeText:'ವಂಚನೆಯನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಗುರುತಿಸಲು ಕಲಿಯಿರಿ.',steps:n=>`${n} ಹಂತ`,
  introTitle:'ಇದು ಕೇವಲ ಅಭ್ಯಾಸ',intro:['ಇಲ್ಲಿ ಯಾವುದೂ ನಿಜವಲ್ಲ. ನಿಮ್ಮ ಹಣ ಹೋಗುವುದಿಲ್ಲ.','ನಿಜವಾದ ವಿವರ ಹಾಕಬೇಡಿ.','ನೀವು ನಿಜವಾಗಿ ಮಾಡುವುದನ್ನೇ ಆರಿಸಿ. ನಿಧಾನವಾಗಿ ಯೋಚಿಸಿ.','ಹಿಂದೆ ಹೋಗಿ ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಬದಲಾಯಿಸಬಹುದು.'],start:'ಪ್ರಾರಂಭಿಸಿ',
  step:(n,all)=>`ಹಂತ ${n} / ${all}`,choose:'ನೀವು ಏನು ಮಾಡುತ್ತೀರಿ?',
  leaveTitle:'ಅಭ್ಯಾಸ ನಿಲ್ಲಿಸಬೇಕೇ?',leaveText:'ಇಲ್ಲಿಯವರೆಗಿನ ನಿಮ್ಮ ಉತ್ತರಗಳು ಅಳಿಸಿಹೋಗುತ್ತವೆ.',stay:'ಅಭ್ಯಾಸ ಮುಂದುವರಿಸಿ',leave:'ನಿಲ್ಲಿಸಿ ಮುಖಪುಟಕ್ಕೆ ಹೋಗಿ',
  play:'ಧ್ವನಿ ಕೇಳಿ',type:'ಅಥವಾ ನಿಮ್ಮ ಉತ್ತರ ಬರೆಯಿರಿ',typeHint:'ನೀವು ಬರೆದದ್ದನ್ನು Google ನ AI ಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ. ವೈಯಕ್ತಿಕ ವಿವರ ಬರೆಯಬೇಡಿ.',typeEmpty:'ಮೊದಲು ಉತ್ತರ ಬರೆಯಿರಿ, ಅಥವಾ ಮೇಲಿನ ಬಟನ್ ಆಯ್ಕೆಮಾಡಿ.',
  send:'ಕಳುಹಿಸಿ',wait:'ನಿರೀಕ್ಷಿಸಿ…',off:'ಬರೆದು ಉತ್ತರಿಸುವುದು ಈಗ ಲಭ್ಯವಿಲ್ಲ. ಮೇಲಿನ ಬಟನ್ ಆಯ್ಕೆಮಾಡಿ.',go:'ಮುಂದುವರಿಸಿ',score:'ನಿಮ್ಮ ಅಂಕ',sign:'ಅಪಾಯದ ಸೂಚನೆ',help:'ಹಣ ಹೋಯಿತೇ ಅಥವಾ ವಿವರ ಹಂಚಿದಿರಾ? 1930 ಮತ್ತು ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ಗೆ ಕರೆ ಮಾಡಿ.',again:'ಮತ್ತೊಂದು ಅಭ್ಯಾಸ',tip:'ಸಲಹೆ'}}
