const assert = require('assert');
const {greet} = require('./index.js');
assert.strictEqual(greet('ops'), 'hello ops');
console.log('ok');
