# NestJS REST API with PostgreSQL

Production-ready NestJS REST API with PostgreSQL, TypeORM, advanced filtering, raw SQL queries, Docker support, and comprehensive testing.

## Features

- **Framework**: NestJS with TypeScript strict mode
- **Database**: PostgreSQL 15+ with TypeORM
- **Authentication**: JWT-based auth with role-based access control
- **API Documentation**: Swagger/OpenAPI at `/docs`
- **Containerization**: Docker Compose with health checks
- **Security**: Helmet, CORS, rate limiting, validation
- **Raw SQL Examples**: Revenue analytics, full-text search
- **Testing**: Jest unit and e2e tests
- **Migrations & Seeds**: TypeORM migrations with sample data

## Quick Start

### Prerequisites

- Docker and Docker Compose
- Node.js 18+ (for local development)

### Using Docker Compose (Recommended)

1. **Clone and setup**:
   ```bash
   git clone <repository>
   cd nest_db_ops
   cp .env.example .env
   ```

2. **Start services**:
   ```bash
   docker compose up --build
   ```

3. **Access the application**:
   - API: http://localhost:3000
   - Swagger Docs: http://localhost:3000/docs
   - Health Check: http://localhost:3000/health
   - Database: localhost:5432

### Local Development

1. **Install dependencies**:
   ```bash
   cd api
   npm install
   ```

2. **Setup database**:
   ```bash
   # Start PostgreSQL (or use Docker)
   docker run -d --name postgres -e POSTGRES_DB=app -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -p 5432:5432 postgres:15
   
   # Run migrations
   npm run migration:run
   
   # Seed data
   npm run seed:run
   ```

3. **Start development server**:
   ```bash
   npm run start:dev
   ```

## Environment Variables

Copy `.env.example` to `.env` and configure:

```env
NODE_ENV=development
APP_PORT=3000
APP_VERSION=0.1.0

DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USER=postgres
DATABASE_PASSWORD=postgres
DATABASE_NAME=app

JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=1h

ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=Admin1234!
```

## API Endpoints

### Authentication
- `POST /auth/login` - Login with email/password
- `POST /auth/test` - Test protected endpoint

### Users
- `GET /users` - List users (with filtering/pagination)
- `POST /users` - Create user
- `GET /users/:id` - Get user by ID
- `PATCH /users/:id` - Update user
- `DELETE /users/:id` - Soft delete user
- `POST /users/:id/restore` - Restore user

### Products
- `GET /products` - List products (with filtering/pagination)
- `POST /products` - Create product
- `GET /products/:id` - Get product by ID
- `PATCH /products/:id` - Update product
- `DELETE /products/:id` - Soft delete product
- `POST /products/:id/restore` - Restore product
- `POST /products/bulk-update-stock` - Bulk update stock
- `GET /products/top-by-revenue` - Top products by revenue (raw SQL)
- `GET /products/search` - Full-text search (tsvector)

### Orders
- `GET /orders` - List orders (with filtering/pagination)
- `POST /orders` - Create order
- `GET /orders/:id` - Get order by ID with items
- `PATCH /orders/:id/status` - Update order status
- `GET /orders/analytics/monthly-revenue` - Monthly revenue analytics (raw SQL)

### Health
- `GET /health` - Health check with DB connectivity

## Filtering, Pagination & Sorting

All list endpoints support:

### Pagination
- `page` (default: 1)
- `limit` (default: 20, max: 100)

### Sorting
- `sort` - comma-separated fields, prefix with `-` for DESC
- Example: `sort=-createdAt,name`

### Filtering
- `filters[field]=value` - exact match
- `filters[field]=in:(a,b,c)` - IN clause
- `filters[field]=between:(min,max)` - range
- `filters[field]=has:any:(tag1,tag2)` - array contains any
- `filters[field]=has:all:(tag1,tag2)` - array contains all
- `filters[isPublished]=true` - boolean

### Search
- `search` - free-text search on configured fields

### Example Requests

```bash
# Pagination
curl "http://localhost:3000/users?page=2&limit=10"

# Sorting
curl "http://localhost:3000/products?sort=-price,name"

# Filtering
curl "http://localhost:3000/products?filters[isPublished]=true&filters[price]=between:(100,500)"

# Search
curl "http://localhost:3000/products?search=gaming"

# Complex filtering
curl "http://localhost:3000/products?filters[tags]=has:any:(electronics,gaming)&filters[price]=between:(100,1000)&sort=-createdAt"
```

## Raw SQL Examples

### Top Products by Revenue
```bash
curl "http://localhost:3000/products/top-by-revenue?limit=5"
```

### Monthly Revenue Analytics
```bash
curl "http://localhost:3000/orders/analytics/monthly-revenue?from=2024-01-01&to=2024-12-31"
```

### Full-text Search
```bash
curl "http://localhost:3000/products/search?query=gaming laptop"
```

## Authentication

### Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"Admin1234!"}'
```

### Use Token
```bash
curl -H "Authorization: Bearer <token>" http://localhost:3000/users
```

## Database Operations

### Migrations
```bash
# Generate migration
npm run migration:generate

# Run migrations
npm run migration:run

# Revert migration
npm run migration:revert
```

### Seeds
```bash
# Run seeds
npm run seed:run
```

## Testing

```bash
# Unit tests
npm test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## Development Scripts

```bash
npm run start:dev    # Development server
npm run start:prod   # Production server
npm run build        # Build application
npm run lint         # ESLint
npm run format       # Prettier
npm run precommit    # Lint + test
```

## Project Structure

```
api/
├── src/
│   ├── common/           # Shared utilities
│   │   ├── decorators/   # Custom decorators
│   │   ├── dto/          # Common DTOs
│   │   ├── filters/      # Exception filters
│   │   ├── guards/       # Auth guards
│   │   ├── interceptors/ # Logging interceptors
│   │   └── utils/        # Query builders
│   ├── config/           # Configuration
│   ├── database/         # Migrations & seeds
│   ├── health/           # Health checks
│   ├── modules/          # Feature modules
│   │   ├── auth/         # Authentication
│   │   ├── users/        # User management
│   │   ├── products/     # Product catalog
│   │   └── orders/       # Order management
│   └── main.ts           # Application bootstrap
├── test/                 # E2E tests
├── docker-compose.yml    # Docker services
└── Dockerfile           # API container
```

## Default Admin User

- **Email**: admin@example.com
- **Password**: Admin1234!

## License

Private - All rights reserved.
