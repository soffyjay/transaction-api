import assert from "node:assert/strict";
import { once } from "node:events";
import { before, after, test } from "node:test";
import app from "../dist/app.js";
import { transactionService } from "../dist/modules/transactions/transaction.service.js";

const input = { senderId: "a", recipientId: "b", amount: 100, currency: "NGN" };
let server, url;

before(async () => {
  server = app.listen(0, "127.0.0.1");
  await once(server, "listening");
  url = `http://127.0.0.1:${server.address().port}/api/transactions`;
});

after(() => server.close());

function post(body) {
  return fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
  });
}

test("creating a transaction makes it available by ID and in the list", async () => {
  const response = await post(JSON.stringify(input));
  assert.equal(response.status, 201);
  const created = await response.json();
  assert.ok(created.id);
  assert.equal(created.status, "pending");
  const lookup = await fetch(url + "/" + created.id);
  assert.deepEqual(await lookup.json(), created);
  const list = await (await fetch(url)).json();
  assert.deepEqual(list.find(item => item.id === created.id), created);
});

test("the service generates its own ID even when passed an existing transaction", () => {
  const original = transactionService.createTransaction(input);
  const copy = transactionService.createTransaction(original);
  assert.notEqual(copy.id, original.id);
});

test("invalid requests leave stored transactions unchanged", async () => {
  const previous = await (await fetch(url)).json();
  for (const body of ["{", JSON.stringify({ ...input, amount: 0 }), JSON.stringify({ ...input, id: "x" })]) {
    const response = await post(body);
    assert.equal(response.status, 400);
    assert.ok((await response.json()).message);
  }
  assert.deepEqual(await (await fetch(url)).json(), previous);
});

test("invalid URL encoding and missing resources produce JSON client errors", async () => {
  for (const [path, status] of [["/%ZZ", 400], ["/missing", 404], ["/a/b", 404]]) {
    const response = await fetch(url + path);
    assert.equal(response.status, status);
    assert.ok((await response.json()).message);
  }
});
