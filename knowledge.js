// Editorial summaries for educational use. Check the linked authority before acting.
export const sources = {
  crcs: { name: "Ministry of Cooperation · Central Registrar", url: "https://cooperation.gov.in/index.php/en/crcs" },
  mscs: { name: "Ministry of Cooperation · MSCS", url: "https://cooperation.gov.in/en/mscs" },
  states: { name: "Ministry of Cooperation · State departments", url: "https://www.cooperation.gov.in/en/other-states-website-details" },
  pacs: { name: "Ministry of Cooperation · About PACS", url: "https://cooperation.gov.in/en/about-primary-agriculture-cooperative-credit-societies-pacs" },
  digital: { name: "Ministry of Cooperation · PACS computerisation", url: "https://cooperation.gov.in/index.php/en/computerization-pacs-1" },
  crop: { name: "PMFBY · Official farmer portal", url: "https://pmfby.gov.in/claimProcess" },
  rbi: { name: "RBI · Financial Awareness Messages", url: "https://www.rbi.org.in/financialeducation/fame.aspx" },
  ombuds: { name: "Ministry of Cooperation · Ombudsman information", url: "https://cooperation.gov.in/sites/default/files/2026-06/USQ%20531%20English.pdf" },
  schemes: { name: "Ministry of Cooperation · Programmes and schemes", url: "https://www.cooperation.gov.in/index.php/en/programmes-schemes" },
  ncdc: { name: "Ministry of Cooperation · NCDC", url: "https://www.cooperation.gov.in/index.php/en/ncdc-0" },
  pmkisan: { name: "PM-KISAN · Official portal", url: "https://www.pmkisan.gov.in/homenew.aspx" }
};

