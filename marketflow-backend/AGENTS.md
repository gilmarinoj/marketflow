# Marketflow - AI Agent Guide

## Project Overview

Marketflow is a **NestJS-based REST API** for a market/inventory management system. It provides comprehensive backend services for managing products, categories, suppliers, customers, orders, purchases, inventory (stocks), warehouses, employees, shippers, deliveries, discounts, and user authentication.

### Key Characteristics
- **Framework**: NestJS (v11.0.0) with TypeScript
- **Database**: PostgreSQL (v15.1) with TypeORM (v0.3.20)
- **Authentication**: JWT-based with role-based access control (RBAC)
- **API Documentation**: Swagger/OpenAPI (available at `/documentacion` in development mode)
- **Architecture**: Modular monolith with clear separation of concerns

---

## Technology Stack

| Component | Technology | Version |
|-----------|------------|---------|
| Runtime | Node.js | - |
| Framework | NestJS | ^11.0.0 |
| Language | TypeScript | ^5.1.3 |
| Database | PostgreSQL | 15.1 |
| ORM | TypeORM | ^0.3.20 |
| Authentication | @nestjs/jwt | ^11.0.0 |
| Validation | class-validator | ^0.14.1 |
| API Docs | @nestjs/swagger | ^11.0.0 |
| Logging | morgan | ^1.10.0 |

---

## Project Structure

```
src/
├── app.module.ts                 # Root application module
├── main.ts                       # Application entry point
├── auth/                         # Authentication & authorization
│   ├── auth.controller.ts
│   ├── auth.module.ts
│   ├── auth.service.ts
│   ├── dto/
│   ├── decorators/               # @PublicAccess, @AdminAccess, @Roles
│   └── guards/                   # AuthGuard, RoleGuard
├── categories/                   # Product categories module
├── common/                       # Shared resources
│   ├── config/
│   │   ├── base.entity.ts        # Abstract base entity (id, createdAt, updatedAt, isActive)
│   │   └── data.source.ts        # TypeORM data source configuration
│   ├── constants/                # Application constants
│   ├── decorators/               # Custom decorators (@Auth, API response decorators)
│   ├── dtos/pagination/          # Pagination DTO
│   ├── enums/                    # Enums (UserRole, UserGender, PurchaseStatus)
│   ├── errors/                   # ManagerError class
│   ├── interfaces/               # API response interfaces
│   └── types/                    # Type definitions
├── customers/                    # Customers module
├── deliveries/                   # Deliveries module
├── delivery-orders/              # Delivery orders junction module
├── discount-products/            # Discount-product relations module
├── discounts/                    # Discounts module
├── employees/                    # Employees module
├── migrations/                   # TypeORM migrations
├── order-details/                # Order details module
├── orders/                       # Orders module
├── payment-methods/              # Payment methods module
├── products/                     # Products module
├── purchases/                    # Purchases module
├── shippers/                     # Shippers module
├── stocks/                       # Inventory/stock module
├── suppliers/                    # Suppliers module
├── users/                        # Users module
└── warehouses/                   # Warehouses module
```

### Module Convention
Each domain module follows a consistent structure:
- `{module}.controller.ts` - HTTP request handlers
- `{module}.service.ts` - Business logic
- `{module}.module.ts` - Module definition
- `dto/` - Data Transfer Objects (create, update)
- `entities/` - TypeORM entities
- `interfaces/` - Module-specific interfaces (if any)

---

## Environment Configuration

The application uses environment-specific configuration files:

| File | Purpose |
|------|---------|
| `.env.development` | Development environment |
| `.env.production` | Production environment |
| `.env.example` | Template for environment variables |

### Required Environment Variables

```bash
# Ports
PORT=3000

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
POSTGRES_DB=market
POSTGRES_USER=umarket
POSTGRES_PASSWORD=secret123456

# Security
JWT_SECRET=your-secret-key
```

---

## Build and Run Commands

### Development
```bash
# Install dependencies
npm install

# Start development server with watch mode
npm run start:dev

# Start in debug mode
npm run start:debug

# Start production build
npm run start:prod
```

### Build
```bash
# Compile TypeScript to dist/
npm run build
```

### Database Operations
```bash
# Generate migration (development)
npm run m:gen:dev

# Run migrations (development)
npm run m:run:dev

# Generate migration (production)
npm run m:gen

# Run migrations (production)
npm run m:run
```

### Docker
```bash
# Start PostgreSQL container
docker compose up -d
```

---

## Testing

| Command | Description |
|---------|-------------|
| `npm run test` | Run unit tests |
| `npm run test:watch` | Run unit tests in watch mode |
| `npm run test:cov` | Run tests with coverage report |
| `npm run test:debug` | Debug tests with Node inspector |
| `npm run test:e2e` | Run end-to-end tests |

### Test Configuration
- **Unit Tests**: Jest with ts-jest, test files: `*.spec.ts`
- **E2E Tests**: Jest with Supertest, test files: `*.e2e-spec.ts`
- **Coverage**: Reports generated in `coverage/` directory

---

## Code Style Guidelines

### ESLint Configuration
- Parser: `@typescript-eslint/parser`
- Extends: `@typescript-eslint/recommended`, `prettier`
- Rules: Explicit return types and function boundary types are **off** (not enforced)
- `no-explicit-any`: **off** (allowed)

### Prettier Configuration
```json
{
  "singleQuote": true,
  "trailingComma": "all"
}
```

### Formatting Commands
```bash
# Format code with Prettier
npm run format

# Lint and fix issues
npm run lint
```

---

