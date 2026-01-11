# Debug: Internal Server Error in Send Transaction

## Common Causes

### 1. Database Tables Missing
**Error:** Table doesn't exist

**Fix:**
```bash
cd backend
mysql -u root -p finchain < sql/schema.sql
```

### 2. Unique Constraint Violation
**Error:** Duplicate entry for key 'tx_hash'

**Fix:** Already fixed - recipient transaction now uses different hash

### 3. Missing Balance
**Error:** Trying to update non-existent balance

**Fix:** Code now creates balance if it doesn't exist

### 4. Database Connection Issue
**Error:** PDO connection failed

**Fix:**
- Check MySQL is running
- Check `.env` file has correct credentials
- Run: `php test-database.php`

## How to Debug

### Step 1: Check PHP Error Logs

**Find error log location:**
```bash
php -i | grep error_log
```

**Or check:**
- XAMPP: `/Applications/XAMPP/xamppfiles/logs/php_error_log`
- MAMP: `/Applications/MAMP/logs/php_error.log`

### Step 2: Enable Error Display

Add to top of `api/transactions/send.php` (temporarily):
```php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);
```

### Step 3: Test Endpoint Directly

```bash
# Get a token first (login)
TOKEN="your-jwt-token-here"

# Test send transaction
curl -X POST http://localhost:8000/api/transactions/send \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "to": "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
    "amount": 10,
    "currency": "USDT"
  }'
```

### Step 4: Check Database

```sql
-- Check if tables exist
SHOW TABLES;

-- Check transactions table structure
DESCRIBE transactions;

-- Check recent transactions
SELECT * FROM transactions ORDER BY id DESC LIMIT 5;

-- Check balances
SELECT * FROM balances;
```

## Quick Fixes

### Fix 1: Ensure Tables Exist
```bash
cd backend
php test-send-transaction.php
```

### Fix 2: Check Database Connection
```bash
cd backend
php test-database.php
```

### Fix 3: Verify User Has Balance
```sql
SELECT u.id, u.email, b.currency, b.available 
FROM users u 
LEFT JOIN balances b ON u.id = b.user_id 
WHERE u.id = YOUR_USER_ID;
```

## Updated Error Handling

The code now:
- ✅ Logs errors to PHP error log
- ✅ Returns detailed error messages
- ✅ Handles missing balances gracefully
- ✅ Prevents sending to yourself
- ✅ Uses unique transaction hashes

## Test It

1. **Check backend is running:**
   ```bash
   cd backend
   php -S localhost:8000 -t api
   ```

2. **Check browser console** for the actual error message

3. **Check PHP error log** for detailed error

4. **Run test script:**
   ```bash
   cd backend
   php test-send-transaction.php
   ```

The error message should now be more specific and help identify the exact issue!
