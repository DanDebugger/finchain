# Fix: Can't Fetch Data from PHP

## 🔴 Problem Found

The error `No such file or directory` means:
- MySQL server is not running, OR
- PHP can't find the MySQL socket file

## ✅ Solution for XAMPP/MAMP Users

Since you have phpMyAdmin, you're probably using **XAMPP** or **MAMP**.

### Step 1: Start MySQL Server

**For XAMPP:**
1. Open XAMPP Control Panel
2. Click "Start" next to MySQL
3. Wait until it shows "Running" (green)

**For MAMP:**
1. Open MAMP
2. Click "Start Servers"
3. Wait for MySQL to start

### Step 2: Find Your MySQL Socket Path

**For XAMPP (macOS):**
```bash
# MySQL socket is usually at:
/Applications/XAMPP/xamppfiles/var/mysql/mysql.sock
```

**For MAMP:**
```bash
# MySQL socket is usually at:
/Applications/MAMP/tmp/mysql/mysql.sock
```

### Step 3: Update Database Config

Edit `backend/config/database.php` and change the connection string:

**Option A: Use 127.0.0.1 instead of localhost**
```php
$pdo = new PDO(
    "mysql:host=127.0.0.1;dbname=$dbname;charset=utf8mb4",
    $username,
    $password,
    [...]
);
```

**Option B: Specify socket path (if Option A doesn't work)**
```php
$socket = '/Applications/XAMPP/xamppfiles/var/mysql/mysql.sock'; // XAMPP
// OR
$socket = '/Applications/MAMP/tmp/mysql/mysql.sock'; // MAMP

$pdo = new PDO(
    "mysql:unix_socket=$socket;dbname=$dbname;charset=utf8mb4",
    $username,
    $password,
    [...]
);
```

### Step 4: Create Database in phpMyAdmin

1. Open phpMyAdmin: `http://localhost/phpmyadmin`
2. Click "New" → Database name: `finchain` → Create
3. Click "Import" → Choose `backend/sql/schema.sql` → Go

### Step 5: Create .env File

Create `backend/.env`:

```env
DB_HOST=127.0.0.1
DB_NAME=finchain
DB_USER=root
DB_PASS=
JWT_SECRET=your-secret-key-here
```

**For XAMPP:** Usually no password, so `DB_PASS=` is empty
**For MAMP:** Usually password is `root`, so `DB_PASS=root`

### Step 6: Test Again

```bash
cd backend
php test-database.php
```

## Quick Fix Script

I'll update the database config to try both methods automatically.

## Alternative: Use MySQL via Homebrew

If XAMPP/MAMP is causing issues:

```bash
# Install MySQL
brew install mysql

# Start MySQL
brew services start mysql

# Create database
mysql -u root -p
CREATE DATABASE finchain;
exit

# Import schema
cd backend
mysql -u root -p finchain < sql/schema.sql
```

Then use:
```env
DB_HOST=127.0.0.1
DB_NAME=finchain
DB_USER=root
DB_PASS=your_mysql_password
```

## Still Not Working?

1. Check MySQL is running:
   ```bash
   # XAMPP
   /Applications/XAMPP/xamppfiles/bin/mysql -u root
   
   # MAMP
   /Applications/MAMP/Library/bin/mysql -u root -p
   ```

2. Check which port MySQL is using (usually 3306)

3. Try connecting with full path:
   ```bash
   /Applications/XAMPP/xamppfiles/bin/mysql -u root -p finchain
   ```
