# Quick Fix: Data Not Being Stored

## 🔴 Problem
Data is not being saved to the database when you register/login.

## ✅ Step-by-Step Fix

### Step 1: Check MySQL is Running

**XAMPP:**
1. Open XAMPP Control Panel
2. Click "Start" next to MySQL
3. Wait until it shows "Running" (green)

**MAMP:**
1. Open MAMP
2. Click "Start Servers"

### Step 2: Create Database

**Option A: Using phpMyAdmin (Easiest)**
1. Go to: `http://localhost/phpmyadmin`
2. Click "New" → Database name: `finchain` → Create
3. Click "Import" tab
4. Choose file: `backend/sql/schema.sql`
5. Click "Go"

**Option B: Using Terminal**
```bash
cd /Users/dangreyconcepcion/finchain/backend
mysql -u root -p < sql/schema.sql
```

### Step 3: Create .env File

Create `backend/.env`:

```bash
cd backend
touch .env
```

Edit `.env` and add:
```env
DB_HOST=127.0.0.1
DB_NAME=finchain
DB_USER=root
DB_PASS=
JWT_SECRET=your-secret-key-change-this-in-production
```

**Note:** 
- If MySQL has no password, leave `DB_PASS=` empty
- If MySQL password is `root`, use `DB_PASS=root`

### Step 4: Test Database Connection

```bash
cd backend
php debug-storage.php
```

This will tell you:
- ✅ If database connects
- ✅ If tables exist
- ✅ If INSERT works
- ✅ If API is running

### Step 5: Start PHP Server

```bash
cd backend
php -S localhost:8000 -t api
```

Keep this terminal open!

### Step 6: Test Registration

Open another terminal and test:

```bash
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "Test123!",
    "confirmPassword": "Test123!"
  }'
```

**Expected response:**
```json
{
  "success": true,
  "data": {
    "token": "...",
    "user": {
      "id": 1,
      "name": "Test User",
      "email": "test@example.com"
    }
  }
}
```

### Step 7: Verify in phpMyAdmin

1. Go to: `http://localhost/phpmyadmin`
2. Select `finchain` database
3. Click `users` table
4. You should see your registered user!

## 🔍 Debugging

### Run Debug Script

```bash
cd backend
php debug-storage.php
```

This will show you exactly what's wrong.

### Common Errors

**Error: "Database connection failed"**
- MySQL is not running → Start MySQL in XAMPP/MAMP
- Wrong credentials → Check `.env` file
- Database doesn't exist → Create database (Step 2)

**Error: "Table doesn't exist"**
- Run: `mysql -u root -p finchain < sql/schema.sql`

**Error: "API server not running"**
- Start: `php -S localhost:8000 -t api`

**Error: "No such file or directory"**
- Use `127.0.0.1` instead of `localhost` in `.env`
- Check MySQL socket path

## ✅ Checklist

- [ ] MySQL is running (XAMPP/MAMP)
- [ ] Database `finchain` exists
- [ ] Tables exist (users, transactions, wallet_connections)
- [ ] `.env` file exists with correct credentials
- [ ] PHP server is running: `php -S localhost:8000 -t api`
- [ ] `debug-storage.php` shows all green checkmarks

## 🚀 Quick Test

Run this to test everything:

```bash
cd backend

# 1. Test database
php debug-storage.php

# 2. Start server (in another terminal)
php -S localhost:8000 -t api

# 3. Test registration
curl -X POST http://localhost:8000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@test.com","password":"Test123!","confirmPassword":"Test123!"}'
```

If all steps pass, data should be stored! 🎉
