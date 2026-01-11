# Update Database for Balance Tables

## What Changed

1. **Balance now starts at ZERO** (no more demo data)
2. **New database tables created:**
   - `balances` - Stores user balances per currency
   - `assets` - Stores individual asset information

## How to Update Database

### Option 1: Using phpMyAdmin (Easiest)

1. Go to: `http://localhost/phpmyadmin`
2. Select `finchain` database
3. Click "SQL" tab
4. Copy and paste this SQL:

```sql
-- Balances table
CREATE TABLE IF NOT EXISTS balances (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    currency VARCHAR(10) NOT NULL DEFAULT 'USDT',
    available DECIMAL(20, 8) NOT NULL DEFAULT 0.00000000,
    locked DECIMAL(20, 8) NOT NULL DEFAULT 0.00000000,
    total DECIMAL(20, 8) NOT NULL DEFAULT 0.00000000,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_currency (user_id, currency),
    INDEX idx_user (user_id),
    INDEX idx_currency (currency)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Assets table
CREATE TABLE IF NOT EXISTS assets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    symbol VARCHAR(10) NOT NULL,
    name VARCHAR(100) NOT NULL,
    balance DECIMAL(20, 8) NOT NULL DEFAULT 0.00000000,
    value DECIMAL(20, 8) NOT NULL DEFAULT 0.00000000,
    price DECIMAL(20, 8) NOT NULL DEFAULT 0.00000000,
    change24h DECIMAL(10, 4) NOT NULL DEFAULT 0.0000,
    icon VARCHAR(255) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_symbol (user_id, symbol),
    INDEX idx_user (user_id),
    INDEX idx_symbol (symbol)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

5. Click "Go"

### Option 2: Using Terminal

```bash
cd backend
mysql -u root -p finchain < sql/schema.sql
```

**Note:** This will recreate all tables. If you have existing data, use Option 1 instead.

## Verify Tables Created

1. Go to phpMyAdmin
2. Select `finchain` database
3. You should see:
   - ✅ `balances` table
   - ✅ `assets` table

## Test It

1. **Start backend:**
   ```bash
   cd backend
   php -S localhost:8000 -t api
   ```

2. **Login to your app**

3. **Check balance:**
   - Should show **$0.00** (zero balance)

4. **Add funds:**
   - Click "Add Funds" button
   - Enter amount (e.g., 100)
   - Select currency (USDT, ETH, or BTC)
   - Click "Add Funds"
   - Balance should update!

## What Happens Now

- **Initial balance:** All users start with **$0.00**
- **Add funds:** Updates `balances` and `assets` tables
- **Balance tracking:** Stored in database, not demo data
- **Multiple currencies:** Supports USDT, ETH, BTC

## Troubleshooting

### Error: "Table already exists"
- Tables might already exist
- That's OK! Just verify they have the correct structure

### Error: "Foreign key constraint fails"
- Make sure `users` table exists first
- Run the full schema: `mysql -u root -p finchain < sql/schema.sql`

### Balance still shows old demo data
- Clear browser cache
- Restart frontend: `npm run dev`
- Check backend is running: `php -S localhost:8000 -t api`

## Database Structure

### balances table
- `user_id` - Links to users table
- `currency` - USDT, ETH, BTC, etc.
- `available` - Available balance
- `locked` - Locked balance
- `total` - Total balance

### assets table
- `user_id` - Links to users table
- `symbol` - ETH, USDT, BTC
- `name` - Full name (Ethereum, Tether, etc.)
- `balance` - Amount owned
- `value` - Total value in USD
- `price` - Current price
- `change24h` - 24h price change

## Summary

✅ Balance starts at **ZERO**
✅ Database tables created for balance tracking
✅ Add funds updates database
✅ Balance persists across sessions
