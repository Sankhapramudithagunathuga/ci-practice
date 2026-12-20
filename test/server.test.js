const test = require("node:test");
const assert = require("node:assert");
const server = require("../src/server");

let baseUrl;

test.before(async () => {
  await new Promise((resolve) => server.listen(0, resolve));   // 0 = any free port
  baseUrl = `http://localhost:${server.address().port}`;
});

test.after(() => server.close());

test("GET /health returns ok", async () => {
  const res = await fetch(`${baseUrl}/health`);
  const body = await res.json();
  assert.strictEqual(res.status, 200);
  assert.strictEqual(body.status, "ok");
});

test("GET /add returns the sum", async () => {
  const res = await fetch(`${baseUrl}/add?a=2&b=3`);
  assert.deepStrictEqual(await res.json(), { result: 5 });
});

test("dividing by zero returns 400", async () => {
  const res = await fetch(`${baseUrl}/divide?a=5&b=0`);
  assert.strictEqual(res.status, 400);
});