const crypto = require("crypto");
const { exec } = require("child_process");

// Hardcoded credentials (security hotspot / vulnerability)
const password = "SuperSecret123!";
const awsSecretKey = "AKIAIOSFODNN7EXAMPLE";

// eval on user input (code injection)
function runUserCode(code) {
  return eval(code);
}

// Command injection
function listDir(dir) {
  exec("ls " + dir, function (err, out) {
    console.log(out);
  });
}

// SQL built by concatenation (injection)
function buildQuery(userId) {
  return "SELECT * FROM users WHERE id = '" + userId + "'";
}

// Weak hash and insecure randomness
function makeToken() {
  const h = crypto.createHash("md5").update(password).digest("hex");
  return h + Math.random().toString(36);
}

// Empty catch, unused variable, loose equality, always-true condition
function risky(x) {
  var unused = 42;
  try {
    JSON.parse(x);
  } catch (e) {}
  if (x == null) {
    return 1;
  }
  if (x === x) {
    return 2;
  }
  return 1;
}

// Duplicated logic
function a(n) {
  if (n > 10) {
    console.log("number is too big");
    return n * 2;
  }
  return n;
}
function b(n) {
  if (n > 10) {
    console.log("number is too big");
    return n * 2;
  }
  return n;
}

module.exports = { runUserCode, listDir, buildQuery, makeToken, risky, a, b };
