# ✅ Data Storage Checklist

## Why Data Isn't Being Stored

**Main Issue:** Database connection is failing, so PHP can't save data.

## Quick Fix Checklist

### 1. ✅ Create .env File (DONE)
The `.env` file has been created. If you need to edit it:
```bash
cd backend
nano .env  # or use any text editor
```

### 2. ⏳ Start MySQL Server
**XAMPP:**
- Open XAMPP Control Panel
- Click "Start" next to MySQL
- Wait for green "Running" status

**MAMP:**
- Open MAMP
- Click "Start Servers"

### 3. ⏳ Create Database
**Using phpMyAdmin:**
1. Go to: `http://localhost/phpmyadmin`
2. Click "New" → Database: `finchain` → Create
3. Click "Import" → Choose `backend/sql/schema.sql` → Go

**Using Terminal:**
```bash
cd backend
mysql -u root -p < sql/schema.sql
```

### 4. ⏳ Test Database Connection
```bash
cd backend
php debug-storage.php
```

**Expected output:**
- ✅ Database connection successful
- ✅ All tables exist
- ✅ INSERT test passes

### 5. ⏳ Start PHP Server
```bash
cd backend
php -S localhost:8000 -t api
```

**Keep this terminal open!**

### 6. ⏳ Test Registration
Open another terminal:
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

### 7. ⏳ Verify in phpMyAdmin
1. Go to: `http://localhost/phpmyadmin`
2. Select `finchain` database
3. Click `users` table
4. You should see the registered user!

## Current Status

- ✅ `.env` file created
- ⏳ MySQL needs to be started
- ⏳ Database needs to be created
- ⏳ Tables need to be imported
- ⏳ PHP server needs to be running

## Next Steps

1. **Start MySQL** (XAMPP/MAMP)
2. **Create database** (via phpMyAdmin or terminal)
3. **Run debug script:** `php debug-storage.php`
4. **Start PHP server:** `php -S localhost:8000 -t api`
5. **Test registration** via curl or frontend

Once all steps are complete, data will be stored! 🎉
