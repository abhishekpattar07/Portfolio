import test from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import worker from "../worker/index.mjs";

const url = "https://portfolio.example/api/contact";
const valid = {
  name: "Example",
  email: "sample@example.com",
  topic: "Project",
  message: "Let's meet",
  website: "",
};
const submit = (input, env = {}, headers = {}) =>
  worker.fetch(
    new Request(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify(input),
    }),
    env,
  );

test("stores contact details once per message and never serves inbox contents", async () => {
  const sql = new DatabaseSync(":memory:");
  const env = {
    PORTFOLIO_DB: {
      prepare(query) {
        return {
          run: () => sql.exec(query),
          bind: (...values) => ({
            run: () => sql.prepare(query).run(...values),
          }),
        };
      },
      async batch(statements) {
        return statements.map((s) => s.run());
      },
    },
  };
  try {
    for (const data of [
      valid,
      { ...valid, mobile: "+91 0000000000", message: "ಕನ್ನಡ" },
    ]) {
      const r = await submit(data, env);
      assert.equal(r.status, 201);
      assert.deepEqual(await r.json(), { ok: true });
    }
    const rows = sql
      .prepare("SELECT message, mobile FROM messages ORDER BY id")
      .all();
    assert.equal(rows.length, 2);
    assert.equal(rows[0].message, valid.message);
    assert.equal(rows[0].mobile, null);
    assert.equal(rows[1].message, "ಕನ್ನಡ");
    assert.equal((await worker.fetch(new Request(url), env)).status, 405);
    assert.equal(
      (await worker.fetch(new Request(url + "/list"), env)).status,
      404,
    );
  } finally {
    sql.close();
  }
});

test("rejects invalid, oversized, cross-origin and bot requests before storage", async () => {
  for (const change of [
    { message: " " },
    { message: "x".repeat(3001) },
    { email: "?" },
    { website: "bot" },
    { topic: "Unknown" },
    { mobile: "invalid" },
  ]) {
    assert.equal((await submit({ ...valid, ...change })).status, 422);
  }
  assert.equal(
    (await submit({ ...valid, message: "x".repeat(16001) })).status,
    413,
  );
  assert.equal(
    (await submit(valid, {}, { Origin: "https://example.net" })).status,
    403,
  );
  assert.equal(
    (await submit(valid, {}, { "Content-Type": "text/plain" })).status,
    415,
  );
});

test("never claims delivery if storage is unavailable", async () => {
  for (const env of [
    {},
    {
      PORTFOLIO_DB: {
        prepare() {
          throw Error("unavailable");
        },
      },
    },
  ]) {
    const r = await submit(valid, env);
    assert.equal(r.status, 503);
    assert.deepEqual(await r.json(), { ok: false });
  }
});
