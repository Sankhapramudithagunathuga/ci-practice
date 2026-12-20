// A tiny calculator — the "app" we will test in CI.

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  if (b === 0) {
    throw new Error("Cannot divide by zero");
  }
  return a / b;
}

function power(a, b) {
  return a ** b;   // bug: should be a ** b
}

module.exports = { add, subtract, multiply, divide, power };
