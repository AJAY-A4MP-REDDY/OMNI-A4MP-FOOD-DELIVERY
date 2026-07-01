# OMNI+A4MP Backend

Production-ready Node.js Express backend for food delivery platform.

## Installation

```bash
npm install
```

## Configuration

```bash
cp .env.example .env
# Edit .env with your credentials
```

## Development

```bash
npm run dev
```

## Build & Production

```bash
npm run build
npm start
```

## Database Seeding

```bash
npm run seed
```

## Testing

```bash
npm run test
```

## Project Structure

```
src/
├── controllers/     # Request handlers
├── models/          # MongoDB schemas
├── routes/          # API routes
├── middleware/      # Express middleware
├── services/        # Business logic
├── validators/      # Input validation
├── socket/          # Socket.io handlers
├── config/          # Configuration files
├── utils/           # Utility functions
├── types/           # TypeScript types
└── server.ts        # Entry point
```

## API Endpoints

### Authentication
- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/refresh

### Restaurants
- GET /api/restaurants
- POST /api/restaurants
- GET /api/restaurants/:id
- PUT /api/restaurants/:id

### Foods
- GET /api/foods
- POST /api/foods
- PUT /api/foods/:id
- DELETE /api/foods/:id

### Orders
- GET /api/orders
- POST /api/orders
- GET /api/orders/:id
- PUT /api/orders/:id

### Admin
- GET /api/admin/dashboard
- GET /api/admin/users
- GET /api/admin/restaurants
- GET /api/admin/orders

## Environment Variables

- NODE_ENV: development/production
- PORT: Server port
- MONGODB_URI: MongoDB connection string
- JWT_SECRET: JWT secret key
- RAZORPAY_KEY_ID: Razorpay API key
- RAZORPAY_KEY_SECRET: Razorpay API secret
- GOOGLE_MAPS_API_KEY: Google Maps API key

## License

MIT
