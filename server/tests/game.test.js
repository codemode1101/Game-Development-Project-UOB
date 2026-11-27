const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');
const app = require('../src/app');

let mongoServer;
let authCookie;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);

  // Create and login test user
  const regRes = await request(app)
    .post('/api/auth/register')
    .send({
      username: 'GamePlayerOne',
      email: 'playerone@example.com',
      password: 'password123',
    });

  authCookie = regRes.headers['set-cookie'];
}, 120000);

afterAll(async () => {
  await mongoose.disconnect();
  if (mongoServer) {
    await mongoServer.stop();
  }
});

describe('Game Play Engine (/api/game)', () => {
  let activeGameId;

  it('POST /api/game/start should create a new game session with hidden solution', async () => {
    const res = await request(app)
      .post('/api/game/start')
      .set('Cookie', authCookie);

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.game.lives).toBe(3);
    expect(res.body.game.score).toBe(0);
    expect(res.body.game.currentRoundNumber).toBe(1);

    // CRITICAL SECURITY CHECK: Solution MUST NOT be exposed to client
    expect(res.body.game.currentRound.solution).toBeUndefined();
    expect(res.body.game.currentRound.imageUrl).toBeDefined();

    activeGameId = res.body.game.id;
  }, 15000);

  it('GET /api/game/round should return current round with solution concealed', async () => {
    const res = await request(app)
      .get('/api/game/round')
      .set('Cookie', authCookie);

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.game.currentRound.solution).toBeUndefined();
    expect(res.body.game.currentRound.roundNumber).toBe(1);
  });

  it('POST /api/game/answer should validate answer, update lives or score, and reveal solution', async () => {
    const res = await request(app)
      .post('/api/game/answer')
      .set('Cookie', authCookie)
      .send({
        gameId: activeGameId,
        digit: 5,
      });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(typeof res.body.isCorrect).toBe('boolean');
    // Solution is now safely revealed for review after answer was submitted
    expect(typeof res.body.solution).toBe('number');
    expect(res.body.lives).toBeDefined();
  }, 15000);

  it('POST /api/game/answer should reject invalid non-digit values', async () => {
    const res = await request(app)
      .post('/api/game/answer')
      .set('Cookie', authCookie)
      .send({
        gameId: activeGameId,
        digit: 99,
      });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('POST /api/game/answer should intercept client solution tampering with 403 Forbidden', async () => {
    const res = await request(app)
      .post('/api/game/answer')
      .set('Cookie', authCookie)
      .send({
        gameId: activeGameId,
        digit: 3,
        solution: 3, // Tampering attempt
      });

    expect(res.status).toBe(403);
    expect(res.body.success).toBe(false);
  });
});
