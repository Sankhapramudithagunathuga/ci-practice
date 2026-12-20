const http = require("node:http");
const calculator = require("./calculator");

const operations = ["add", "subtract", "multiply", "divide", "power"];

function sendJson(res, status, data) {
  res.writeHead(status, { "Content-Type": "application/json" });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, "http://localhost");
  const operation = url.pathname.slice(1);   // "/add" becomes "add"

  if (operation === "health") {
    return sendJson(res, 200, { status: "ok", version: process.env.APP_VERSION || "dev" });
  }

  if (!operations.includes(operation)) {
    return sendJson(res, 404, { error: "Not found" });
  }

  const a = parseFloat(url.searchParams.get("a"));
  const b = parseFloat(url.searchParams.get("b"));

  if (Number.isNaN(a) || Number.isNaN(b)) {
    return sendJson(res, 400, { error: "a and b must be numbers" });
  }

  try {
    sendJson(res, 200, { result: calculator[operation](a, b) });
  } catch (error) {
    sendJson(res, 400, { error: error.message });
  }
});

module.exports = server;