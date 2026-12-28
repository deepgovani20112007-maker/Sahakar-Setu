import test from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { topics, sources } from "../knowledge.js";
import { retrieve, answerQuestion, createServer } from "../server.js";

test("every topic has complete translations and official references", () => {
  assert.equal(new Set(topics.map(t => t.id)).size, topics.length);
  for (const topic of topics) {
    for (const lang of ["en", "hi", "gu"]) {
      for (const field of ["title", "short", "answer"]) assert.ok(topic[lang][field]?.length, topic.id + ":" + lang);
    }
    assert.ok(topic.sources.length);
    for (const id of topic.sources) {
      assert.ok(sources[id]?.url.startsWith("https://"), topic.id + ":" + id);
    }
  }
});

test("routes questions in English, Hindi and Gujarati", () => {
  const cases = [
    ["Which law applies to my society?", "law"],
    ["What are the voting rules for an AGM?", "bylaws"],
    ["What services do PACS offer?", "pacs"],
    ["How do I join a cooperative?", "membership"],
    ["Explain PMFBY crop insurance", "crop"],
    ["How do I make a budget?", "finance"],
    ["Where do I file a complaint?", "grievance"],
    ["सहकारी समिति का कानून क्या है?", "law"],
    ["फसल बीमा का दावा कैसे करें?", "crop"],
    ["મારી ફરિયાદ ક્યાં કરવી?", "grievance"],
    ["NCDC funding", "ncdc"],
    ["PM-KISAN status", "pmkisan"]
  ];
  for (const [q, id] of cases) assert.equal(retrieve(q)?.id, id, q);
  assert.equal(retrieve("What is the weather today?"), null);
  assert.equal(retrieve("anything", "pacs")?.id, "pacs");
});

test("answers use the selected language and link to sources", async () => {
  const answer = await answerQuestion("ફરિયાદ", "gu");
  assert.equal(answer.topic, "grievance");
  assert.equal(answer.text, topics.find(t => t.id === "grievance").gu.answer);
  assert.ok(answer.sources.length);
  assert.equal(answer.mode, "guide");
  const fallback = await answerQuestion("hello", "hi");
  assert.equal(fallback.topic, null);
  assert.deepEqual(fallback.sources, []);
});

test("HTTP serves the interface and validates chat requests", async () => {
  const server = createServer({ aiKey: "" }).listen(0, "127.0.0.1");
  await once(server, "listening");
  const base = "http://127.0.0.1:" + server.address().port;
  try {
    const home = await fetch(base);
    assert.equal(home.status, 200);
    assert.match(await home.text(), /Sahakar Setu/);
    for (const file of ["/app.js", "/styles.css", "/knowledge.js", "/engine.js", "/api/status"]) {
      assert.equal((await fetch(base + file)).status, 200, file);
    }
    const post = body => fetch(base + "/api/chat", {
      method: "POST", headers: { "Content-Type": "application/json" }, body
    });
    assert.equal((await post("{")).status, 400);
    assert.equal((await post(JSON.stringify({question:""}))).status, 400);
    assert.equal((await post(JSON.stringify({question:"x".repeat(1501)}))).status, 400);
    const response = await post(JSON.stringify({question:"PMFBY",lang:"hi"}));
    assert.equal(response.status, 200);
    const answer = await response.json();
    assert.equal(answer.topic, "crop");
    assert.ok(answer.sources[0].url.includes("pmfby.gov.in"));
    assert.equal((await fetch(base + "/missing")).status, 404);
  } finally {
    server.close();
    await once(server, "close");
  }
});
