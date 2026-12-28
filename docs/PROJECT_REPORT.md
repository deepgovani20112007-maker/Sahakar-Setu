# Sahakar Setu — Project report

## 1. Problem and objective

Cooperative members and rural farmers may find it difficult to navigate laws, government programmes and grievance processes when information is spread across offices and languages. Sahakar Setu provides a single, multilingual entry point for general guidance, with links to the relevant public authorities.

The prototype supports English, Hindi and Gujarati. It is intended for members, cooperative secretaries and field facilitators using a phone, tablet or computer.

## 2. Functional scope

| Requirement | Implementation |
| --- | --- |
| Multilingual conversation | Language selector, translated interface and curated answers |
| Cooperative laws and bye-laws | Guidance on identifying the applicable authority and checking registered bye-laws |
| Ministry schemes and services | PACS, NCDC and member-service guides with official references |
| Agricultural support | PMFBY crop insurance and PM-KISAN guidance |
| Financial literacy | Budgeting and borrowing education, plus a seasonal budget calculator |
| Grievances | Routing guidance and a locally downloaded complaint draft |
| Voice | Browser speech recognition and speech synthesis when available |
| Mobile access | Responsive web interface and standalone HTML |
| Hardware and cloud | Browser-based field setup and optional hosted generation |

## 3. Architecture

~~~text
Member on phone / tablet / computer
               |
       Responsive interface
       |        |        |
      Chat   Library   Draft / budget tools
       |
   Node.js HTTP API
       |
   Topic matcher ---- Curated multilingual knowledge base
       |
   Optional hosted language model
       |
   Answer with official reference links
~~~

The browser interface uses HTML, CSS and JavaScript. The Node.js server exposes the chat API and serves the interface. The topic matcher scores keywords in English, Hindi and Gujarati and selects a relevant summary. If no topic matches, it asks the user to choose one. The optional model receives the question and selected summary to produce concise phrasing. The local summary remains the fallback.

The standalone build combines the interface, matcher and knowledge base into one HTML file. It does not require the HTTP server or a model connection. External reference pages and some speech services still require connectivity.

## 4. Knowledge and governance

The knowledge base contains short editorial summaries with links to the Ministry of Cooperation, the Central Registrar, state departments, the PMFBY and PM-KISAN portals, and RBI financial education material. The Ministry distinguishes societies governed by state law from multi-state societies governed by the central framework. The app asks users to verify their registration and applicable rules.

Scheme availability, dates, eligibility and complaint procedures can change. A designated reviewer should check the linked authorities and update the summaries and translations before a field rollout. The prototype provides educational guidance and does not determine eligibility or offer individual legal or investment advice.

## 5. Hardware and deployment

For a demonstration, use a laptop or desktop with Node.js 20 or later and a modern browser. A smartphone or tablet can open the web interface when it can reach the deployed server. A microphone and speaker or headset are optional for voice. For a field kiosk, use the standalone HTML for the local guide and clear the chat before the next user. Remove downloaded drafts from shared devices when they are no longer needed.

For a cloud pilot, deploy the Node.js application on a managed application host and configure the start command as `npm start`. The host can set `PORT` and `HOST` to match its runtime requirements. Optional model credentials belong in the host's environment configuration. Production use requires a separate review of content accuracy, privacy, accessibility, operating costs and service availability. Browser speech recognition may send audio to the browser vendor's service.

## 6. Example demonstration

1. Start the app and ask which law applies to a cooperative society. Open a source link.
2. Change to Hindi or Gujarati and ask about crop insurance.
3. Open the knowledge library and select the PACS guide.
4. Open the grievance desk, enter fictional details and download the draft.
5. Use the field guide to calculate a seasonal budget.
6. Try voice input on a supported browser, or use the text field.
7. Open the standalone HTML with the server stopped and repeat a topic query.

## 7. Testing

Run `npm test` to check topic routing in all three languages, translation fields, source references, fallback behavior and HTTP responses. Run `npm run build` to regenerate the standalone file.

| Scenario | Expected result |
| --- | --- |
| Cooperative law question | Law summary and official references |
| Hindi crop insurance question | Hindi PMFBY guidance |
| Gujarati grievance question | Gujarati grievance guidance |
| Unrecognized question | Prompt to select a supported topic |
| Invalid chat request | HTTP 400 response |
| Complaint draft | Local text download, no submission |
| Budget input | Income minus expenses in rupees |
| Unsupported voice browser | Text-input fallback message |

Automated tests cover the first five scenarios and static asset delivery. Voice hardware, downloads and visual layout should also be checked on the target devices. Hosted generation needs a separately configured API account and was not exercised in the local test suite.

## 8. Future work

- Add reviewed state-specific legal material and more regional languages.
- Add document-based retrieval with version dates and a review workflow.
- Evaluate language quality with cooperative members and local translators.
- Add official service integrations only after the relevant authorities approve them.
- Pilot the field workflow with facilitators and measure task completion.

## References

- [Central Registrar of Cooperative Societies](https://cooperation.gov.in/index.php/en/crcs)
- [State cooperative departments](https://www.cooperation.gov.in/en/other-states-website-details)
- [PACS computerisation](https://cooperation.gov.in/index.php/en/computerization-pacs-1)
- [Ministry programmes and schemes](https://www.cooperation.gov.in/index.php/en/programmes-schemes)
- [National Cooperative Development Corporation](https://www.cooperation.gov.in/index.php/en/ncdc-0)
- [PMFBY farmer portal](https://pmfby.gov.in/claimProcess)
- [PM-KISAN portal](https://www.pmkisan.gov.in/homenew.aspx)
- [RBI financial awareness material](https://www.rbi.org.in/financialeducation/fame.aspx)
