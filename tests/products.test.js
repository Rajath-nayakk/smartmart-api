const { describe, it, before, after } = require("node:test");
const assert = require("node:assert/strict");
const app = require("../src/app");

describe("SmartMart API", () => {
  let server;
  let baseUrl;

  before(async () => {
    await new Promise((resolve) => {
      server = app.listen(0, "127.0.0.1", () => {
        const { port } = server.address();
        baseUrl = `http://127.0.0.1:${port}`;
        resolve();
      });
    });
  });

  after(async () => {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
  });

  it("GET / returns welcome message", async () => {
    const res = await fetch(`${baseUrl}/`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.message, "Welcome to SmartMart API");
  });

  it("GET /api/v1/products supports filtering, sorting, and pagination", async () => {
    const res = await fetch(
      `${baseUrl}/api/v1/products?category=electronics&sort=price&order=desc&page=1&limit=3`
    );
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.success, true);
    assert.equal(body.data.products.length, 3);
    assert.ok(body.data.products[0].price >= body.data.products[1].price);
    assert.equal(body.data.pagination.page, 1);
    assert.equal(body.data.pagination.limit, 3);
  });

  it("GET /api/v1/products rejects invalid pagination and arbitrary sort fields", async () => {
    const badPage = await fetch(`${baseUrl}/api/v1/products?page=0`);
    assert.equal(badPage.status, 400);

    const badLimit = await fetch(`${baseUrl}/api/v1/products?limit=0`);
    assert.equal(badLimit.status, 400);

    const badSort = await fetch(`${baseUrl}/api/v1/products?sort=constructor`);
    assert.equal(badSort.status, 400);
  });

  it("GET /api/v1/products/:id validates ID and handles missing product", async () => {
    const badId = await fetch(`${baseUrl}/api/v1/products/not-a-number`);
    assert.equal(badId.status, 400);

    const missing = await fetch(`${baseUrl}/api/v1/products/999999`);
    assert.equal(missing.status, 404);
  });

  it("POST /api/v1/products rejects NaN price and missing body, then creates, updates, and deletes product", async () => {
    const emptyRes = await fetch(`${baseUrl}/api/v1/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" }
    });
    assert.equal(emptyRes.status, 400);

    const nanPrice = await fetch(`${baseUrl}/api/v1/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Test", price: "abc", category: "Electronics" })
    });
    assert.equal(nanPrice.status, 400);

    const createRes = await fetch(`${baseUrl}/api/v1/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "USB-C Hub",
        price: 49,
        category: "Electronics",
        brand: "PortPlus",
        stock: 12,
        rating: 4.5
      })
    });
    assert.equal(createRes.status, 201);
    const created = await createRes.json();
    const id = created.data.id;

    const badUpdate = await fetch(`${baseUrl}/api/v1/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ price: -10 })
    });
    assert.equal(badUpdate.status, 400);

    const updateRes = await fetch(`${baseUrl}/api/v1/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ price: 45, stock: 10 })
    });
    assert.equal(updateRes.status, 200);
    const updated = await updateRes.json();
    assert.equal(updated.data.price, 45);
    assert.equal(updated.data.stock, 10);

    const deleteRes = await fetch(`${baseUrl}/api/v1/products/${id}`, {
      method: "DELETE"
    });
    assert.equal(deleteRes.status, 204);
  });
});
