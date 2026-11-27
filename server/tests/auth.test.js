const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../src/app');

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
}, 120000);

afterAll(async () => {
  await mongoose.disconnect();
  if (mongoServer) {
    await mongoServer.stop();
  }
});

describe('Authentication API & Virtual Identity (/api/auth)', () => {
  const testUser = {
    username: 'TestHunter',
    email: 'testhunter@example.com',
    password: 'password123',
  };

  it('POST /api/auth/register should create a new user and set httpOnly cookie', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send(testUser);

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.user.username).toBe(testUser.username);
    expect(res.body.user.email).toBe(testUser.email);
    expect(res.headers['set-cookie']).toBeDefined();
    expect(res.headers['set-cookie'][0]).toMatch(/token=/);
  });

  it('POST /api/auth/login should authenticate user with correct credentials', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        usernameOrEmail: testUser.username,
        password: testUser.password,
      });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.user.username).toBe(testUser.username);
    expect(res.headers['set-cookie']).toBeDefined();
  });

  it('POST /api/auth/login should reject invalid password', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        usernameOrEmail: testUser.username,
        password: 'wrongpassword',
      });

    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  it('POST /api/auth/guest should generate a guest identity and cookie', async () => {
    const res = await request(app).post('/api/auth/guest');

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.user.isGuest).toBe(true);
    expect(res.body.user.username.startsWith('Guest_')).toBe(true);
    expect(res.headers['set-cookie']).toBeDefined();
  });

  it('GET /api/auth/me should return current user when session cookie is provided', async () => {
    // 1. Log in to get cookie
    const loginRes = await request(app)
      .post('/api/auth/login')
      .send({
        usernameOrEmail: testUser.username,
        password: testUser.password,
      });

    const cookie = loginRes.headers['set-cookie'];

    // 2. Fetch current user
    const meRes = await request(app)
      .get('/api/auth/me')
      .set('Cookie', cookie);

    expect(meRes.status).toBe(200);
    expect(meRes.body.success).toBe(true);
    expect(meRes.body.user.username).toBe(testUser.username);
  });

  it('GET /api/auth/me should deny access when cookie is absent', async () => {
    const res = await request(app).get('/api/auth/me');

    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });
});
