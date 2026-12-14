import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { createApp } from '../src/app.js';
import User from '../src/models/User.js';

let server;
let baseUrl;

describe('FundedSpark Week 1 Health & Auth API', () => {
  before(async () => {
    process.env.NODE_ENV = 'test';
    process.env.JWT_SECRET = 'test_secret_fundedspark_week1';
    process.env.JWT_EXPIRES_IN = '24h';

    const testUri =
      process.env.TEST_MONGO_URI || 'mongodb://127.0.0.1:27017/fundedspark_test';
    await mongoose.connect(testUri);
    await User.deleteMany({});
    await User.syncIndexes();

    const app = createApp();
    await new Promise((resolve) => {
      server = app.listen(0, () => {
        const { port } = server.address();
        baseUrl = `http://127.0.0.1:${port}`;
        resolve();
      });
    });
  });

  after(async () => {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
    if (mongoose.connection.readyState === 1) {
      await User.deleteMany({});
    }
    await mongoose.disconnect();
  });

  it('GET /api/health returns 200 OK with { status: "ok", timestamp }', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.status, 'ok');
    assert.ok(body.timestamp);
    assert.ok(!Number.isNaN(Date.parse(body.timestamp)));
  });

  it('POST /api/auth/register validates input, hashes password with 10 salt rounds, and returns { token, user }', async () => {
    const payload = {
      name: 'Alex Morgan',
      email: 'alex@fundedspark.com',
      password: 'StrongPassword123',
      country: 'United Kingdom',
    };

    const res = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    assert.equal(res.status, 201);
    const body = await res.json();
    assert.ok(body.token);
    assert.equal(body.user.email, 'alex@fundedspark.com');
    assert.equal(body.user.name, 'Alex Morgan');
    assert.equal(body.user.country, 'United Kingdom');
    assert.equal(body.user.role, 'trader');
    assert.equal(body.user.password, undefined);

    // Verify password is stored hashed with 10 salt rounds in DB
    const dbUser = await User.findOne({ email: 'alex@fundedspark.com' }).select('+password');
    assert.ok(dbUser);
    assert.notEqual(dbUser.password, payload.password);
    assert.equal(bcrypt.getRounds(dbUser.password), 10);
    assert.equal(await bcrypt.compare(payload.password, dbUser.password), true);

    // Verify JWT expiry is 24h (86400 seconds)
    const decoded = jwt.verify(body.token, process.env.JWT_SECRET);
    assert.equal(decoded.sub, dbUser._id.toString());
    assert.equal(decoded.exp - decoded.iat, 86400);
  });

  it('POST /api/auth/register returns 400 on duplicate email', async () => {
    const res = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Alex Duplicate',
        email: 'alex@fundedspark.com',
        password: 'AnotherPassword123',
        country: 'Canada',
      }),
    });

    assert.equal(res.status, 400);
    const body = await res.json();
    assert.match(body.message, /already exists/i);
  });

  it('POST /api/auth/register returns 400 when password is under 8 chars or fields missing', async () => {
    const res = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Short Pass',
        email: 'short@fundedspark.com',
        password: '123',
        country: '',
      }),
    });

    assert.equal(res.status, 400);
    const body = await res.json();
    assert.ok(Array.isArray(body.errors));
    assert.ok(body.errors.length >= 2);
  });

  it('POST /api/auth/login returns 200 with { token, user } on valid credentials', async () => {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'alex@fundedspark.com',
        password: 'StrongPassword123',
      }),
    });

    assert.equal(res.status, 200);
    const body = await res.json();
    assert.ok(body.token);
    assert.equal(body.user.email, 'alex@fundedspark.com');
  });

  it('POST /api/auth/login returns 401 on invalid credentials', async () => {
    const res = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'alex@fundedspark.com',
        password: 'WrongPassword999',
      }),
    });

    assert.equal(res.status, 401);
  });

  it('POST /api/auth/login supports Admin portal verification', async () => {
    await User.create({
      name: 'Admin User',
      email: 'admin@fundedspark.com',
      password: 'AdminPassword123',
      country: 'United States',
      role: 'admin',
    });

    const forbiddenPortalRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'alex@fundedspark.com',
        password: 'StrongPassword123',
        portal: 'admin',
      }),
    });
    assert.equal(forbiddenPortalRes.status, 401);

    const adminRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'admin@fundedspark.com',
        password: 'AdminPassword123',
        portal: 'admin',
      }),
    });
    assert.equal(adminRes.status, 200);
    const body = await adminRes.json();
    assert.equal(body.user.role, 'admin');
    assert.ok(body.token);
  });

  it('GET /api/auth/me validates Bearer JWT token', async () => {
    const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'alex@fundedspark.com',
        password: 'StrongPassword123',
      }),
    });
    const { token } = await loginRes.json();

    const meRes = await fetch(`${baseUrl}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    assert.equal(meRes.status, 200);
    const meBody = await meRes.json();
    assert.equal(meBody.user.email, 'alex@fundedspark.com');
  });

  it('POST /api/auth/forgot-password responds 200', async () => {
    const res = await fetch(`${baseUrl}/api/auth/forgot-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'alex@fundedspark.com' }),
    });
    assert.equal(res.status, 200);
  });
});
