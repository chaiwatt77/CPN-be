import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { UsersController } from '../src/modules/users/controllers/users.controller';
import { UsersService } from '../src/modules/users/services/users.service';
import { ConflictException, NotFoundException } from '@nestjs/common';

describe('UsersController (e2e - Simple Mock)', () => {
  let app: INestApplication;

  const mockUsersService = {
    create: jest.fn(),
    findOneById: jest.fn(),
  };

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      controllers: [UsersController],
      providers: [
        {
          provide: UsersService,
          useValue: mockUsersService,
        },
      ],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
      }),
    );
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('/users (POST)', () => {
    it('should create a new user successfully', () => {
      const createUserDto = {
        fullName: 'Test User',
        email: 'test@example.com',
        username: 'testuser',
      };

      const mockResponse = {
        id: '123e4567-e89b-12d3-a456-426614174000',
        ...createUserDto,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockUsersService.create.mockResolvedValue(mockResponse);

      return request(app.getHttpServer())
        .post('/users')
        .send(createUserDto)
        .expect(201)
        .expect((res) => {
          expect(res.body.id).toBeDefined();
          expect(res.body.fullName).toBe(createUserDto.fullName);
          expect(res.body.email).toBe(createUserDto.email);
          expect(res.body.username).toBe(createUserDto.username);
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

    it('should return 409 when email already exists', () => {
      const createUserDto = {
        fullName: 'Test User',
        email: 'existing@example.com',
        username: 'testuser',
      };

      mockUsersService.create.mockRejectedValue(
        new ConflictException('Email already exists'),
      );

      return request(app.getHttpServer())
        .post('/users')
        .send(createUserDto)
        .expect(409);
    });

    it('should return 409 when username already exists', () => {
      const createUserDto = {
        fullName: 'Test User',
        email: 'test@example.com',
        username: 'existinguser',
      };

      mockUsersService.create.mockRejectedValue(
        new ConflictException('Username already exists'),
      );

      return request(app.getHttpServer())
        .post('/users')
        .send(createUserDto)
        .expect(409);
    });

    it('should return 400 when required fields are missing', () => {
      const invalidDto = {
        fullName: 'Test User',
      };

      return request(app.getHttpServer())
        .post('/users')
        .send(invalidDto)
        .expect(400);
    });
  });

  describe('/users/:id (GET)', () => {
    const validUuid = '123e4567-e89b-12d3-a456-426614174000';

    it('should return a user by id', () => {
      const mockUser = {
        id: validUuid,
        fullName: 'Test User',
        email: 'test@example.com',
        username: 'testuser',
      };

      mockUsersService.findOneById.mockResolvedValue(mockUser);

      return request(app.getHttpServer())
        .get(`/users/${validUuid}`)
        .expect(200)
        .expect((res) => {
          expect(res.body.id).toBe(validUuid);
          expect(res.body.fullName).toBe(mockUser.fullName);
          expect(res.body.email).toBe(mockUser.email);
          expect(res.body.username).toBe(mockUser.username);
        });
    });

    it('should return 404 when user not found', () => {
      const nonExistentId = '123e4567-e89b-12d3-a456-426614174999';

      mockUsersService.findOneById.mockRejectedValue(
        new NotFoundException('User not found'),
      );

      return request(app.getHttpServer())
        .get(`/users/${nonExistentId}`)
        .expect(404);
    });

    it('should return 400 when id is not a valid UUID', () => {
      return request(app.getHttpServer()).get('/users/invalid-id').expect(400);
    });
  });
});
