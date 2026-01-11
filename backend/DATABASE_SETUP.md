# Database Setup Guide

## Problem: Can't Fetch Data from PHP

If you can't fetch data, it's usually because:
1. Database doesn't exist
2. Tables don't exist
3. Wrong database credentials
4. MySQL server not running

## Quick Setup (Using phpMyAdmin)

### Step 1: Open phpMyAdmin

1. Go to: `http://localhost/phpmyadmin` (or your phpMyAdmin URL)
2. Login with your MySQL credentials (usually `root` with no password, or your XAMPP/MAMP password)

### Step 2: Create Database

1. Click "New" in the left sidebar
2. Database name: `finchain`
3. Collation: `utf8mb4_unicode_ci`
4. Click "Create"

### Step 3: Import Schema

**Option A: Using phpMyAdmin**
1. Select the `finchain` database
2. Click "Import" tab
3. Click "Choose File"
4. Select: `backend/sql/schema.sql`
5. Click "Go"

**Option B: Using Terminal**
```bash
cd /Users/dangreyconcepcion/finchain/backend
mysql -u root -p finchain < sql/schema.sql
```

### Step 4: Verify Tables

In phpMyAdmin, you should see:
- ✅ `users` table
- ✅ `transactions` table
- ✅ `wallet_connections` table

## Configure PHP Backend

### Step 1: Create .env File

Create `backend/.env` file:

```bash
cd backend
touch .env
```

### Step 2: Add Database Credentials

Edit `backend/.env`:

```env
DB_HOST=localhost
DB_NAME=finchain
DB_USER=root
DB_PASS=
JWT_SECRET=your-secret-key-change-this-in-production
```

**Note:** 
- If you have a MySQL password, put it in `DB_PASS=`
- If no password, leave it empty: `DB_PASS=`

### Step 3: Test Database Connection

```bash
cd backend
php test-database.php
```

This will tell you:
- ✅ If MySQL is running
- ✅ If database exists
- ✅ If tables exist
- ✅ If connection works

## Common Issues

### Issue 1: "Database connection failed"

**Solution:**
1. Check MySQL is running:
   ```bash
   # macOS (if using Homebrew)
   brew services list
   
   # Or check manually
   mysql -u root -p
   ```

2. Verify credentials in `.env` match phpMyAdmin

3. Try `127.0.0.1` instead of `localhost`:
   ```env
   DB_HOST=127.0.0.1
   ```

### Issue 2: "Table doesn't exist"

**Solution:**
```bash
cd backend
mysql -u root -p finchain < sql/schema.sql
```

### Issue 3: "Access denied"

**Solution:**
1. Check your MySQL username/password
2. Make sure user has permissions:
   ```sql
   GRANT ALL PRIVILEGES ON finchain.* TO 'root'@'localhost';
   FLUSH PRIVILEGES;
   ```

### Issue 4: "PDO MySQL extension not loaded"

**Solution (macOS):**
```bash
brew install php
```

**Solution (Linux):**
```bash
sudo apt-get install php-mysql
```

## Test Your Setup

### 1. Test Database Connection
```bash
cd backend
php test-database.php
```

### 2. Test API
```bash
cd backend
php test-api.php
```

### 3. Start Server
```bash
cd backend
php -S localhost:8000 -t api
```

### 4. Test Endpoint
```bash
curl http://localhost:8000/api
```

## Using phpMyAdmin to Check Data

1. Open phpMyAdmin
2. Select `finchain` database
3. Click on `users` table
4. You should see registered users
5. Check `transactions` table for transaction data

## Quick Checklist

- [ ] MySQL server is running
- [ ] Database `finchain` exists
- [ ] Tables are created (users, transactions, wallet_connections)
- [ ] `.env` file exists with correct credentials
- [ ] `test-database.php` shows all green checkmarks
- [ ] PHP server can start without errors

## Still Having Issues?

Run the diagnostic script:
```bash
cd backend
php test-database.php
```

This will show exactly what's wrong and how to fix it!
