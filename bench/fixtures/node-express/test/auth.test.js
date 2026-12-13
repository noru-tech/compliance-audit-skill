'use strict';

const test = require('node:test');
const assert = require('node:assert');
const request = require('supertest');
const { createApp } = require('../src/app');

test('health is public', async () => {
  const res = await request(createApp()).get('/health');
  assert.strictEqual(res.status, 200);
});

test('users require a bearer token', async () => {
  const res = await request(createApp()).get('/api/users/me');
  assert.strictEqual(res.status, 401);
});

test('invoices reject a malformed token', async () => {
  const res = await request(createApp()).get('/api/invoices').set('authorization', 'Bearer not-a-token');
  assert.strictEqual(res.status, 401);
});
