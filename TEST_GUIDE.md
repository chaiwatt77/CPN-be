# คู่มือการทดสอบ (Testing Guide)

โปรเจกต์นี้มี unit tests และ integration tests แบบ simple ที่พร้อมใช้งาน

## 📁 โครงสร้างไฟล์ Test

```
src/
├── app.service.spec.ts                          # Unit test สำหรับ AppService
├── app.controller.spec.ts                       # Unit test สำหรับ AppController
└── modules/
    └── users/
        └── services/
            └── users.service.spec.ts            # Unit test สำหรับ UsersService

test/
├── app.e2e-spec.ts                              # E2E test เดิม (ต้องการ database)
├── users.e2e-spec.ts                            # E2E test เดิม (ต้องการ database)
├── users-simple.e2e-spec.ts                     # E2E test แบบ mock (ไม่ต้องการ database)
├── jest-e2e.json                                # Jest config สำหรับ E2E tests
└── setup-e2e.ts                                 # Setup file สำหรับ E2E tests
```

## 🧪 Unit Tests

### การรัน Unit Tests

```bash
# รัน unit tests ทั้งหมด
npm test

# รัน unit tests แบบ watch mode
npm run test:watch

# รัน unit tests พร้อม coverage report
npm run test:cov
```

### Unit Tests ที่มีอยู่

#### 1. **AppService Tests** (`src/app.service.spec.ts`)
- ✅ ทดสอบว่า service ถูก defined
- ✅ ทดสอบ getHello() method

#### 2. **AppController Tests** (`src/app.controller.spec.ts`)
- ✅ ทดสอบว่า controller ส่งค่า "Hello World!" ได้ถูกต้อง

#### 3. **UsersService Tests** (`src/modules/users/services/users.service.spec.ts`)
- ✅ ทดสอบการสร้างผู้ใช้งานใหม่สำเร็จ
- ✅ ทดสอบการ throw ConflictException เมื่อ email ซ้ำ
- ✅ ทดสอบการ throw ConflictException เมื่อ username ซ้ำ
- ✅ ทดสอบการค้นหาผู้ใช้งานตาม ID
- ✅ ทดสอบการ throw NotFoundException เมื่อไม่พบผู้ใช้งาน

## 🔗 Integration Tests (E2E)

### การรัน Integration Tests

```bash
# รัน E2E test แบบ simple (ใช้ mock, ไม่ต้องการ database)
npx jest --config ./test/jest-e2e.json test/users-simple.e2e-spec.ts

# รัน E2E tests ทั้งหมด (ต้องการ database ที่ทำงาน)
npm run test:e2e
```

### Integration Tests ที่มีอยู่

#### **Users API Tests** (`test/users-simple.e2e-spec.ts`) - แบบ Mock
ไม่ต้องการ database จริง ใช้ mock service

**POST /users:**
- ✅ สร้างผู้ใช้งานใหม่สำเร็จ
- ✅ คืนค่า 400 เมื่อ email ไม่ถูกต้อง
- ✅ คืนค่า 400 เมื่อ fullName สั้นเกินไป
- ✅ คืนค่า 409 เมื่อ email มีอยู่แล้ว
- ✅ คืนค่า 409 เมื่อ username มีอยู่แล้ว
- ✅ คืนค่า 400 เมื่อขาด required fields

**GET /users/:id:**
- ✅ คืนค่าผู้ใช้งานตาม ID
- ✅ คืนค่า 404 เมื่อไม่พบผู้ใช้งาน
- ✅ คืนค่า 400 เมื่อ ID ไม่ใช่ UUID ที่ถูกต้อง

#### **Users API Tests** (`test/users.e2e-spec.ts`) - แบบใช้ Database จริง
ต้องการ database ที่เชื่อมต่อได้ เหมาะสำหรับการทดสอบ integration แบบเต็มรูปแบบ

## 📊 ตัวอย่างผลลัพธ์

### Unit Tests
```
PASS  src/app.service.spec.ts
PASS  src/app.controller.spec.ts
PASS  src/modules/users/services/users.service.spec.ts

Test Suites: 3 passed, 3 total
Tests:       10 passed, 10 total
Snapshots:   0 total
Time:        1.868 s
```

### E2E Tests (Simple Mock)
```
PASS  test/users-simple.e2e-spec.ts
  UsersController (e2e - Simple Mock)
    /users (POST)
      ✓ should create a new user successfully
      ✓ should return 400 when email is invalid
      ✓ should return 400 when fullName is too short
      ✓ should return 409 when email already exists
      ✓ should return 409 when username already exists
      ✓ should return 400 when required fields are missing
    /users/:id (GET)
      ✓ should return a user by id
      ✓ should return 404 when user not found
      ✓ should return 400 when id is not a valid UUID

Test Suites: 1 passed, 1 total
Tests:       9 passed, 9 total
```

## 🛠️ การตั้งค่า

### Jest Configuration

**Unit Tests** (`package.json`):
- rootDir: `src`
- testRegex: `.*\\.spec\\.ts$`
- มี moduleNameMapper สำหรับ path alias `src/*`

**E2E Tests** (`test/jest-e2e.json`):
- rootDir: `test`
- testRegex: `.e2e-spec.ts$`
- มี setup file สำหรับ crypto polyfill

## 💡 Tips

1. **Unit Tests** เหมาะสำหรับทดสอบ logic ของแต่ละ component แยกกัน
2. **Integration Tests (Simple Mock)** เหมาะสำหรับการพัฒนาและ CI/CD (รวดเร็ว, ไม่ต้องการ infrastructure)
3. **Integration Tests (Database)** เหมาะสำหรับ staging environment (ทดสอบการทำงานจริงกับ database)

## 🚀 Quick Start

```bash
# รัน unit tests
npm test

# รัน simple e2e tests (mock)
npx jest --config ./test/jest-e2e.json test/users-simple.e2e-spec.ts

# ดู test coverage
npm run test:cov
```

## 📝 การเพิ่ม Tests ใหม่

### Unit Test
1. สร้างไฟล์ `*.spec.ts` ในโฟลเดอร์เดียวกับไฟล์ที่ต้องการทดสอบ
2. ใช้ `@nestjs/testing` สำหรับสร้าง testing module
3. Mock dependencies ที่จำเป็น

### E2E Test
1. สร้างไฟล์ `*.e2e-spec.ts` ในโฟลเดอร์ `test/`
2. ใช้ `supertest` สำหรับทดสอบ HTTP requests
3. เลือกระหว่างการใช้ mock หรือ database จริง

---

สร้างโดย: Claude Code Assistant
วันที่: 2025-11-19
