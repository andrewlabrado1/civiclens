// NEW (Phase 6): Test JWT middleware without needing a database.
const test = require("node:test");
const assert = require("node:assert/strict");
const jwt = require("jsonwebtoken");
const requireAuth = require("../src/middlewares/auth.middleware");

// This is a fake test-only secret, NOT a production credential.
const TEST_SECRET = "civiclens-test-only-not-a-production-secret";
const previousSecret = process.env.JWT_SECRET;
process.env.JWT_SECRET = TEST_SECRET;

test.after(() => {
  if (previousSecret === undefined) {
    delete process.env.JWT_SECRET;
  } else {
    process.env.JWT_SECRET = previousSecret;
  }
});

function makeResponse() {
  return {
    statusCode: 200,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

test("rejects requests without an authorization header", () => {
  const req = { headers: {} };
  const res = makeResponse();
  let nextCalled = false;
  requireAuth(req, res, () => { nextCalled = true; });

  assert.equal(res.statusCode, 401);
  assert.equal(nextCalled, false);
  assert.match(res.body.message, /token required/i);
});

test("rejects an invalid bearer token", () => {
  const req = { headers: { authorization: "Bearer not-a-valid-jwt" } };
  const res = makeResponse();
  let nextCalled = false;
  requireAuth(req, res, () => { nextCalled = true; });

  assert.equal(res.statusCode, 401);
  assert.equal(nextCalled, false);
});

test("accepts a valid JWT and identifies its user", () => {
  const token = jwt.sign({ userId: 42 }, TEST_SECRET, { algorithm: "HS256" });
  const req = { headers: { authorization: `Bearer ${token}` } };
  const res = makeResponse();
  let nextCalled = false;
  requireAuth(req, res, () => { nextCalled = true; });

  assert.equal(nextCalled, true);
  assert.deepEqual(req.user, { id: 42 });
  assert.equal(res.statusCode, 200);
});
