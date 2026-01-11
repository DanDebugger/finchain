# FinChain PHP Backend

## Quick Start

### 1. Install Dependencies

No npm dependencies needed - just PHP 8.0+ and MySQL.

### 2. Configure Environment

Create a `.env` file in the `backend` directory:

```bash
cd backend
cp .env.example .env
```

Edit `.env` with your database credentials:
```
DB_HOST=localhost
DB_NAME=finchain
DB_USER=root
DB_PASS=your_password
JWT_SECRET=your-secret-key-change-in-production
```

### 3. Create Database

```bash
mysql -u root -p < sql/schema.sql
```

### 4. Start PHP Server

```bash
# From the backend directory
php -S localhost:8000 -t api

# Or from project root
cd backend && php -S localhost:8000 -t api
```

The API will be available at `http://localhost:8000`

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Wallet
- `POST /api/wallet/connect` - Connect wallet
- `POST /api/wallet/disconnect` - Disconnect wallet
- `GET /api/wallet/balance` - Get balance (requires auth)
- `GET /api/wallet/transactions` - Get transactions (requires auth)

## Testing Endpoints

### Register User
```bash
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "Password123",
    "confirmPassword": "Password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "Password123"
  }'
```

### Get Balance (with token)
```bash
curl -X GET http://localhost:8000/api/wallet/balance \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## Troubleshooting

### Error: "Database connection failed"
- Check MySQL is running: `mysql -u root -p`
- Verify credentials in `.env`
- Make sure database exists: `mysql -u root -p -e "SHOW DATABASES;"`

### Error: "Class not found"
- Make sure all require_once paths are correct
- Check file permissions

### Error: "Method not allowed"
- Verify you're using the correct HTTP method (GET, POST, etc.)
- Check the endpoint URL

### Port 8000 already in use
```bash
# Find and kill the process
lsof -ti:8000 | xargs kill -9

# Or use a different port
php -S localhost:8001 -t api
```

## File Structure

```
backend/
├── api/
│   ├── index.php          # Router/entry point
│   ├── auth/
│   │   ├── login.php
│   │   └── register.php
│   └── wallet/
│       ├── balance.php
│       ├── transactions.php
│       ├── connect.php
│       └── disconnect.php
├── config/
│   └── database.php
├── services/
│   └── blockchain_service.php
├── utils/
│   ├── jwt.php
│   └── validation.php
└── sql/
    └── schema.sql
```

## Notes

- The API uses JWT for authentication
- All endpoints return JSON
- CORS is enabled for development
- Error messages are returned in the response
