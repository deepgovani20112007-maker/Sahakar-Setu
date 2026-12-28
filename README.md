# Sahakar Setu

A multilingual cooperative guidance prototype for Indian cooperative members and field facilitators. It covers governance, member services, Ministry of Cooperation programmes, crop insurance, financial literacy and grievance preparation.

## Run the web application

Install Node.js 20 or later. The project uses Node's built-in modules and has no third-party package dependencies.

~~~powershell
npm start
~~~

Open [http://127.0.0.1:3000](http://127.0.0.1:3000). Stop the server with Ctrl+C. Set the `PORT` environment variable to use a different port.

~~~powershell
$env:PORT = "3001"
npm start
~~~

## Use the standalone version

Open [Sahakar-Setu-Offline.html](dist/Sahakar-Setu-Offline.html) in a modern browser. The embedded knowledge base and topic matching work without a server or internet connection. Official reference links require internet access. Voice availability depends on the browser and may require an online speech service.

Rebuild the standalone file after changing the source.

~~~powershell
npm run build
~~~

## What is included

- English, Hindi and Gujarati interface and curated answers.
- Topic matching for cooperative laws, bye-laws, PACS, member services, NCDC programmes, PM-KISAN, PMFBY, financial literacy and grievances.
- Official source links with each answer and in the knowledge library.
- Browser speech recognition and read-aloud where supported, with text input as a fallback.
- A complaint-draft form that downloads a text file locally. It does not file a complaint.
- A seasonal budget calculator and field setup guide.
- Responsive layouts for desktop, tablet and mobile.
- A standalone HTML version for low-connectivity demonstrations.

## Optional hosted AI

The default assistant uses local multilingual keyword matching and curated responses. To enable generated phrasing in the web version, set an OpenAI API key in the server environment before starting it.

~~~powershell
$env:OPENAI_API_KEY = "<your API key>"
$env:OPENAI_MODEL = "gpt-4o-mini"
npm start
~~~

The configured model must support the Chat Completions API. Matching questions and the selected reference summary may be sent to OpenAI. The interface displays a notice when this mode is enabled. API usage may incur charges. If generation fails, the local answer is returned. The offline HTML never calls the hosted model. Keep API keys in the server environment and out of project files.

## Verify

~~~powershell
npm test
npm run build
~~~

The automated tests cover multilingual topic routing, translation completeness, references, fallback answers and HTTP responses. They do not test live hosted generation, microphone hardware or every browser.

## Project files

| File | Purpose |
| --- | --- |
| `server.js` | HTTP application and optional hosted generation |
| `engine.js` | Local topic matching and answer selection |
| `knowledge.js` | Translated topic summaries and official references |
| `public/` | Responsive browser interface |
| `scripts/build-offline.js` | Standalone HTML builder |
| `dist/` | Generated standalone application |
| `test/` | Automated tests |
| `docs/PROJECT_REPORT.md` | Design, hardware, deployment and demonstration report |

## Scope and limitations

This is an educational prototype, not a government service or a substitute for a qualified legal or financial professional. Rules, scheme eligibility and procedures vary by state and change over time. Verify important decisions with the relevant authority. The assistant matches one topic per question and does not retain conversational context for follow-up reasoning. Chat history and draft fields stay in the current browser session and are cleared by a page reload. Downloaded drafts remain on the device.

The default server listens on the local machine. For a shared deployment, arrange appropriate hosting and operational review before making it available to others. No complaint submission, identity verification, live eligibility lookup or official government integration is implemented.
