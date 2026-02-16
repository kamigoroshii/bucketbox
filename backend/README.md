# Bucket Box Backend

Node.js + Express + GraphQL + PostgreSQL backend for Bucket Box.

## Features

- RESTful API + GraphQL
- PostgreSQL with Prisma ORM
- Redis caching
- Firebase Authentication
- Google Maps API integration
- Push notifications
- File uploads (S3)
- Real-time subscriptions (GraphQL)

## Tech Stack

- **Runtime**: Node.js v18+
- **Framework**: Express.js
- **API**: GraphQL (Apollo Server) + REST
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Cache**: Redis
- **Auth**: Firebase Admin SDK
- **Queue**: Bull (Redis-based)

## Development

```bash
npm install
npm run dev
```

## API Endpoints

### REST API
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/users/me` - Get current user
- `GET /api/bucket` - Get bucket items
- `POST /api/bucket` - Create bucket item
- `GET /api/places/nearby` - Find nearby places
- `GET /api/events` - Get events
- `POST /api/posts` - Create post

### GraphQL
- GraphQL Playground: `http://localhost:4000/graphql`

## Environment Variables

See `.env.example` for required variables.

## Database

```bash
# Run migrations
npm run migrate

# Seed database
npm run seed

# Reset database (DANGER!)
npm run db:reset
```

## Testing

```bash
npm test
npm run test:watch
npm run test:coverage
```
