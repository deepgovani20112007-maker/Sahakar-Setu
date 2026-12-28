import { topics, sources } from "./knowledge.js";

export function retrieve(question, explicitTopic) {
  if (explicitTopic) {
    const selected = topics.find(t => t.id === explicitTopic);
    if (selected) return selected;
  }
  const q = question.toLowerCase().normalize("NFC");
  const words = q.match(/[\p{L}\p{M}\p{N}]+/gu) || [];
  const ranked = topics.map(topic => {
    let score = 0;
    for (const tag of topic.tags) {
      const term = tag.toLowerCase();
      const match = /^[a-z]+$/.test(term)
        ? words.some(w => w === term || (term.length > 3 && w === term + "s"))
        : q.includes(term);
      if (match) score += term.includes(" ") ? 4 : 2;
    }
    return { topic, score };
  }).sort((a, b) => b.score - a.score);
  return ranked[0].score ? ranked[0].topic : null;
}

const fallback = {
  en: "I can help with cooperative laws, bye-laws, PACS, PMFBY, financial literacy or grievances. Please choose a topic or tell me which of these you need help with. For a legal question, include your state and whether the society is state or multi-state. Avoid sharing personal identifiers.",
  hi: "मैं सहकारी कानून, उपनियम, पैक्स, पीएमएफबीवाई, वित्तीय साक्षरता या शिकायत में मदद कर सकता हूँ। कृपया विषय चुनें। कानूनी प्रश्न के लिए राज्य और समिति का प्रकार बताएँ। निजी पहचान साझा न करें।",
  gu: "હું સહકારી કાયદા, પેટાનિયમો, પેક્સ, PMFBY, નાણાકીય સાક્ષરતા અથવા ફરિયાદમાં મદદ કરી શકું છું. કૃપા કરીને વિષય પસંદ કરો. કાનૂની પ્રશ્ન માટે રાજ્ય અને મંડળીનો પ્રકાર જણાવો. વ્યક્તિગત ઓળખની માહિતી આપશો નહીં."
};

export function localAnswer(question, lang = "en", topicId = null) {
  if (!["en", "hi", "gu"].includes(lang)) lang = "en";
  const topic = retrieve(question, topicId);
  if (!topic) return { text: fallback[lang], sources: [], topic: null, mode: "guide" };
  return { text: topic[lang].answer, sources: topic.sources.map(id => sources[id]), topic: topic.id, mode: "guide" };
}
