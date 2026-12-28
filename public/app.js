import { topics, sources } from "/knowledge.js";
import { localAnswer } from "/engine.js";

const paths = {
  chat: '<path d="M20 11.5a8 8 0 0 1-8 8H5l1.5-4A8 8 0 1 1 20 11.5Z"/>',
  book: '<path d="M3 5.5c3-1.5 6-1.5 9 1v13c-3-2.5-6-2.5-9-1zM21 5.5c-3-1.5-6-1.5-9 1v13c3-2.5 6-2.5 9-1z"/>',
  message: '<path d="M4 4h16v12H9l-5 4zM8 8h8M8 12h5"/>',
  wallet: '<path d="M4 7h15a2 2 0 0 1 2 2v9H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h12v2M21 11h-5a2 2 0 0 0 0 4h5"/>',
  scale: '<path d="M12 3v17M6 21h12M4 7h16M6 7l-3 7h6zM18 7l-3 7h6z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  sprout: '<path d="M12 21v-8M12 15C5 15 3 11 3 5c6 0 10 3 9 10ZM12 12c0-6 4-9 9-9 0 6-3 10-9 10"/>',
  spark: '<path d="m12 3 1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c5 5 5 13 0 18-5-5-5-13 0-18z"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  right: '<path d="m9 6 6 6-6 6"/>',
  arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
  mic: '<rect x="9" y="3" width="6" height="12" rx="3"/><path d="M6 11a6 6 0 0 0 12 0M12 17v4m-4 0h8"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
  radio: '<circle cx="12" cy="12" r="2"/><path d="M8 8a6 6 0 0 0 0 8m8-8a6 6 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/>',
  external: '<path d="M13 5h6v6m0-6-9 9M9 5H5v14h14v-4"/>',
  volume: '<path d="M4 9h4l5-4v14l-5-4H4zM16 9a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12"/>'
};
const icon = name => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">' + (paths[name] || "") + '</svg>';
const $ = id => document.getElementById(id);
const labels = {
  en: {
    brandSub:"Cooperative assistant", workspace:"WORKSPACE", fieldReady:"Field-ready access", fieldSub:"Web, mobile & voice support", initiative:"Cooperative knowledge hub", workspaceTitle:"Workspace", language:"Language",
    heroLabel:"COOPERATIVE KNOWLEDGE HUB", heroTitle:"Your cooperative,\nunderstood.", heroDesc:"Clear guidance on laws, schemes and member services, in your language.",
    chatTitle:"Ask the assistant", chatSub:"Guidance grounded in official resources", ready:"Ready", inputHint:"Ask a question about your cooperative…", voiceInput:"Voice input", send:"Send",
    disclaimer:"General information. Verify important decisions with the relevant authority.", quickAccess:"QUICK ACCESS", explore:"Explore topics", viewLibrary:"View knowledge library",
    nav:["Assistant","Knowledge library","Grievance desk","Field guide"], welcome:"Welcome to Sahakar Setu", greeting:"Namaste! I can help you understand cooperative rules, government schemes and member services. What would you like to know?",
    chips:["Which law applies to my society?","How does crop insurance work?","How do I file a complaint?"],
    assistant:"Sahakar Setu", sources:"Official sources", listen:"Read aloud", you:"You", ask:"Ask about this topic", open:"Open guide",
    libraryIntro:"Browse the local knowledge base and open a topic for guidance and official references.",
    grievanceIntro:"Prepare a private draft for your society or the appropriate authority. Nothing is submitted from this page.",
    draftTitle:"Complaint draft", jurisdiction:"Society type", choose:"Select a type", state:"State or region", stateHint:"For example, Gujarat", issue:"What happened?", issueHint:"Describe the issue and relevant dates without personal identifiers.", outcome:"Requested resolution", outcomeHint:"What would you like the society to do?", download:"Download draft", draftNote:"Review the applicable procedure before submitting your draft. Avoid including sensitive identifiers here.", stateSoc:"State cooperative", multiSoc:"Multi-state cooperative", unsure:"Not sure",
    guideIntro:"Practical information for members and field facilitators.", budgetTitle:"Seasonal budget calculator", income:"Expected income (₹)", expenses:"Expected expenses (₹)", balance:"Estimated balance", budgetNote:"An estimate for planning only. Include all expected costs and consider an emergency buffer.",
    hardwareTitle:"Field setup", hardwareText:"Use a phone, tablet or computer with a modern browser. A microphone and speaker or headset support voice. For a shared kiosk, clear the conversation and downloaded drafts between users.",
    voiceTitle:"Voice availability", voiceText:"Speech recognition and read-aloud depend on browser and installed voices. Some browsers send speech to an online service. Text input works without microphone access.",
    voiceConfirm:"Voice recognition may send audio to your browser’s speech service. Continue?", voiceUnavailable:"Voice input is unavailable in this browser. Please type your question.", voiceError:"Voice input could not start. You can type your question.", listening:"Listening…",
    requestError:"Could not reach the assistant. Please try again.", draftSaved:"Draft downloaded.", noSpeech:"Read aloud is unavailable in this browser.", draftHeading:"Cooperative grievance draft", date:"Prepared", type:"Society type", region:"State or region", details:"Issue", resolution:"Requested resolution", draftMissing:"Complete the required fields first."
  },
  hi: {
    brandSub:"सहकारी सहायक", workspace:"कार्य क्षेत्र", fieldReady:"मैदानी उपयोग", fieldSub:"वेब, मोबाइल और आवाज़", initiative:"सहकारी ज्ञान केंद्र", workspaceTitle:"कार्य क्षेत्र", language:"भाषा",
    heroLabel:"सहकारी ज्ञान केंद्र", heroTitle:"अपनी सहकारी संस्था\nको समझें।", heroDesc:"कानून, योजनाओं और सदस्य सेवाओं की जानकारी अपनी भाषा में।",
    chatTitle:"सहायक से पूछें", chatSub:"आधिकारिक स्रोतों पर आधारित जानकारी", ready:"तैयार", inputHint:"अपनी सहकारी संस्था के बारे में पूछें…", voiceInput:"आवाज़ से पूछें", send:"भेजें",
    disclaimer:"सामान्य जानकारी। महत्वपूर्ण निर्णय संबंधित प्राधिकरण से जाँचें।", quickAccess:"त्वरित पहुँच", explore:"विषय देखें", viewLibrary:"ज्ञान संग्रह देखें",
    nav:["सहायक","ज्ञान संग्रह","शिकायत डेस्क","मैदानी मार्गदर्शिका"], welcome:"सहकार सेतु में स्वागत है", greeting:"नमस्ते! मैं सहकारी नियमों, सरकारी योजनाओं और सदस्य सेवाओं को समझने में मदद कर सकता हूँ। आप क्या जानना चाहते हैं?",
    chips:["मेरी समिति पर कौन सा कानून लागू है?","फसल बीमा कैसे काम करता है?","शिकायत कैसे दर्ज करें?"],
    assistant:"सहकार सेतु", sources:"आधिकारिक स्रोत", listen:"सुनें", you:"आप", ask:"इस विषय पर पूछें", open:"मार्गदर्शिका खोलें",
    libraryIntro:"जानकारी और आधिकारिक संदर्भों के लिए विषय चुनें।",
    grievanceIntro:"अपनी समिति या संबंधित प्राधिकरण के लिए निजी मसौदा बनाएँ। यहाँ से कुछ भेजा नहीं जाता।",
    draftTitle:"शिकायत का मसौदा", jurisdiction:"समिति का प्रकार", choose:"प्रकार चुनें", state:"राज्य या क्षेत्र", stateHint:"जैसे गुजरात", issue:"क्या हुआ?", issueHint:"निजी पहचान के बिना घटना और तारीखें लिखें।", outcome:"अपेक्षित समाधान", outcomeHint:"समिति से क्या चाहते हैं?", download:"मसौदा डाउनलोड करें", draftNote:"जमा करने से पहले लागू प्रक्रिया जाँचें। संवेदनशील पहचान यहाँ न लिखें।", stateSoc:"राज्य सहकारी समिति", multiSoc:"बहु-राज्य सहकारी समिति", unsure:"पता नहीं",
    guideIntro:"सदस्यों और मैदानी सहायकों के लिए व्यावहारिक जानकारी।", budgetTitle:"मौसमी बजट गणक", income:"अनुमानित आय (₹)", expenses:"अनुमानित खर्च (₹)", balance:"अनुमानित शेष", budgetNote:"केवल योजना के लिए अनुमान। सभी खर्च और आपात बचत पर विचार करें।",
    hardwareTitle:"मैदानी व्यवस्था", hardwareText:"आधुनिक ब्राउज़र वाला फोन, टैबलेट या कंप्यूटर इस्तेमाल करें। आवाज़ के लिए माइक्रोफोन और स्पीकर या हेडसेट चाहिए। साझा कियोस्क पर हर उपयोग के बाद बातचीत और डाउनलोड हटाएँ।",
    voiceTitle:"आवाज़ की उपलब्धता", voiceText:"आवाज़ पहचान और पढ़कर सुनाना ब्राउज़र तथा उपलब्ध आवाज़ों पर निर्भर है। कुछ ब्राउज़र आवाज़ ऑनलाइन सेवा को भेजते हैं। बिना माइक्रोफोन के लिख सकते हैं।",
    voiceConfirm:"आवाज़ ब्राउज़र की ऑनलाइन सेवा को भेजी जा सकती है। जारी रखें?", voiceUnavailable:"इस ब्राउज़र में आवाज़ उपलब्ध नहीं है। कृपया लिखें।", voiceError:"आवाज़ शुरू नहीं हुई। कृपया लिखें।", listening:"सुन रहा है…",
    requestError:"सहायक से संपर्क नहीं हुआ। फिर प्रयास करें।", draftSaved:"मसौदा डाउनलोड हुआ।", noSpeech:"इस ब्राउज़र में पढ़कर सुनाना उपलब्ध नहीं है।", draftHeading:"सहकारी शिकायत का मसौदा", date:"तारीख", type:"समिति का प्रकार", region:"राज्य या क्षेत्र", details:"समस्या", resolution:"अपेक्षित समाधान", draftMissing:"पहले आवश्यक जानकारी भरें।"
  },
  gu: {
    brandSub:"સહકારી સહાયક", workspace:"કાર્યક્ષેત્ર", fieldReady:"ક્ષેત્ર માટે તૈયાર", fieldSub:"વેબ, મોબાઇલ અને અવાજ", initiative:"સહકારી જ્ઞાન કેન્દ્ર", workspaceTitle:"કાર્યક્ષેત્ર", language:"ભાષા",
    heroLabel:"સહકારી જ્ઞાન કેન્દ્ર", heroTitle:"તમારી સહકારી સંસ્થા\nસમજો.", heroDesc:"કાયદા, યોજનાઓ અને સભ્ય સેવાઓની માહિતી તમારી ભાષામાં.",
    chatTitle:"સહાયકને પૂછો", chatSub:"સત્તાવાર સ્ત્રોતો આધારિત માહિતી", ready:"તૈયાર", inputHint:"તમારી સહકારી સંસ્થા વિશે પૂછો…", voiceInput:"અવાજથી પૂછો", send:"મોકલો",
    disclaimer:"સામાન્ય માહિતી. મહત્વના નિર્ણય માટે સંબંધિત સત્તાધિકારીને પૂછો.", quickAccess:"ઝડપી પહોંચ", explore:"વિષયો જુઓ", viewLibrary:"જ્ઞાન સંગ્રહ જુઓ",
    nav:["સહાયક","જ્ઞાન સંગ્રહ","ફરિયાદ ડેસ્ક","ક્ષેત્ર માર્ગદર્શિકા"], welcome:"સહકાર સેતુમાં સ્વાગત છે", greeting:"નમસ્તે! હું સહકારી નિયમો, સરકારી યોજનાઓ અને સભ્ય સેવાઓ સમજવામાં મદદ કરી શકું છું. તમે શું જાણવા માંગો છો?",
    chips:["મારી મંડળી પર કયો કાયદો લાગુ પડે છે?","પાક વીમો કેવી રીતે કામ કરે છે?","ફરિયાદ કેવી રીતે કરવી?"],
    assistant:"સહકાર સેતુ", sources:"સત્તાવાર સ્ત્રોતો", listen:"સાંભળો", you:"તમે", ask:"આ વિષય વિશે પૂછો", open:"માર્ગદર્શિકા ખોલો",
    libraryIntro:"માહિતી અને સત્તાવાર સંદર્ભો માટે વિષય પસંદ કરો.",
    grievanceIntro:"મંડળી અથવા યોગ્ય સત્તાધિકારી માટે ખાનગી મુસદ્દો બનાવો. અહીંથી કંઈ મોકલાતું નથી.",
    draftTitle:"ફરિયાદનો મુસદ્દો", jurisdiction:"મંડળીનો પ્રકાર", choose:"પ્રકાર પસંદ કરો", state:"રાજ્ય અથવા વિસ્તાર", stateHint:"જેમ કે ગુજરાત", issue:"શું થયું?", issueHint:"વ્યક્તિગત ઓળખ વિના ઘટના અને તારીખો લખો.", outcome:"ઇચ્છિત ઉકેલ", outcomeHint:"મંડળી શું કરે તે ઇચ્છો છો?", download:"મુસદ્દો ડાઉનલોડ કરો", draftNote:"સબમિટ કરતાં પહેલાં લાગુ પ્રક્રિયા તપાસો. સંવેદનશીલ ઓળખ અહીં ન લખો.", stateSoc:"રાજ્ય સહકારી મંડળી", multiSoc:"બહુ-રાજ્ય સહકારી મંડળી", unsure:"ખબર નથી",
    guideIntro:"સભ્યો અને ક્ષેત્ર સહાયકો માટે વ્યવહારુ માહિતી.", budgetTitle:"મોસમી બજેટ ગણક", income:"અપેક્ષિત આવક (₹)", expenses:"અપેક્ષિત ખર્ચ (₹)", balance:"અંદાજિત બાકી", budgetNote:"આયોજન માટેનો અંદાજ. બધા ખર્ચ અને આપત્કાળની બચત ધ્યાનમાં લો.",
    hardwareTitle:"ક્ષેત્રની વ્યવસ્થા", hardwareText:"આધુનિક બ્રાઉઝરવાળો ફોન, ટેબ્લેટ અથવા કમ્પ્યુટર વાપરો. અવાજ માટે માઇક્રોફોન અને સ્પીકર અથવા હેડસેટ જોઈએ. સહિયારા કિઓસ્ક પર દરેક ઉપયોગ પછી વાતચીત અને ડાઉનલોડ દૂર કરો.",
    voiceTitle:"અવાજની ઉપલબ્ધતા", voiceText:"અવાજ ઓળખ અને વાંચી સંભળાવવું બ્રાઉઝર તથા ઉપલબ્ધ અવાજો પર આધારિત છે. કેટલાક બ્રાઉઝર અવાજ ઑનલાઇન સેવાને મોકલે છે. માઇક્રોફોન વિના લખી શકાય છે.",
    voiceConfirm:"અવાજ બ્રાઉઝરની ઑનલાઇન સેવાને મોકલાઈ શકે છે. ચાલુ રાખશો?", voiceUnavailable:"આ બ્રાઉઝરમાં અવાજ ઉપલબ્ધ નથી. કૃપા કરીને લખો.", voiceError:"અવાજ શરૂ થયો નથી. કૃપા કરીને લખો.", listening:"સાંભળું છું…",
    requestError:"સહાયક સાથે જોડાણ થયું નથી. ફરી પ્રયાસ કરો.", draftSaved:"મુસદ્દો ડાઉનલોડ થયો.", noSpeech:"આ બ્રાઉઝરમાં વાંચી સંભળાવવું ઉપલબ્ધ નથી.", draftHeading:"સહકારી ફરિયાદનો મુસદ્દો", date:"તારીખ", type:"મંડળીનો પ્રકાર", region:"રાજ્ય અથવા વિસ્તાર", details:"સમસ્યા", resolution:"ઇચ્છિત ઉકેલ", draftMissing:"પહેલાં જરૂરી માહિતી ભરો."
  }
};
labels.en.newChat = "New chat";
labels.hi.newChat = "नई बातचीत";
labels.gu.newChat = "નવી વાતચીત";
labels.en.aiNotice = "Hosted AI is enabled. Questions with a matching topic may be sent to OpenAI. Avoid sharing personal information.";
labels.hi.aiNotice = "ऑनलाइन AI चालू है। विषय से जुड़े प्रश्न OpenAI को भेजे जा सकते हैं। निजी जानकारी साझा न करें।";
labels.gu.aiNotice = "ઑનલાઇન AI ચાલુ છે. વિષય સાથે મેળ ખાતા પ્રશ્નો OpenAIને મોકલાઈ શકે છે. વ્યક્તિગત માહિતી આપશો નહીં.";
let lang = "en", page = "assistant", busy = false, history = [], hosted = false;
const t = () => labels[lang];
const navPages = ["assistant","library","grievance","guide"];
const navIcons = ["chat","book","message","sprout"];
function hydrateIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach(el => { el.innerHTML = icon(el.dataset.icon); });
}
function toast(message) {
  const el = $("toast"); el.textContent = message; el.hidden = false;
  clearTimeout(toast.timer); toast.timer = setTimeout(() => { el.hidden = true; }, 4200);
}
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
function makeButton(text, cls, action, symbol) {
  const b = el("button", cls); b.type = "button";
  if (text) b.append(document.createTextNode(text));
  if (symbol) b.insertAdjacentHTML("beforeend", icon(symbol));
  b.addEventListener("click", action); return b;
}
function sourceLinks(ids) {
  const wrap = el("div", "source-links");
  ids.forEach(id => {
    const src = typeof id === "string" ? sources[id] : id;
    if (!src) return;
    const a = el("a", "", src.name); a.href = src.url; a.target = "_blank"; a.rel = "noopener noreferrer";
    a.insertAdjacentHTML("beforeend", icon("external")); wrap.append(a);
  });
  return wrap;
}
function navigate(next) {
  page = next;
  navPages.forEach(p => { $(p + "-page").hidden = p !== page; });
  renderNav();
  if (page !== "assistant") renderSecondary();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function renderNav() {
  $("navigation").replaceChildren();
  navPages.forEach((p, i) => {
    const b = makeButton("", "nav-item" + (p === page ? " active" : ""), () => navigate(p));
    b.innerHTML = icon(navIcons[i]); b.append(document.createTextNode(t().nav[i]));
    if (p === page) b.setAttribute("aria-current", "page");
    $("navigation").append(b);
  });
  $("current-page").textContent = t().nav[navPages.indexOf(page)];
}
function renderQuick() {
  const box = $("quick-topics"); box.replaceChildren();
  ["law","crop","grievance","finance"].forEach(id => {
    const topic = topics.find(x => x.id === id);
    const b = makeButton("", "topic-button", () => askTopic(topic));
    const i = el("span","topic-icon"); i.innerHTML = icon(topic.icon);
    const copy = el("span","topic-copy"); copy.append(el("strong","",topic[lang].title), el("small","",topic[lang].short));
    b.append(i, copy); b.insertAdjacentHTML("beforeend", icon("right")); box.append(b);
  });
}
function speak(text) {
  if (!("speechSynthesis" in window)) return toast(t().noSpeech);
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = ({en:"en-IN",hi:"hi-IN",gu:"gu-IN"})[lang];
  window.speechSynthesis.speak(utterance);
}
function addAssistant(container, title, text, refs = []) {
  const msg = el("div","message assistant");
  const avatar = el("div","avatar"); avatar.innerHTML = icon("spark");
  const bubble = el("div","bubble"); bubble.append(el("div","message-meta",title), el("p","bubble-text",text));
  if (refs.length) bubble.append(sourceLinks(refs));
  if (refs.length) {
    const read = makeButton(t().listen, "text-link", () => speak(text), "volume");
    read.style.marginTop = "8px"; bubble.append(read);
  }
  msg.append(avatar,bubble); container.append(msg);
}
function renderMessages() {
  const box = $("messages"); box.replaceChildren();
  $("new-chat").hidden = !history.length;
  $("new-chat").disabled = busy;
  addAssistant(box,t().welcome,t().greeting);
  if (!history.length) {
    const chips = el("div","suggestions");
    t().chips.forEach(q => chips.append(makeButton(q,"chip",() => sendQuestion(q))));
    box.append(chips);
  }
  history.forEach(item => {
    if (item.kind === "user") {
      const msg = el("div","message user"); const bubble = el("div","bubble");
      bubble.append(el("p","bubble-text",item.text)); msg.append(bubble); box.append(msg);
    } else {
      const topic = topics.find(x => x.id === item.topic);
      const text = item.lang !== lang && topic ? topic[lang].answer : item.text;
      addAssistant(box,t().assistant,text,item.sources || []);
    }
  });
  if (history.length) box.scrollTop = box.scrollHeight;
}
async function sendQuestion(question, topic = null) {
  const q = question.trim(); if (!q || busy) return;
  const requestLang = lang;
  history.push({kind:"user",text:q}); $("question").value = ""; busy = true; $("send").disabled = true;
  renderMessages();
  try {
    let data;
    if (window.SAHAKAR_OFFLINE) {
      data = localAnswer(q, requestLang, topic);
    } else {
      const response = await fetch("/api/chat", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({question:q,lang:requestLang,topic})});
      if (!response.ok) throw new Error("Request failed");
      data = await response.json();
    }
    history.push({kind:"assistant",text:data.text,topic:data.topic,sources:data.sources,lang:requestLang});
  } catch {
    history.push({kind:"assistant",text:t().requestError,sources:[],lang});
    toast(t().requestError);
  } finally {
    busy = false; $("send").disabled = false; renderMessages();
  }
}
function askTopic(topic) {
  navigate("assistant"); sendQuestion(t().ask + ": " + topic[lang].title, topic.id);
}
function heading(title, description) {
  const h = el("div","page-heading"); h.append(el("div","small-label",t().workspace),el("h1","",title),el("p","",description)); return h;
}
function renderSecondary() {
  const l = t();
  if (page === "library") {
    const box = $("library-page"); box.replaceChildren(heading(l.nav[1],l.libraryIntro));
    const grid = el("div","library-grid");
    topics.forEach(topic => {
      const card = el("article","surface library-card"); const ico = el("div","topic-icon"); ico.innerHTML = icon(topic.icon);
      card.append(ico,el("h2","",topic[lang].title),el("p","",topic[lang].answer),sourceLinks(topic.sources),
        makeButton(l.ask,"text-link",() => askTopic(topic),"arrow")); grid.append(card);
    });
    box.append(grid);
  } else if (page === "grievance") renderGrievance();
  else if (page === "guide") renderGuide();
}
function field(label, control) {
  const wrap = el("label","",label); wrap.append(control); return wrap;
}
let draft = {type:"",state:"",issue:"",outcome:""};
function renderGrievance() {
  const l = t(), box = $("grievance-page");
  box.replaceChildren(heading(l.nav[2],l.grievanceIntro));
  const card = el("div","surface"); card.append(el("h2","",l.draftTitle),el("p","",l.draftNote));
  const form = el("form","form-grid");
  const select = el("select"); select.required = true;
  [["",l.choose],["state",l.stateSoc],["multi",l.multiSoc],["unknown",l.unsure]].forEach(([value,label]) => {
    const opt = el("option","",label); opt.value = value; select.append(opt);
  });
  select.value = draft.type; select.addEventListener("change", () => { draft.type = select.value; });
  form.append(field(l.jurisdiction,select));
  [["state",l.state,l.stateHint],["issue",l.issue,l.issueHint],["outcome",l.outcome,l.outcomeHint]].forEach(([key,label,hint]) => {
    const input = el(key === "state" ? "input" : "textarea");
    input.required = true; input.placeholder = hint; input.maxLength = key === "state" ? 100 : 2000;
    if (key !== "state") input.rows = 3;
    input.value = draft[key]; input.addEventListener("input", () => { draft[key] = input.value; });
    form.append(field(label,input));
  });
  const save = el("button","primary-button",l.download); save.type = "submit"; form.append(save);
  form.addEventListener("submit", e => {
    e.preventDefault();
    const type = ({state:l.stateSoc,multi:l.multiSoc,unknown:l.unsure})[draft.type];
    const content = [l.draftHeading, l.date + ": " + new Date().toLocaleDateString(), l.type + ": " + type, l.region + ": " + draft.state, "", l.details + ":\n" + draft.issue, "", l.resolution + ":\n" + draft.outcome, "", l.draftNote].join("\n");
    const url = URL.createObjectURL(new Blob([content],{type:"text/plain;charset=utf-8"}));
    const a = el("a"); a.href = url; a.download = "cooperative-grievance-draft.txt"; a.click();
    setTimeout(() => URL.revokeObjectURL(url),1000); toast(l.draftSaved);
  });
  card.append(form); box.append(card);
}
let budget = {income:"",expenses:""};
function renderGuide() {
  const l = t(), box = $("guide-page");
  box.replaceChildren(heading(l.nav[3],l.guideIntro));
  const stack = el("div","secondary-stack"), calc = el("div","surface");
  calc.append(el("h2","",l.budgetTitle),el("p","",l.budgetNote));
  const form = el("div","form-grid"), result = el("strong");
  function update() { result.textContent = l.balance + ": " + new Intl.NumberFormat(lang === "en" ? "en-IN" : lang + "-IN",{style:"currency",currency:"INR",maximumFractionDigits:2}).format(Number(budget.income || 0) - Number(budget.expenses || 0)); }
  [["income",l.income],["expenses",l.expenses]].forEach(([key,label]) => {
    const input = el("input"); input.type = "number"; input.min = "0"; input.step = "0.01"; input.value = budget[key]; input.placeholder = "0";
    input.addEventListener("input", () => { budget[key] = Math.max(0,Number(input.value || 0)); update(); });
    form.append(field(label,input));
  });
  update(); form.append(result); calc.append(form); stack.append(calc);
  [[l.hardwareTitle,l.hardwareText],[l.voiceTitle,l.voiceText]].forEach(([title,body]) => {
    const card = el("div","surface"); card.append(el("h2","",title),el("p","",body)); stack.append(card);
  });
  box.append(stack);
}
function localize() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(node => {
    const key = node.dataset.i18n; if (t()[key] !== undefined) node.textContent = t()[key];
  });
  document.querySelectorAll("[data-placeholder]").forEach(node => { node.placeholder = t()[node.dataset.placeholder]; });
  $("question").setAttribute("aria-label",t().inputHint);
  $("mic").setAttribute("aria-label",t().voiceInput);
  $("ai-notice").textContent = t().aiNotice;
  $("ai-notice").hidden = !hosted;
  renderNav(); renderQuick(); renderMessages();
  if (page !== "assistant") renderSecondary();
}
$("language").addEventListener("change", e => { lang = e.target.value; localize(); });
$("all-topics").addEventListener("click", () => navigate("library"));
$("new-chat").addEventListener("click", () => {
  if (busy) return;
  history = []; $("question").value = "";
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  renderMessages();
});
$("chat-form").addEventListener("submit", e => { e.preventDefault(); sendQuestion($("question").value); });
$("question").addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); sendQuestion($("question").value); } });
let recognition = null;
$("mic").addEventListener("click", () => {
  if (recognition) { recognition.stop(); return; }
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) return toast(t().voiceUnavailable);
  if (!window.confirm(t().voiceConfirm)) return;
  try {
    recognition = new SpeechRecognition();
    recognition.lang = ({en:"en-IN",hi:"hi-IN",gu:"gu-IN"})[lang];
    recognition.interimResults = false;
    recognition.onresult = e => { $("question").value = e.results[0][0].transcript; $("question").focus(); };
    recognition.onerror = () => toast(t().voiceError);
    recognition.onend = () => { recognition = null; $("mic").classList.remove("listening"); };
    recognition.start(); $("mic").classList.add("listening"); toast(t().listening);
  } catch { recognition = null; toast(t().voiceError); }
});
hydrateIcons(); localize();
if (!window.SAHAKAR_OFFLINE) {
  fetch("/api/status").then(r => r.json()).then(data => {
    hosted = data.mode === "optional-ai"; $("ai-notice").hidden = !hosted;
  }).catch(() => {});
}
