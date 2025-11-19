# Property Management Backend API

A robust and scalable backend API for property management system built with NestJS, TypeORM, and PostgreSQL. This API provides comprehensive property listing, user management, and favorite properties functionality.

## 🚀 Features

- **User Management** - Create and manage user accounts
- **Property Listings** - Browse and search property listings
- **Favorite Properties** - Save and manage favorite properties
- **Authentication** - User login system
- **Database Integration** - PostgreSQL with TypeORM
- **Validation** - Request validation with class-validator
- **CORS Support** - Configured for frontend integration
- **Comprehensive Testing** - Unit tests and integration tests included

## 📋 Prerequisites

- Node.js (v22 or higher)
- Docker & Docker Compose
- npm or yarn

## 🛠️ Tech Stack

- **Framework**: [NestJS](https://nestjs.com/) v11
- **Database**: PostgreSQL 18
- **ORM**: TypeORM v0.3
- **Validation**: class-validator & class-transformer
- **Testing**: Jest & Supertest
- **Language**: TypeScript v5.7

## 📦 Installation

### Using Docker Compose (Recommended)

1. Clone the repository:
```bash
git clone <repository-url>
cd CPN-be
```

2. Start the application with Docker Compose:
```bash
docker compose -p property -f docker/docker-compose.yml --env-file env/.env.local up -d --build
```

This command will:
- Build the backend application
- Start PostgreSQL database
- Set up networking between services
- Apply environment variables from `env/.env.local`

3. Check if containers are running:
```bash
docker ps
```

You should see `prop_backend` and `prop_db` containers running.

### Manual Setup (Without Docker)

1. Install dependencies:
```bash
npm install
```

2. Set up your environment variables:
```bash
cp env/.env.local .env
```

3. Make sure PostgreSQL is running and update the connection settings in `.env`

4. Run database migrations:
```bash
npm run migration:run
```

5. Start the application:
```bash
# Development mode
npm run start:dev

# Production mode
npm run start:prod
```

## 🔧 Configuration

### Environment Variables

The application uses environment variables defined in `env/.env.local`:

```env
# GENERAL
NODE_ENV=local
CORS_ORIGIN=127.0.0.1:3000
PORT=3001

# POSTGRES
DATABASE_HOST=prop_db
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=prop_password
DATABASE_DB=prop
```

## 🌐 API Endpoints

### Authentication
- `POST /auth/login` - User login

### Users
- `POST /users` - Create a new user
- `GET /users/:id` - Get user by ID

### Properties
- `GET /properties` - Get all properties (with pagination and filters)
- `GET /properties/:id` - Get property by ID

### Favorite Properties
- `POST /favorite-properties` - Add property to favorites
- `DELETE /favorite-properties` - Remove property from favorites
- `GET /favorite-properties/:userId` - Get user's favorite properties

## 🧪 Testing

The project includes comprehensive unit tests and integration tests.

### Run Tests

```bash
# Unit tests
npm test

# Watch mode
npm run test:watch

# Test coverage
npm run test:cov

# E2E tests (simple mock - no database required)
npx jest --config ./test/jest-e2e.json test/users-simple.e2e-spec.ts

# E2E tests (full integration - requires database)
npm run test:e2e
```

### Test Coverage

- **Unit Tests**: Service logic, controllers, and components
- **Integration Tests**: API endpoints with mocked services
- **E2E Tests**: Full application flow (optional)

For detailed testing documentation, see [TEST_GUIDE.md](TEST_GUIDE.md).

## 🗄️ Database

### Migrations

```bash
# Create a new migration
npm run migration:create -- src/migrations/MigrationName

# Generate migration from entities
npm run migration:generate -- src/migrations/MigrationName

# Run migrations
npm run migration:run

# Revert last migration
npm run migration:revert
```

### Database Schema

The application uses the following main entities:

- **Users** - User accounts and profiles
- **Properties** - Property listings
- **FavoriteProperties** - User favorite properties (many-to-many relationship)

## 📁 Project Structure

```
src/
├── config/              # Configuration modules
├── database/            # Database configuration and data source
├── migrations/          # Database migrations
├── modules/
│   ├── auth/           # Authentication module
│   ├── properties/     # Properties module
│   └── users/          # Users module
├── app.module.ts       # Root application module
└── main.ts             # Application entry point

test/
├── setup-e2e.ts                 # E2E test setup
├── users-simple.e2e-spec.ts    # Simple integration tests
└── jest-e2e.json                # E2E Jest configuration

docker/
├── Dockerfile                   # Docker image configuration
└── docker-compose.yml           # Docker Compose services

env/
└── .env.local                   # Local environment variables
```

## 🚢 Docker Commands

```bash
# Start all services
docker compose -p property -f docker/docker-compose.yml --env-file env/.env.local up -d --build

# Stop all services
docker compose -p property -f docker/docker-compose.yml down

# View logs
docker compose -p property -f docker/docker-compose.yml logs -f

# Restart services
docker compose -p property -f docker/docker-compose.yml restart

# Stop and remove all volumes (WARNING: This will delete all data)
docker compose -p property -f docker/docker-compose.yml down -v
```

## 🔍 Development

### Code Quality

```bash
# Format code
npm run format

# Lint code
npm run lint

# Fix linting issues
npm run lint -- --fix
```

### Development Mode

```bash
# Start in watch mode
npm run start:dev

# Start with debug mode
npm run start:debug
```

## 🏗️ Build

```bash
# Build for production
npm run build

# Run production build
npm run start:prod
```

## 📝 API Documentation

The API runs on `http://localhost:3001` by default.

### CORS Configuration

CORS is configured to accept requests from `http://localhost:3000` by default. You can modify this in `src/main.ts`:

```typescript
app.enableCors({
  origin: 'http://localhost:3000',
  methods: 'GET,POST,PUT,PATCH,DELETE,OPTIONS',
  allowedHeaders: 'Content-Type, Authorization',
});
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the UNLICENSED License.

## 👥 Support

For questions and support, please create an issue in the repository.

## 🙏 Acknowledgments

- Built with [NestJS](https://nestjs.com/)
- Database powered by [PostgreSQL](https://www.postgresql.org/)
- ORM by [TypeORM](https://typeorm.io/)

---

**Note**: Make sure to update the environment variables and database credentials before deploying to production.
