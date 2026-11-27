const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../src/app');
const Score = require('../src/models/Score');
const User = require('../src/models/User');

let mongoServer;
let authCookie;
let testUserId;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);

  const regRes = await request(app)
    .post('/api/auth/register')
    .send({
      username: 'LeaderboardChamp',
      email: 'champ@example.com',
      password: 'password123',
    });

  authCookie = regRes.headers['set-cookie'];
  testUserId = regRes.body.user.id;

  // Insert mock score records
  await Score.create([
    {
      userId: testUserId,
      username: 'LeaderboardChamp',
      points: 1850,
      level: 3,
      accuracy: 90,
      roundsCompleted: 10,
      maxStreak: 7,
      gameId: new mongoose.Types.ObjectId(),
    },
    {
      userId: new mongoose.Types.ObjectId(),
      username: 'SpeedHunter',
      points: 2100,
      level: 3,
      accuracy: 100,
      roundsCompleted: 10,
      maxStreak: 10,
      gameId: new mongoose.Types.ObjectId(),
    },
  ]);
});

afterAll(async () => {
  await mongoose.disconnect();
  if (mongoServer) {
    await mongoServer.stop();
  }
});

describe('Leaderboard & User History API', () => {
  it('GET /api/leaderboard should return ranked leaderboard entries', async () => {
    const res = await request(app).get('/api/leaderboard');

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.leaderboard)).toBe(true);
    expect(res.body.leaderboard.length).toBeGreaterThanOrEqual(2);
    // Verified ranked descending
    expect(res.body.leaderboard[0].points).toBeGreaterThanOrEqual(res.body.leaderboard[1].points);
    expect(res.body.leaderboard[0].rank).toBe(1);
  });

  it('GET /api/users/me/history should return personal match history for authenticated user', async () => {
    const res = await request(app)
      .get('/api/users/me/history')
      .set('Cookie', authCookie);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(Array.isArray(res.body.history)).toBe(true);
    expect(res.body.history.length).toBeGreaterThanOrEqual(1);
    expect(res.body.history[0].points).toBe(1850);
  });
});