## Architecture Patterns

### Base Entity
All entities extend `BaseEntity` which provides:
- `id`: UUID primary key (auto-generated)
- `createdAt`: Timestamp of creation
- `updatedAt`: Timestamp of last update
- `isActive`: Soft delete flag (default: true)

### Naming Strategy
Uses `SnakeNamingStrategy` from `typeorm-naming-strategies`:
- Database columns: `snake_case` (e.g., `created_at`)
- Entity properties: `camelCase` (e.g., `createdAt`)

### Authentication & Authorization

#### JWT Configuration
- Global JWT module with 60-second expiration (short-lived tokens)
- Secret from environment variable `JWT_SECRET`

#### Guards
1. **AuthGuard**: Validates JWT token from `Authorization: Bearer <token>` header
2. **RoleGuard**: Checks user roles against required roles for the endpoint

#### Decorators
- `@Auth(...roles)` - Composite decorator applying AuthGuard, RoleGuard, and Swagger auth
- `@PublicAccess()` - Skip authentication
- `@AdminAccess()` - Admin-only access
- `@Roles(...roles)` - Assign roles metadata

### API Response Pattern
All API responses follow standardized interfaces:
- `ApiOneResponse<T>`: Single resource response
- `ApiAllResponse<T>`: Paginated list response with metadata

### Error Handling
Custom `ManagerError` class creates structured HTTP exceptions with:
- `error`: Error type name
- `statusCode`: HTTP status code
- `message`: Error description

---

## Database Schema

### Entities Overview

| Entity | Description |
|--------|-------------|
| `user` | System users with roles (ADMIN, USER) |
| `category` | Product categories |
| `supplier` | Product suppliers |
| `product` | Products with pricing |
| `warehouse` | Storage locations |
| `stock` | Inventory records (product + warehouse + quantity) |
| `customer` | Customer information |
| `employee` | Employee records |
| `shipper` | Shipping/delivery providers |
| `order` | Customer orders |
| `order_details` | Line items for orders |
| `purchase` | Purchase records |
| `payment_methods` | Available payment methods |
| `delivery` | Delivery records |
| `delivery_orders` | Junction for deliveries and orders |
| `discount` | Discount campaigns |
| `discount_products` | Junction for discounts and products |

### Enum Types
- `user_gender_enum`: 'male', 'female'
- `user_role_enum`: 'ADMIN', 'USER'
- `purchase_status_enum`: 'CREATED', 'MODIFIED', 'PENDING_APPROVAL', 'APPROVED', 'IN_PROCESS', 'PROCESSED', 'REJECTED', 'CANCELED'

---

## Security Considerations

### Authentication
- JWT tokens required for protected endpoints
- Tokens expire after 60 seconds (very short-lived)
- Bearer token format: `Authorization: Bearer <token>`

### Validation
- Global `ValidationPipe` enabled with:
  - `whitelist: true` - Strip non-defined properties
  - `forbidNonWhitelisted: true` - Reject requests with extra properties
  - `transform: true` - Auto-transform payloads to DTO instances

### Role-Based Access Control
Two roles defined:
- `ADMIN`: Full access to all endpoints
- `USER`: Limited access (typically read-only on most resources)

### Environment Variables
- Never commit `.env.development` or `.env.production` to version control
- Use strong, unique JWT secrets in production

---

## API Documentation

Swagger documentation is auto-generated and available at:
- **Development**: `http://localhost:3000/documentacion`
- **Production**: Not exposed (conditional on `NODE_ENV === 'development'`)

### Swagger Features
- Bearer authentication support
- API response decorators for consistent documentation
- Tag-based organization by module

---

## Available Skills

This project has the following AI skills available in `.agents/skills/`:

| Skill | Purpose |
|-------|---------|
| `nestjs-best-practices` | NestJS architecture patterns |
| `nestjs-expert` | NestJS module/controller/service scaffolding |
| `typeorm` | TypeORM entity and migration guidance |
| `postgresql-optimization` | PostgreSQL-specific optimizations |
| `database-optimizer` | Query performance optimization |
| `nodejs-backend-patterns` | Node.js backend best practices |

---

## Common Development Tasks

### Adding a New Module
1. Generate module: `nest g module {name}`
2. Generate controller: `nest g controller {name}`
3. Generate service: `nest g service {name}`
4. Create entity extending `BaseEntity`
5. Create DTOs with `class-validator` decorators
6. Add to `AppModule` imports

### Creating a Migration
```bash
# After modifying entities
npm run m:gen:dev -- src/migrations/{migration-name}

# Apply migrations
npm run m:run:dev
```

### Adding a Protected Endpoint
```typescript
@Auth('ADMIN', 'USER')  // Specify required roles
@Get()
findAll() {
  // Endpoint logic
}
```

### Adding Swagger Documentation
```typescript
@ApiTags('resource-name')
@ApiResponseFindAll('resource-name')
@Get()
findAll(@Query() paginationDto: PaginationDto) {
  // Endpoint logic
}
```

---

## Important Notes

1. **Short JWT Expiry**: Tokens expire after 60 seconds - clients must implement refresh logic or re-authenticate frequently
2. **StrictNullChecks Disabled**: TypeScript's strict null checks are off - be careful with null/undefined handling
3. **Synchronize Disabled**: TypeORM `synchronize: false` - always use migrations for schema changes
4. **Environment Trimming**: The code uses `.trim()` on `NODE_ENV` - ensure no trailing spaces in env files
5. **Snake Case Tables**: Database uses snake_case naming via `SnakeNamingStrategy`
