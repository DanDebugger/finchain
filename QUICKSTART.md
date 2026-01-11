# FinChain Quick Start Guide

## 🚀 Quick Setup (5 Minutes)

### 1. Frontend Setup

```bash
# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start development server
npm run dev
```

The frontend will be available at `http://localhost:5173`

### 2. Backend Setup

```bash
# Navigate to backend
cd backend

# Test PHP setup (optional)
php test-api.php

# Create environment file
cp .env.example .env

# Edit .env with your database credentials
# DB_HOST=localhost
# DB_NAME=finchain
# DB_USER=root
# DB_PASS=your_password
# JWT_SECRET=your-secret-key

# Create database
mysql -u root -p < sql/schema.sql

# Start PHP server (Option 1: Using script)
./start-server.sh

# OR Start PHP server (Option 2: Manual)
php -S localhost:8000 -t api
```

The API will be available at `http://localhost:8000/api`

**Note:** The backend is optional - the frontend works in demo mode without it!

### 3. Test the Application

1. Open `http://localhost:5173`
2. Register a new account
3. Login with your credentials
4. Connect a wallet (simulated for now)
5. View your dashboard with balance and transactions

## 📋 Default Test Data

The backend includes mock data for testing:
- Sample transactions
- Sample assets (ETH, USDT)
- Mock balance data

## 🔧 Configuration

### Frontend Environment Variables

Edit `.env`:
```
VITE_API_BASE_URL=http://localhost:8000/api
```

### Backend Environment Variables

Edit `backend/.env`:
```
DB_HOST=localhost
DB_NAME=finchain
DB_USER=root
DB_PASS=your_password
JWT_SECRET=your-secret-key-change-in-production
BLOCKCHAIN_RPC_URL=https://mainnet.infura.io/v3/your-key
CONTRACT_ADDRESS=0x...
```

## 🧪 Testing Endpoints

### Login
```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Get Balance (requires auth token)
```bash
curl -X GET http://localhost:8000/api/wallet/balance \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## 📱 Features

✅ User authentication (login/register)
✅ Wallet connection interface
✅ Balance overview
✅ Asset portfolio
✅ Transaction history
✅ Responsive mobile design
✅ Dark mode support

## 🐛 Troubleshooting

### Frontend not connecting to backend
- Check `VITE_API_BASE_URL` in `.env`
- Ensure backend server is running
- Check CORS configuration

### Database connection errors
- Verify database credentials in `backend/.env`
- Ensure MySQL is running
- Check database exists: `mysql -u root -p -e "SHOW DATABASES;"`

### JWT token errors
- Verify `JWT_SECRET` is set in `backend/.env`
- Check token expiration
- Clear localStorage and re-login

## 📚 Next Steps

1. Read [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed architecture
2. Review [README.md](./README.md) for full documentation
3. Customize the design and add your branding
4. Integrate real blockchain providers
5. Deploy to production

## 💡 Tips

- Use browser DevTools to inspect API calls
- Check browser console for errors
- Use React DevTools for component debugging
- Monitor network tab for API responses
