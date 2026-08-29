const assert = require("node:assert/strict")
const { calculateExpression, fileSearchRequest, fileSearchResults } = require("./MenuModel.js")

assert.equal(calculateExpression("2 + 3 * 4"), "14")
assert.equal(calculateExpression("=(2 + 3) / 2"), "2.5")
assert.equal(calculateExpression("0.1 + 0.2"), "0.3")
assert.equal(calculateExpression("1 / 0"), "")
assert.equal(calculateExpression("what + 2"), "")

assert.deepEqual(fileSearchRequest("f dinput8"), { active: true, query: "dinput8" })
assert.equal(fileSearchRequest("firefox").active, false)

const files = fileSearchResults([
  "/home/elmiez/Downloads/ddda-dinput8.zip",
  "/home/elmiez/Work/game/dinput8.ini",
  "/home/elmiez/Work/game/dinput8.dll.disabled",
  "/home/elmiez/Work/game/dinput8.dll.disabled"
], "dinput8")
assert.deepEqual(files.map(file => file.name), [
  "dinput8.dll.disabled",
  "dinput8.ini",
  "ddda-dinput8.zip"
])
assert.equal(files[0].parent, "/home/elmiez/Work/game")
