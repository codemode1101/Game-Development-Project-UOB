const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../src/app');
const User = require('../src/models/User');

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

beforeEach(async () => {
  await User.deleteMany({});
});

describe('Admin RBAC Authorization Suite', () => {
  test('should reject unauthenticated access to admin stats with 401', async () => {
    const res = await request(app).get('/api/admin/stats');
    expect(res.status).toBe(401);
    expect(res.body.success).toBe(false);
  });

  test('should reject regular user from admin endpoints with 403 Forbidden', async () => {
    // 1. Register regular user
    const regRes = await request(app)
      .post('/api/auth/register')
      .send({
        username: 'regular_player',
        email: 'regular@game.com',
        password: 'password123',
      });
    expect(regRes.status).toBe(201);
    const token = regRes.body.token;

    // 2. Try to access admin stats
    const adminRes = await request(app)
      .get('/api/admin/stats')
      .set('Authorization', `Bearer ${token}`);

    expect(adminRes.status).toBe(403);
    expect(adminRes.body.message).toMatch(/Administrator privileges required/i);
  });

  test('should allow admin registration with secret code and permit access to telemetry', async () => {
    // 1. Register admin user with valid adminCode
    const regRes = await request(app)
      .post('/api/auth/register')
      .send({
        username: 'sys_admin',
        email: 'admin@game.com',
        password: 'admin_password_123',
        adminCode: 'UOB_ADMIN_2026',
      });

    expect(regRes.status).toBe(201);
    expect(regRes.body.user.role).toBe('admin');
    const adminToken = regRes.body.token;

    // 2. Access admin stats
    const statsRes = await request(app)
      .get('/api/admin/stats')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(statsRes.status).toBe(200);
    expect(statsRes.body.success).toBe(true);
    expect(statsRes.body.stats).toHaveProperty('totalUsers');
    expect(statsRes.body.stats).toHaveProperty('serverUptimeSeconds');

    // 3. Access admin users audit list
    const usersRes = await request(app)
      .get('/api/admin/users')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(usersRes.status).toBe(200);
    expect(Array.isArray(usersRes.body.users)).toBe(true);

    // 4. Test cache clear utility
    const cacheRes = await request(app)
      .post('/api/admin/cache/clear')
      .set('Authorization', `Bearer ${adminToken}`);

    expect(cacheRes.status).toBe(200);
    expect(cacheRes.body.success).toBe(true);
  });
});
