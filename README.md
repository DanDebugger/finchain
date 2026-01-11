# FinChain - Blockchain Finance Application

A minimalist, secure blockchain-powered finance application built with React, TypeScript, PHP, and Motoko smart contracts.

## 🏗️ Architecture

### Frontend (React + TypeScript)
- **Framework**: React 19 with Vite
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Hooks
- **Routing**: React Router v7
- **HTTP Client**: Axios

### Backend (PHP)
- **Language**: PHP 8.0+
- **Database**: MySQL/MariaDB
- **Authentication**: JWT tokens
- **API**: RESTful endpoints

### Blockchain (Motoko)
- **Platform**: Internet Computer (IC)
- **Language**: Motoko
- **Smart Contracts**: Asset management and transactions

## 📁 Project Structure

```
finchain/
├── src/                          # Frontend source
│   ├── components/              # React components
│   │   ├── ui/                  # Reusable UI components
│   │   ├── wallet/              # Wallet components
│   │   ├── balance/             # Balance components
│   │   └── transactions/        # Transaction components
│   ├── pages/                   # Page components
│   ├── hooks/                   # Custom React hooks
│   ├── services/                # API services
│   ├── types/                   # TypeScript types
│   └── utils/                   # Utility functions
├── backend/                     # PHP backend
│   ├── api/                    # API endpoints
│   │   ├── auth/               # Authentication endpoints
│   │   └── wallet/             # Wallet endpoints
│   ├── config/                 # Configuration files
│   ├── services/               # Business logic
│   ├── utils/                  # Utility functions
│   └── sql/                    # Database schema
├── smart-contracts/            # Motoko smart contracts
│   └── FinChain.mo            # Main smart contract
└── public/                     # Static assets
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- PHP 8.0+
- MySQL/MariaDB
- Internet Computer SDK (for smart contracts)

### Frontend Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Update environment variables in `.env`:
```
VITE_API_BASE_URL=http://localhost:8000/api
```

4. Start development server:
```bash
npm run dev
```

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Update database and JWT configuration in `.env`

4. Create database and run migrations:
```bash
mysql -u root -p < sql/schema.sql
```

5. Start PHP development server:
```bash
php -S localhost:8000 -t api
```

### Smart Contract Deployment

1. Install Internet Computer SDK:
```bash
sh -ci "$(curl -fsSL https://internetcomputer.org/install.sh)"
```

2. Deploy smart contract:
```bash
dfx deploy FinChain
```

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Input validation and sanitization
- SQL injection prevention (prepared statements)
- CORS configuration
- Secure token storage

## 📡 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `POST /api/auth/logout` - User logout
- `GET /api/auth/profile` - Get user profile

### Wallet
- `POST /api/wallet/connect` - Connect wallet
- `POST /api/wallet/disconnect` - Disconnect wallet
- `GET /api/wallet/balance` - Get wallet balance
- `GET /api/wallet/transactions` - Get transaction history

### Transactions
- `POST /api/transactions/send` - Send transaction
- `GET /api/transactions/:id` - Get transaction details
- `GET /api/transactions/status/:hash` - Get transaction status

## 🎨 Design Principles

- **Minimalist**: Clean, uncluttered interface
- **Mobile-First**: Responsive design for all devices
- **Accessible**: WCAG 2.1 AA compliant
- **Performance**: Optimized for speed and efficiency
- **Security**: Industry-standard security practices

## 🧪 Testing

```bash
# Frontend tests
npm run test

# Backend tests
cd backend && phpunit
```

## 📦 Building for Production

```bash
# Build frontend
npm run build

# The build output will be in the `dist/` directory
```

## 🔄 Data Flow

1. **User Authentication**: User logs in → JWT token generated → Stored in localStorage
2. **Wallet Connection**: User connects wallet → Address stored → Balance fetched
3. **Transaction**: User initiates transaction → Backend validates → Smart contract executes → Status updated
4. **Balance Updates**: Periodic polling or WebSocket updates for real-time balance

## 🛠️ Development

### Adding New Components

1. Create component in appropriate directory
2. Add TypeScript types if needed
3. Export from component index if applicable
4. Update documentation

### Adding API Endpoints

1. Create PHP file in `backend/api/`
2. Add route handling
3. Implement validation and business logic
4. Return JSON response
5. Update API documentation

## 📝 License

MIT License - see LICENSE file for details

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📧 Support

For issues and questions, please open an issue on GitHub.
# finchain
# finchain
# finchain
# finchain
