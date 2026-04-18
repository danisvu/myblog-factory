'use strict';
const { test } = require('node:test');
const assert = require('node:assert');
const { app } = require('../src/server');

test('app object is created', () => {
  assert.ok(app);
  assert.strictEqual(typeof app, 'function');
});