export const topics = [
  {
    id: "law", icon: "scale", sources: ["crcs", "states", "mscs"],
    tags: ["law", "laws", "legal", "act", "registration", "register", "cooperative law", "कानून", "अधिनियम", "पंजीकरण", "કાયદો", "કાયદા", "નોંધણી"],
    en: { title: "Cooperative laws", short: "Understand the rules that govern a society.", answer: "A society operating within one state is generally governed by that state’s cooperative law. A society with objects extending across states may fall under the Multi-State Co-operative Societies Act, 2002, as amended. Check the registration certificate to identify the authority. For a state society, contact the state Registrar; for a multi-state society, consult the Central Registrar. The applicable rules and registered bye-laws also matter." },
    hi: { title: "सहकारी कानून", short: "समिति पर लागू नियम समझें।", answer: "एक राज्य तक सीमित समिति पर सामान्यतः उस राज्य का सहकारी कानून लागू होता है। एक से अधिक राज्यों में उद्देश्यों वाली समिति पर संशोधित बहु-राज्य सहकारी समिति अधिनियम, 2002 लागू हो सकता है। पंजीकरण प्रमाणपत्र से प्राधिकरण पहचानें। राज्य की समिति के लिए राज्य रजिस्ट्रार और बहु-राज्य समिति के लिए केंद्रीय रजिस्ट्रार से संपर्क करें। पंजीकृत उपनियम भी देखें।" },
    gu: { title: "સહકારી કાયદા", short: "મંડળીના લાગુ નિયમો સમજો.", answer: "એક રાજ્ય સુધી મર્યાદિત મંડળી પર સામાન્ય રીતે તે રાજ્યનો સહકારી કાયદો લાગુ પડે છે. એકથી વધુ રાજ્યોમાં ઉદ્દેશો ધરાવતી મંડળી પર સુધારેલ બહુ-રાજ્ય સહકારી મંડળીઓ અધિનિયમ, 2002 લાગુ પડી શકે છે. નોંધણી પ્રમાણપત્ર તપાસો. રાજ્યની મંડળી માટે રાજ્ય રજિસ્ટ્રાર અને બહુ-રાજ્ય મંડળી માટે કેન્દ્રીય રજિસ્ટ્રારનો સંપર્ક કરો. નોંધાયેલા પેટાનિયમો પણ તપાસો." }
  },
  {
    id: "bylaws", icon: "book", sources: ["mscs", "pacs", "states"],
    tags: ["bylaw", "bylaws", "bye-laws", "bye law", "meeting", "agm", "vote", "voting", "committee", "उपनियम", "बैठक", "मतदान", "પેટાનિયમ", "બેઠક", "મતદાન"],
    en: { title: "Bye-laws & meetings", short: "Find the right rules for meetings and voting.", answer: "Start with your society’s registered bye-laws and the law that applies to it. For a meeting, check who can call it, notice requirements, quorum, voting eligibility and how minutes are recorded. Ask the secretary for the current registered copy and any amendments. Meeting rules vary by jurisdiction and society, so confirm the specific requirements before scheduling a vote." },
    hi: { title: "उपनियम और बैठकें", short: "बैठक और मतदान के नियम जानें।", answer: "समिति के पंजीकृत उपनियम और लागू कानून देखें। बैठक बुलाने का अधिकार, सूचना अवधि, गणपूर्ति, मतदान पात्रता और कार्यवृत्त के नियम जाँचें। सचिव से नवीन पंजीकृत प्रति और संशोधन माँगें। नियम स्थान और समिति के अनुसार बदलते हैं। मतदान से पहले पुष्टि करें।" },
    gu: { title: "પેટાનિયમો અને સભાઓ", short: "સભા અને મતદાનના નિયમો જાણો.", answer: "મંડળીના નોંધાયેલા પેટાનિયમો અને લાગુ કાયદો તપાસો. સભા કોણ બોલાવી શકે, નોટિસ, ગણપૂર્તિ, મતદાનની પાત્રતા અને કાર્યવાહીની નોંધના નિયમો જુઓ. સચિવ પાસેથી નવી નોંધાયેલી નકલ અને સુધારા માગો. નિયમો મંડળી અને અધિકારક્ષેત્ર પ્રમાણે બદલાય છે." }
  },
  {
    id: "pacs", icon: "layers", sources: ["pacs", "digital"],
    tags: ["pacs", "credit society", "cooperation ministry", "ministry", "computerisation", "computerization", "पैक्स", "सहकारिता मंत्रालय", "પેક્સ", "સહકાર મંત્રાલય"],
    en: { title: "PACS & ministry schemes", short: "Explore primary agricultural credit societies.", answer: "PACS are local primary agricultural credit societies in India’s cooperative credit structure. The Ministry of Cooperation describes a computerisation project using common software to help participating PACS digitise operations. Services vary locally. Ask your PACS secretary which services are available and consult the Ministry’s PACS pages for scheme information." },
    hi: { title: "पैक्स और मंत्रालय की योजनाएँ", short: "स्थानीय कृषि ऋण समितियों को समझें।", answer: "पैक्स भारत की सहकारी ऋण व्यवस्था में स्थानीय प्राथमिक कृषि ऋण समितियाँ हैं। सहकारिता मंत्रालय की कम्प्यूटरीकरण परियोजना साझा सॉफ्टवेयर से भाग लेने वाली समितियों के काम को डिजिटल बनाती है। स्थानीय सेवाएँ अलग हो सकती हैं। उपलब्ध सेवाओं के लिए पैक्स सचिव और मंत्रालय की वेबसाइट से जानकारी लें।" },
    gu: { title: "પેક્સ અને મંત્રાલયની યોજનાઓ", short: "સ્થાનિક કૃષિ ધિરાણ મંડળીઓ જાણો.", answer: "પેક્સ ભારતની સહકારી ધિરાણ વ્યવસ્થામાં સ્થાનિક પ્રાથમિક કૃષિ ધિરાણ મંડળીઓ છે. સહકારિતા મંત્રાલયની કમ્પ્યુટરાઇઝેશન યોજના સામાન્ય સોફ્ટવેરથી ભાગ લેતી મંડળીઓનું કામ ડિજિટલ બનાવે છે. સ્થાનિક સેવાઓ બદલાય છે. ઉપલબ્ધ સેવાઓ માટે પેક્સ સચિવ અને મંત્રાલયની વેબસાઇટ તપાસો." }
  },
  {
    id: "crop", icon: "sprout", sources: ["crop"],
    tags: ["pmfby", "crop", "insurance", "fasal", "bima", "claim", "crop loss", "फसल", "बीमा", "दावा", "પાક", "વીમો", "દાવો"],
    en: { title: "PMFBY crop insurance", short: "Find official crop insurance and claim guidance.", answer: "PMFBY is the Pradhan Mantri Fasal Bima Yojana. Check the official farmer portal for enrolment, application status and crop-loss reporting. Availability, notified crops, dates and conditions depend on the season and location. If a loss occurs, contact the insurer or official helpline promptly and ask what evidence and reporting time limits apply. The portal lists 14447 for queries. Coverage and payment are not guaranteed." },
    hi: { title: "पीएमएफबीवाई फसल बीमा", short: "फसल बीमा और दावे की जानकारी लें।", answer: "पीएमएफबीवाई प्रधानमंत्री फसल बीमा योजना है। नामांकन, आवेदन की स्थिति और फसल नुकसान की सूचना के लिए आधिकारिक किसान पोर्टल देखें। अधिसूचित फसलें, तारीखें और शर्तें मौसम तथा स्थान पर निर्भर हैं। नुकसान होने पर तुरंत बीमाकर्ता या आधिकारिक हेल्पलाइन से समय सीमा और प्रमाण पूछें। पोर्टल पर पूछताछ के लिए 14447 दिया है। भुगतान की गारंटी नहीं है।" },
    gu: { title: "PMFBY પાક વીમો", short: "પાક વીમા અને દાવાની માહિતી મેળવો.", answer: "PMFBY એટલે પ્રધાનમંત્રી ફસલ બીમા યોજના. નોંધણી, અરજીની સ્થિતિ અને પાક નુકસાનની જાણ માટે સત્તાવાર ખેડૂત પોર્ટલ જુઓ. જાહેર કરેલા પાક, તારીખો અને શરતો ઋતુ તથા સ્થાન પ્રમાણે બદલાય છે. નુકસાન થાય તો વીમાકર્તા અથવા સત્તાવાર હેલ્પલાઇનને તરત પૂછો કે પુરાવા અને સમયમર્યાદા શું છે. પોર્ટલ પર પૂછપરછ માટે 14447 આપેલ છે. ચુકવણીની ખાતરી નથી." }
  },
  {
    id: "finance", icon: "wallet", sources: ["rbi"],
    tags: ["finance", "financial", "budget", "saving", "savings", "loan", "interest", "borrow", "money", "bank", "वित्त", "बचत", "बजट", "ऋण", "कर्ज", "બચત", "બજેટ", "લોન", "વ્યાજ"],
    en: { title: "Financial literacy", short: "Build a budget and compare borrowing costs.", answer: "List your expected income and essential expenses for the month or crop season. Set aside a buffer where possible and compare the plan with actual spending. Before borrowing, ask for the interest rate, total repayment, fees and schedule in writing. Compare terms with a regulated lender or qualified adviser. This is general education, not personalised financial advice." },
    hi: { title: "वित्तीय साक्षरता", short: "बजट बनाएँ और ऋण की लागत समझें।", answer: "महीने या फसल के मौसम की अनुमानित आय और जरूरी खर्च लिखें। संभव हो तो आपात स्थिति के लिए कुछ बचत रखें और वास्तविक खर्च से तुलना करें। ऋण लेने से पहले ब्याज दर, कुल भुगतान, शुल्क और किस्तों का समय लिखित में पूछें। विनियमित ऋणदाता या योग्य सलाहकार से शर्तें समझें। यह सामान्य शिक्षा है।" },
    gu: { title: "નાણાકીય સાક્ષરતા", short: "બજેટ બનાવો અને લોનનો ખર્ચ સમજો.", answer: "મહિના અથવા પાકની ઋતુની અપેક્ષિત આવક અને જરૂરી ખર્ચ લખો. શક્ય હોય તો આપત્તિ માટે બચત રાખો અને વાસ્તવિક ખર્ચ સાથે સરખાવો. લોન લેતા પહેલાં વ્યાજ દર, કુલ ચુકવણી, ફી અને હપ્તાનું સમયપત્રક લખિતમાં પૂછો. નિયંત્રિત ધિરાણકર્તા અથવા યોગ્ય સલાહકાર સાથે શરતો તપાસો. આ સામાન્ય શિક્ષણ છે." }
  },
  {
    id: "grievance", icon: "message", sources: ["crcs", "states", "ombuds"],
    tags: ["grievance", "complaint", "dispute", "ombudsman", "redressal", "शिकायत", "विवाद", "लोकपाल", "ફરિયાદ", "વિવાદ", "લોકપાલ"],
    en: { title: "Grievance redressal", short: "Prepare a clear complaint and find the right office.", answer: "Write down what happened, relevant dates, the society’s response and the outcome you want. Keep copies of relevant records and first check the society’s grievance process. The route depends on the society’s registration. For a state society, consult the state Registrar. For a multi-state society, the Cooperative Ombudsman may handle certain member complaints. Check the current procedure with the Central Registrar. You can prepare a draft in the Grievance desk." },
    hi: { title: "शिकायत निवारण", short: "शिकायत तैयार करें और सही कार्यालय खोजें।", answer: "घटना, तारीखें, समिति का जवाब और अपेक्षित समाधान लिखें। दस्तावेजों की प्रतियाँ रखें और पहले समिति की शिकायत प्रक्रिया देखें। राज्य की समिति के लिए राज्य रजिस्ट्रार से पूछें। बहु-राज्य समिति के सदस्यों की कुछ शिकायतें सहकारी लोकपाल देख सकते हैं। केंद्रीय रजिस्ट्रार से वर्तमान प्रक्रिया की पुष्टि करें। शिकायत डेस्क में मसौदा बना सकते हैं।" },
    gu: { title: "ફરિયાદ નિવારણ", short: "ફરિયાદ તૈયાર કરો અને યોગ્ય કચેરી શોધો.", answer: "શું થયું, તારીખો, મંડળીનો જવાબ અને ઇચ્છિત ઉકેલ લખો. સંબંધિત નોંધોની નકલ રાખો અને પહેલાં મંડળીની ફરિયાદ પ્રક્રિયા તપાસો. રાજ્યની મંડળી માટે રાજ્ય રજિસ્ટ્રારને પૂછો. બહુ-રાજ્ય મંડળીના સભ્યોની કેટલીક ફરિયાદો સહકારી લોકપાલ જોઈ શકે છે. કેન્દ્રીય રજિસ્ટ્રાર પાસે હાલની પ્રક્રિયા તપાસો. ફરિયાદ ડેસ્કમાં મુસદ્દો બનાવી શકો છો." }
  },
  {
    id: "membership", icon: "chat", sources: ["pacs", "states", "mscs"],
    tags: ["membership", "member", "join", "services", "members", "सदस्यता", "सदस्य", "सेवा", "સભ્યપદ", "સભ્ય", "સેવા"],
    en: { title: "Member services", short: "Find information about joining and using services.", answer: "To join a cooperative, ask its secretary for the registered bye-laws, application form, eligibility rules and any share contribution or fees. Ask which services are offered and how to request them. Requirements vary by society and applicable law. Keep a copy of your application and ask for an acknowledgement." },
    hi: { title: "सदस्य सेवाएँ", short: "सदस्यता और सेवाओं की जानकारी लें।", answer: "सहकारी संस्था से जुड़ने के लिए सचिव से पंजीकृत उपनियम, आवेदन पत्र, पात्रता नियम और अंशदान या शुल्क पूछें। उपलब्ध सेवाओं और उन्हें लेने की प्रक्रिया की जानकारी लें। नियम समिति और कानून के अनुसार बदलते हैं। आवेदन की प्रति रखें और प्राप्ति माँगें।" },
    gu: { title: "સભ્ય સેવાઓ", short: "સભ્યપદ અને સેવાઓ વિશે જાણો.", answer: "મંડળીમાં જોડાવા માટે સચિવ પાસે નોંધાયેલા પેટાનિયમો, અરજીપત્રક, પાત્રતા અને ફાળો કે ફી વિશે પૂછો. કઈ સેવાઓ મળે છે અને કેવી રીતે મેળવવી તે જાણો. નિયમો મંડળી અને કાયદા પ્રમાણે બદલાય છે. અરજીની નકલ રાખો અને પહોંચ માગો." }
  },
  {
    id: "ncdc", icon: "layers", sources: ["ncdc", "schemes"],
    tags: ["ncdc", "yuva sahakar", "nandini sahakar", "swayam shakti", "युवा सहकार", "एनसीडीसी", "એનસીડીસી", "યુવા સહકાર"],
    en: { title: "Cooperative funding schemes", short: "Explore assistance through NCDC.", answer: "The National Cooperative Development Corporation supports cooperative development through programmes for activities such as processing, storage and marketing. Some schemes focus on newly formed or women-led cooperatives. Ask NCDC or your cooperative’s designated officer for current scheme guidelines, eligibility, application documents and financing terms. Assistance depends on assessment and is not guaranteed." },
    hi: { title: "सहकारी वित्त सहायता योजनाएँ", short: "एनसीडीसी की सहायता जानें।", answer: "राष्ट्रीय सहकारी विकास निगम प्रसंस्करण, भंडारण और विपणन जैसी गतिविधियों के लिए सहकारी विकास में सहायता करता है। कुछ योजनाएँ नई या महिलाओं की सहकारी संस्थाओं पर केंद्रित हैं। वर्तमान दिशानिर्देश, पात्रता, दस्तावेज और वित्तीय शर्तें एनसीडीसी या संबंधित अधिकारी से पूछें। सहायता की गारंटी नहीं है।" },
    gu: { title: "સહકારી નાણાકીય યોજનાઓ", short: "NCDCની સહાય જાણો.", answer: "રાષ્ટ્રીય સહકારી વિકાસ નિગમ પ્રક્રિયા, સંગ્રહ અને માર્કેટિંગ જેવી પ્રવૃત્તિઓ માટે સહકારી વિકાસમાં મદદ કરે છે. કેટલીક યોજનાઓ નવી અથવા મહિલા સહકારી મંડળીઓ માટે છે. હાલના નિયમો, પાત્રતા, દસ્તાવેજો અને નાણાકીય શરતો NCDC અથવા સંબંધિત અધિકારી પાસે પૂછો. સહાયની ખાતરી નથી." }
  },
  {
    id: "pmkisan", icon: "sprout", sources: ["pmkisan"],
    tags: ["pmkisan", "pm-kisan", "pm kisan", "kisan samman", "किसान सम्मान", "पीएम किसान", "કિસાન સન્માન", "પીએમ કિસાન"],
    en: { title: "PM-KISAN support", short: "Find official income-support information.", answer: "PM-KISAN provides income support to eligible landholding farmer families, subject to exclusions and verification. The official portal provides registration, status and help options. Check the current eligibility rules with the local agriculture office. A cooperative can help you locate the official process, but cannot promise approval." },
    hi: { title: "पीएम-किसान सहायता", short: "आय सहायता की आधिकारिक जानकारी।", answer: "पीएम-किसान पात्र भूमि धारक किसान परिवारों को अपवर्जन और सत्यापन के अधीन आय सहायता देता है। आधिकारिक पोर्टल पर पंजीकरण, स्थिति और मदद के विकल्प हैं। स्थानीय कृषि कार्यालय से वर्तमान पात्रता जाँचें। स्वीकृति की गारंटी नहीं है।" },
    gu: { title: "PM-KISAN સહાય", short: "આવક સહાયની સત્તાવાર માહિતી.", answer: "PM-KISAN પાત્ર જમીનધારક ખેડૂત પરિવારોને બાકાત શ્રેણીઓ અને ચકાસણીને આધીન આવક સહાય આપે છે. સત્તાવાર પોર્ટલ પર નોંધણી, સ્થિતિ અને મદદના વિકલ્પો છે. હાલની પાત્રતા સ્થાનિક કૃષિ કચેરીમાં તપાસો. મંજૂરીની ખાતરી નથી." }
  }
];
