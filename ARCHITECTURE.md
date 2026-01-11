# FinChain Architecture Documentation

## System Overview

FinChain is a full-stack blockchain finance application with a clear separation of concerns across three main layers:

1. **Frontend Layer** (React + TypeScript)
2. **Backend Layer** (PHP REST API)
3. **Blockchain Layer** (Motoko Smart Contracts)

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    Frontend (React/TS)                       │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │ Dashboard│  │  Wallet   │  │Transactions│ │  Auth    │  │
│  └────┬─────┘  └────┬──────┘  └────┬──────┘  └────┬─────┘  │
│       │             │              │              │         │
│       └─────────────┴──────────────┴──────────────┘         │
│                          │                                   │
│                    ┌─────▼─────┐                            │
│                    │ API Client │                            │
│                    │  (Axios)   │                            │
│                    └─────┬─────┘                            │
└──────────────────────────┼──────────────────────────────────┘
                           │ HTTP/REST
┌──────────────────────────▼──────────────────────────────────┐
│                 Backend (PHP REST API)                       │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │   Auth   │  │  Wallet  │  │Transaction│ │ Blockchain│   │
│  │ Endpoint │  │ Endpoint │  │ Endpoint  │ │  Service  │   │
│  └────┬─────┘  └────┬──────┘  └────┬──────┘  └────┬─────┘   │
│       │             │              │              │          │
│       └─────────────┴──────────────┴──────────────┘          │
│                          │                                     │
│                    ┌─────▼─────┐                              │
│                    │  Database  │                              │
│                    │  (MySQL)   │                              │
│                    └───────────┘                              │
└──────────────────────────┬────────────────────────────────────┘
                           │
                           │ RPC/API Calls
┌──────────────────────────▼──────────────────────────────────┐
│              Blockchain (Internet Computer)                 │
│  ┌──────────────────────────────────────────────────────┐  │
│  │         FinChain Smart Contract (Motoko)              │  │
│  │  - Asset Management                                   │  │
│  │  - Transaction Processing                             │  │
│  │  - Balance Tracking                                   │  │
│  └──────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. Authentication Flow

```
User → Login Form → Frontend API Call → PHP Backend
  → Database Validation → JWT Generation → Response
  → Token Storage (localStorage) → Dashboard Access
```

### 2. Wallet Connection Flow

```
User → Connect Wallet → Frontend → PHP Backend
  → Wallet Provider (MetaMask/etc) → Address Retrieval
  → Database Update → Balance Fetch → Display
```

### 3. Transaction Flow

```
User → Transaction Form → Frontend Validation
  → PHP Backend → Validation & Authorization
  → Smart Contract Call → Transaction Submission
  → Status Polling → UI Update
```

### 4. Balance Update Flow

```
Periodic Polling (30s) → PHP Backend → Blockchain Query
  → Balance Calculation → Response → UI Update
```

## Component Architecture

### Frontend Components

#### UI Components (`src/components/ui/`)
- **Card**: Reusable card container with variants
- **Modal**: Accessible modal dialog
- **Button**: Styled button with loading states
- **Input**: Form input with validation
- **Badge**: Status indicators
- **Loader**: Loading spinner

#### Feature Components
- **WalletButton**: Wallet connection/disconnection UI
- **WalletConnectModal**: Wallet provider selection
- **BalanceCard**: Total balance display
- **AssetList**: Asset portfolio view
- **TransactionList**: Transaction history

#### Hooks (`src/hooks/`)
- **useWallet**: Wallet connection state management
- **useBalance**: Balance fetching and updates
- **useTransactions**: Transaction history management

#### Services (`src/services/`)
- **api.ts**: Centralized API client with interceptors

### Backend Structure

#### API Endpoints (`backend/api/`)
- **auth/**: Authentication endpoints
- **wallet/**: Wallet management endpoints
- **transactions/**: Transaction endpoints

#### Services (`backend/services/`)
- **blockchain_service.php**: Blockchain interaction layer

#### Utilities (`backend/utils/`)
- **jwt.php**: JWT token generation and validation
- **validation.php**: Input validation and sanitization

#### Configuration (`backend/config/`)
- **database.php**: Database connection and configuration

## Security Architecture

### Authentication
- JWT tokens with expiration
- Secure token storage (localStorage with XSS protection)
- Password hashing with bcrypt
- Token refresh mechanism

### API Security
- CORS configuration
- Input validation and sanitization
- SQL injection prevention (prepared statements)
- Rate limiting (recommended for production)

### Blockchain Security
- Smart contract access control
- Transaction validation
- Balance checks before transfers
- Atomic transactions

## Database Schema

### Users Table
- Stores user credentials and wallet addresses
- Indexed on email and wallet_address

### Transactions Table
- Caches blockchain transactions
- Indexed on user_id, tx_hash, and timestamp

### Wallet Connections Table
- Tracks wallet provider connections
- Historical connection data

## Smart Contract Architecture

### FinChain Contract (`FinChain.mo`)

#### State Variables
- `assets`: HashMap of available assets
- `wallets`: HashMap of user wallets
- `transactions`: HashMap of transaction history

#### Key Functions
- `getBalance(assetId)`: Query user balance
- `transfer(to, amount, assetId)`: Execute transfer
- `getTransactionHistory(limit)`: Retrieve transactions
- `deposit(amount, assetId)`: Deposit assets (testing)

#### Security Features
- Principal-based access control
- Balance validation before transfers
- Atomic state updates
- Transaction status tracking

## API Design

### RESTful Principles
- Resource-based URLs
- HTTP method semantics
- JSON request/response format
- Standard HTTP status codes

### Response Format
```json
{
  "success": true,
  "data": { ... },
  "error": null,
  "message": "Optional message"
}
```

### Error Handling
- Consistent error response format
- Appropriate HTTP status codes
- Descriptive error messages
- Client-friendly error handling

## Performance Optimizations

### Frontend
- Component lazy loading
- API response caching
- Debounced user inputs
- Optimistic UI updates

### Backend
- Database query optimization
- Connection pooling
- Response caching where appropriate
- Efficient data serialization

### Blockchain
- Batch operations where possible
- Efficient data structures
- Minimal state updates

## Scalability Considerations

### Horizontal Scaling
- Stateless API design
- Database connection pooling
- Load balancer ready
- CDN for static assets

### Caching Strategy
- API response caching
- Database query caching
- Static asset caching
- Browser caching

### Database Optimization
- Proper indexing
- Query optimization
- Connection pooling
- Read replicas (for production)

## Deployment Architecture

### Development
- Local development servers
- Hot module replacement
- Development database
- Local blockchain testing

### Production
- Build optimization
- Environment variables
- Secure configuration
- Monitoring and logging
- Error tracking

## Best Practices

### Code Organization
- Modular component structure
- Separation of concerns
- Reusable utilities
- Type safety (TypeScript)

### Security
- Input validation
- Output sanitization
- Secure authentication
- Error message sanitization

### Testing
- Unit tests for utilities
- Integration tests for API
- Component tests for UI
- End-to-end tests for flows

### Documentation
- Code comments
- API documentation
- Architecture documentation
- Deployment guides

## Future Enhancements

1. **Real-time Updates**: WebSocket integration for live balance updates
2. **Multi-chain Support**: Support for multiple blockchain networks
3. **Advanced Analytics**: Transaction analytics and reporting
4. **Mobile App**: React Native mobile application
5. **DeFi Integration**: Integration with DeFi protocols
6. **NFT Support**: Non-fungible token management
7. **Staking**: Staking functionality
8. **Swaps**: Token swap functionality
