## Event Booking System

A Nest.js API for users, events, and bookings with JWT auth, TypeORM, and Swagger docs.

### Prerequisites
- Node.js 18+
- MySQL (or compatible) and database created

### Installation

```bash
npm install
```

### Configuration
Set required environment variables (e.g. in a `.env`):

```bash
DATABASE_URL=mysql://user:pass@localhost:3306/event_db
JWT_SECRET=supersecret
PORT=3000
```

Ensure your TypeORM configuration in `AppModule` points to your DB. This template uses TypeORM v0.3 with Nest integration.

### Running the project

```bash
# development
npm run start

# watch mode
npm run start:dev

# production
npm run build && npm run start:prod
```

### API Documentation (Swagger)

After starting the app, open:

```
http://localhost:3000/api
```

The docs include bearer authentication; click “Authorize” and paste `Bearer <JWT>` tokens to try protected endpoints.

### Testing

```bash
# unit tests
npm run test

# e2e tests
npm run test:e2e

# coverage
npm run test:cov
```

### Migrations (TypeORM)

This project uses TypeORM v0.3. To run migrations you need a DataSource file (e.g. `src/data-source.ts`). Example minimal data source:

```ts
import { DataSource } from 'typeorm';

export default new DataSource({
  type: 'mysql',
  url: process.env.DATABASE_URL,
  entities: ['dist/**/*.entity.js'],
  migrations: ['dist/migrations/*.js'],
});
```

Build first so compiled files exist, then run migrations with the TypeORM CLI:

```bash
# install CLI locally if needed
npm i -D typeorm

# compile TS
npm run build

# run pending migrations
npx typeorm -d dist/src/data-source.js migration:run

# revert last migration
npx typeorm -d dist/src/data-source.js migration:revert

# generate a new migration (after changing entities)
npx typeorm -d dist/src/data-source.js migration:generate dist/migrations/Init
```

If you prefer, enable `synchronize: true` during development to auto-sync schema (not recommended for production).

### Notes
- Default Swagger route: `/api`
- Bearer JWT is required for protected routes
- Pagination query params available for `GET /events`: `page`, `limit`
