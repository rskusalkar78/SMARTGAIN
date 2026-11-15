import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import request from 'supertest';
import createApp from '../../app.js';
import User from '../../models/User.js';
import authService from '../../services/auth/authService.js';

describe('Authentication API Integration', () => {
  let app;
  let token;
  let testUser;

  beforeAll(async () => {
    app = createApp();
    
    // Create a test user for auth validation tests
    testUser = new User({
      email: 'integration-test-profile@example.com',
      password: 'TestPass123',
      profile: {
        name: 'Test User',
        age: 25,
        gender: 'male',
        height: 175,
        currentWeight: 70,
        targetWeight: 80,
        activityLevel: 'moderate',
        fitnessLevel: 'beginner'
      },
      goals: {
        weeklyWeightGain: 0.5,
        goalIntensity: 'moderate'
      }
    });
    await testUser.save();
    token = authService.generateToken(testUser);
  });

  afterAll(async () => {
    if (testUser) {
      await User.findByIdAndDelete(testUser._id);
    }
  });

  describe('POST /api/v1/auth/register', () => {
    it('should successfully register a new user with fullName, email, and password', async () => {
      const newUser = {
        fullName: 'Jane Doe',
        email: 'jane.doe@example.com',
        password: 'Password123'
      };

      const response = await request(app)
        .post('/api/v1/auth/register')
        .send(newUser)
        .expect(201);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('token');
      expect(response.body).toHaveProperty('user');
      expect(response.body.user.email).toBe('jane.doe@example.com');
      expect(response.body.user.profile.name).toBe('Jane Doe');
      expect(response.body.user).not.toHaveProperty('password');
      expect(response.body.user).not.toHaveProperty('passwordHash');

      // Verify in MongoDB
      const dbUser = await User.findOne({ email: 'jane.doe@example.com' });
      expect(dbUser).not.toBeNull();
      expect(dbUser.password).not.toBe('Password123'); // Must be hashed!
      expect(dbUser.password.startsWith('$2')).toBe(true); // bcrypt prefix
    });

    it('should successfully register on /api/auth/register (without /v1 prefix)', async () => {
      const newUser = {
        fullName: 'Alex Smith',
        email: 'alex.smith@example.com',
        password: 'Password123'
      };

      const response = await request(app)
        .post('/api/auth/register')
        .send(newUser)
        .expect(201);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('token');
      expect(response.body.user.email).toBe('alex.smith@example.com');
    });

    it('should return 409 conflict when registering with an existing email', async () => {
      const duplicateUser = {
        fullName: 'Jane Duplicate',
        email: 'jane.doe@example.com',
        password: 'Password123'
      };

      const response = await request(app)
        .post('/api/v1/auth/register')
        .send(duplicateUser)
        .expect(409);

      expect(response.body).toHaveProperty('error');
      expect(response.body.error.code).toBe('USER_EXISTS');
    });

    it('should return validation error for missing fields', async () => {
      const response = await request(app)
        .post('/api/v1/auth/register')
        .send({})
        .expect(400);

      expect(response.body).toHaveProperty('error');
      expect(response.body.error.code).toBe('VALIDATION_ERROR');
      expect(response.body.error.details).toBeInstanceOf(Array);
    });

    it('should return validation error for invalid email', async () => {
      const userData = {
        email: 'invalid-email',
        password: 'TestPass123',
        profile: {
          name: 'Test User',
          age: 25,
          gender: 'male',
          height: 175,
          currentWeight: 70,
          targetWeight: 80,
          activityLevel: 'moderate',
          fitnessLevel: 'beginner'
        },
        goals: {
          weeklyWeightGain: 0.5,
          goalIntensity: 'moderate'
        }
      };

      const response = await request(app)
        .post('/api/v1/auth/register')
        .send(userData)
        .expect(400);

      expect(response.body.error.code).toBe('VALIDATION_ERROR');
    });

    it('should return validation error for weak password', async () => {
      const userData = {
        email: 'test@example.com',
        password: 'weak',
        profile: {
          name: 'Test User',
          age: 25,
          gender: 'male',
          height: 175,
          currentWeight: 70,
          targetWeight: 80,
          activityLevel: 'moderate',
          fitnessLevel: 'beginner'
        },
        goals: {
          weeklyWeightGain: 0.5,
          goalIntensity: 'moderate'
        }
      };

      const response = await request(app)
        .post('/api/v1/auth/register')
        .send(userData)
        .expect(400);

      expect(response.body.error.code).toBe('VALIDATION_ERROR');
    });
  });

  describe('POST /api/v1/auth/login', () => {
    it('should successfully log in with valid credentials', async () => {
      const response = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: 'integration-test-profile@example.com',
          password: 'TestPass123'
        })
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('token');
      expect(response.body).toHaveProperty('user');
      expect(response.body.user.email).toBe('integration-test-profile@example.com');
      expect(response.body.user).not.toHaveProperty('password');
    });

    it('should successfully log in via /api/auth/login (without /v1)', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'integration-test-profile@example.com',
          password: 'TestPass123'
        })
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('token');
    });

    it('should reject login with an incorrect password', async () => {
      const response = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: 'integration-test-profile@example.com',
          password: 'WrongPassword123'
        })
        .expect(401);

      expect(response.body).toHaveProperty('error');
      expect(response.body.error.code).toBe('INVALID_CREDENTIALS');
      expect(response.body.error.message).toBe('Invalid email or password');
    });

    it('should reject login with an unknown email', async () => {
      const response = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: 'unknown-user@example.com',
          password: 'Password123'
        })
        .expect(401);

      expect(response.body).toHaveProperty('error');
      expect(response.body.error.code).toBe('INVALID_CREDENTIALS');
      expect(response.body.error.message).toBe('Invalid email or password');
    });

    it('should return validation error for missing credentials', async () => {
      const response = await request(app)
        .post('/api/v1/auth/login')
        .send({})
        .expect(400);

      expect(response.body.error.code).toBe('VALIDATION_ERROR');
    });

    it('should return validation error for invalid email format', async () => {
      const response = await request(app)
        .post('/api/v1/auth/login')
        .send({
          email: 'invalid-email',
          password: 'TestPass123'
        })
        .expect(400);

      expect(response.body.error.code).toBe('VALIDATION_ERROR');
    });
  });

  describe('GET /api/v1/auth/profile', () => {
    it('should return 401 for missing token', async () => {
      const response = await request(app)
        .get('/api/v1/auth/profile')
        .expect(401);

      expect(response.body.error.code).toBe('MISSING_TOKEN');
    });

    it('should return 401 for invalid token', async () => {
      const response = await request(app)
        .get('/api/v1/auth/profile')
        .set('Authorization', 'Bearer invalid-token')
        .expect(401);

      expect(response.body.error.code).toBe('INVALID_TOKEN');
    });
  });

  describe('PUT /api/v1/auth/profile', () => {
    it('should return 401 for missing token', async () => {
      const response = await request(app)
        .put('/api/v1/auth/profile')
        .send({ 'profile.name': 'Updated Name' })
        .expect(401);

      expect(response.body.error.code).toBe('MISSING_TOKEN');
    });

    it('should return validation error for empty update', async () => {
      const response = await request(app)
        .put('/api/v1/auth/profile')
        .set('Authorization', `Bearer ${token}`)
        .send({})
        .expect(400);

      expect(response.body.error.code).toBe('VALIDATION_ERROR');
    });
  });

  describe('GET /api/v1/auth/verify', () => {
    it('should return 200 with user profile for valid token', async () => {
      const response = await request(app)
        .get('/api/v1/auth/verify')
        .set('Authorization', `Bearer ${token}`)
        .expect(200);

      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('user');
      expect(response.body.user.email).toBe('integration-test-profile@example.com');
    });

    it('should return 401 for missing token', async () => {
      const response = await request(app)
        .get('/api/v1/auth/verify')
        .expect(401);

      expect(response.body.error.code).toBe('MISSING_TOKEN');
    });
  });

  describe('POST /api/v1/auth/logout', () => {
    it('should return 401 for missing token', async () => {
      const response = await request(app)
        .post('/api/v1/auth/logout')
        .expect(401);

      expect(response.body.error.code).toBe('MISSING_TOKEN');
    });
  });
});