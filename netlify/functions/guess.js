const { todaysWord } = require("../lib/words");
const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z]/g, "");
const json = (obj) => ({ statusCode: 200, headers: { "content-type": "application/json" }, body: JSON.stringify(obj) });

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return { statusCode: 405, body: "" };
  let body = {};
  try { body = JSON.parse(event.body || "{}"); } catch {}
  const word = todaysWord();
  if (body.reveal) return json({ word });
  return json({ correct: norm(body.guess) === norm(word) });
};