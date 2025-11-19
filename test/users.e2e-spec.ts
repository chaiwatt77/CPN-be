import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { DataSource } from 'typeorm';

describe('UsersController (e2e)', () => {
  let app: INestApplication;
  let dataSource: DataSource;
  let createdUserId: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
      }),
    );

    dataSource = moduleFixture.get<DataSource>(DataSource);
    await app.init();
  });

  afterAll(async () => {
    // Clean up test data
    if (createdUserId && dataSource) {
      await dataSource.query('DELETE FROM users WHERE id = $1', [
        createdUserId,
      ]);
    }
    await app.close();
  });

  describe('/users (POST)', () => {
    it('should create a new user', () => {
      const createUserDto = {
        fullName: 'Test User E2E',
        email: `test-${Date.now()}@example.com`,
        username: `testuser-${Date.now()}`,
      };

      return request(app.getHttpServer())
        .post('/users')
        .send(createUserDto)
        .expect(201)
        .expect((res) => {
          expect(res.body).toHaveProperty('id');
          expect(res.body.fullName).toBe(createUserDto.fullName);
          expect(res.body.email).toBe(createUserDto.email);
          expect(res.body.username).toBe(createUserDto.username);
          createdUserId = res.body.id;
        });
    });

    it('should return 400 when email is invalid', () => {
      const invalidDto = {
        fullName: 'Test User',
        email: 'invalid-email',
        username: 'testuser',
      };

      return request(app.getHttpServer())
        .post('/users')
        .send(invalidDto)
        .expect(400);
    });

    it('should return 400 when fullName is too short', () => {
      const invalidDto = {
        fullName: 'T',
        email: 'test@example.com',
        username: 'testuser',
      };

      return request(app.getHttpServer())
        .post('/users')
        .send(invalidDto)
        .expect(400);
    });

    it('should return 409 when email already exists', async () => {
      const createUserDto = {
        fullName: 'Duplicate User',
        email: `duplicate-${Date.now()}@example.com`,
        username: `duplicate-${Date.now()}`,
      };

      // Create first user
      await request(app.getHttpServer())
        .post('/users')
        .send(createUserDto)
        .expect(201);

      // Try to create user with same email
      return request(app.getHttpServer())
        .post('/users')
        .send({
          ...createUserDto,
          username: `different-${Date.now()}`,
        })
        .expect(409);
    });

    it('should return 409 when username already exists', async () => {
      const createUserDto = {
        fullName: 'Duplicate User 2',
        email: `duplicate2-${Date.now()}@example.com`,
        username: `duplicateuser-${Date.now()}`,
      };

      // Create first user
      await request(app.getHttpServer())
        .post('/users')
        .send(createUserDto)
        .expect(201);

      // Try to create user with same username
      return request(app.getHttpServer())
        .post('/users')
        .send({
          ...createUserDto,
          email: `different-${Date.now()}@example.com`,
        })
        .expect(409);
    });
  });

  describe('/users/:id (GET)', () => {
    let testUserId: string;

    beforeAll(async () => {
      // Create a test user
      const createUserDto = {
        fullName: 'Test User for Get',
        email: `testget-${Date.now()}@example.com`,
        username: `testuserget-${Date.now()}`,
      };

      const response = await request(app.getHttpServer())
        .post('/users')
        .send(createUserDto);

      testUserId = response.body.id;
    });

    it('should return a user by id', () => {
      return request(app.getHttpServer())
        .get(`/users/${testUserId}`)
        .expect(200)
        .expect((res) => {
          expect(res.body).toHaveProperty('id');
          expect(res.body).toHaveProperty('fullName');
          expect(res.body).toHaveProperty('email');
          expect(res.body).toHaveProperty('username');
          expect(res.body.id).toBe(testUserId);
        });
    });

    it('should return 404 when user not found', () => {
      const nonExistentId = '123e4567-e89b-12d3-a456-426614174999';
      return request(app.getHttpServer())
        .get(`/users/${nonExistentId}`)
        .expect(404);
    });

    it('should return 400 when id is not a valid UUID', () => {
      return request(app.getHttpServer()).get('/users/invalid-id').expect(400);
    });
  });
});
