// Unit tests using Node's built-in test runner (no packages needed).
const test = require("node:test");
const assert = require("node:assert");
const { add, subtract, multiply, divide, power } = require("../src/calculator");

test("add: 2 + 3 = 5", () => {
  assert.strictEqual(add(2, 3), 5);
});

test("subtract: 10 - 4 = 6", () => {
  assert.strictEqual(subtract(10, 4), 6);
});

test("multiply: 3 * 4 = 12", () => {
  assert.strictEqual(multiply(3, 4), 12);
});

test("divide: 10 / 2 = 5", () => {
  assert.strictEqual(divide(10, 2), 5);
});

test("divide by zero throws an error", () => {
  assert.throws(() => divide(5, 0), /Cannot divide by zero/);
});

test("power: 2 ^ 3 = 8", () => {
  assert.strictEqual(power(2, 3), 8);
});
