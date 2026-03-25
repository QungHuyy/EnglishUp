import request from 'supertest';
import app from '../src/index';

describe('Phase 1: Foundation & Authentication', () => {
  
  const testUser = {
    email: 'testuser@englishup.com',
    password: 'Password123!',
    confirmPassword: 'Password123!',
    fullName: 'Test Automation User',
    targetLevel: 'B1'
  };

  it('TC 1.1.1: [Actor: User] Register a new user with valid info', async () => {
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send(testUser);
      
    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.user.email).toBe(testUser.email);
    expect(res.body.data.tokens.accessToken).toBeDefined();
  });

  it('TC 1.1.2: [Actor: User] Register with existing email', async () => {
    // Setup first user
    await request(app).post('/api/v1/auth/register').send(testUser);
    
    // Try to register again
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send(testUser);
      
    expect(res.status).toBeGreaterThanOrEqual(400);
    expect(res.body.success).toBe(false);
  });

  it('TC 1.2.1: [Actor: User] Login with valid credentials', async () => {
    // Setup user
    await request(app).post('/api/v1/auth/register').send(testUser);
    
    // Attempt login
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: testUser.email, password: testUser.password });
      
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.tokens.accessToken).toBeDefined();
  });
});
