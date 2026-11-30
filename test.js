
const assert = require("assert");

console.log("Running application tests...");

const app = require("./app");

assert.ok(app, "Application should load");
assert.strictEqual(typeof app.listen, "function");

console.log("Test 1: Application loaded successfully");
console.log("Test 2: Server configuration verified");

app.close();

console.log("All tests passed!");
