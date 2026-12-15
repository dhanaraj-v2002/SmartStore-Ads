const test = require("node:test");
const assert = require("node:assert/strict");

const app = require("../app");

const server = app.listen(0);

test("Homepage should return HTTP 200", async () => {
    const response = await fetch(
        `http://localhost:${server.address().port}/`
    );

    assert.equal(response.status, 200);

    const body = await response.text();

    assert.match(body, /SmartStore Ads/);
});

test("Health endpoint should return healthy status", async () => {
    const response = await fetch(
        `http://localhost:${server.address().port}/health`
    );

    const data = await response.json();

    assert.equal(data.status, "healthy");
});

test("Close test server", () => {
    server.close();
});