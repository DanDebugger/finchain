# XAMPP Setup Guide

## Do You Need to Move Files to htdocs?

**Short answer: NO!** You have two options:

## Option 1: Use PHP Built-in Server (Recommended) ✅

**No need to move files to htdocs!**

### How it works:
- PHP's built-in server runs from your current project folder
- Works perfectly with XAMPP's MySQL
- No file copying needed

### Setup:

1. **Start MySQL in XAMPP:**
   - Open XAMPP Control Panel
   - Click "Start" next to MySQL

2. **Start PHP server from your project:**
   ```bash
   cd /Users/dangreyconcepcion/finchain/backend
   php -S localhost:8000 -t api
   ```

3. **Access API:**
   - Frontend: `http://localhost:5173` (Vite dev server)
   - Backend API: `http://localhost:8000/api`

### Advantages:
- ✅ No file copying needed
- ✅ Works with your Git repository
- ✅ Easy to update code
- ✅ Works with XAMPP MySQL

---

## Option 2: Use XAMPP Apache (If you prefer)

**Only if you want to use XAMPP's Apache instead of PHP built-in server**

### Setup:

1. **Copy backend folder to htdocs:**
   ```bash
   # Create folder in htdocs
   mkdir -p /Applications/XAMPP/htdocs/finchain-backend
   
   # Copy backend files
   cp -r /Users/dangreyconcepcion/finchain/backend/* /Applications/XAMPP/htdocs/finchain-backend/
   ```

2. **Update paths in config files** (if needed)

3. **Start Apache in XAMPP:**
   - Open XAMPP Control Panel
   - Click "Start" next to Apache

4. **Access API:**
   - `http://localhost/finchain-backend/api`

### Disadvantages:
- ❌ Need to copy files every time you make changes
- ❌ Files are outside your Git repository
- ❌ More complex setup

---

## Recommended: Option 1 (PHP Built-in Server)

**Why?**
- Your files stay in your project folder
- Works with Git
- Easier to develop
- Still uses XAMPP's MySQL (which you need for phpMyAdmin)

### Quick Start:

```bash
# Terminal 1: Start MySQL in XAMPP (via Control Panel)
# Then start PHP server:
cd /Users/dangreyconcepcion/finchain/backend
php -S localhost:8000 -t api

# Terminal 2: Start frontend (if not already running)
cd /Users/dangreyconcepcion/finchain
npm run dev
```

### Access:
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:8000/api
- **phpMyAdmin:** http://localhost/phpmyadmin

---

## Using XAMPP MySQL with PHP Built-in Server

This is the best setup:

1. **XAMPP Control Panel:**
   - ✅ Start MySQL (for database)
   - ❌ Don't need to start Apache (using PHP built-in server)

2. **Your Terminal:**
   - Run `php -S localhost:8000 -t api` (PHP built-in server)

3. **Benefits:**
   - Use phpMyAdmin (via XAMPP)
   - Use PHP built-in server (simpler)
   - Keep files in your project folder

---

## Update Frontend API URL

Make sure your frontend `.env` points to the correct backend:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

---

## Summary

**You DON'T need htdocs!**

✅ **Best setup:**
- XAMPP MySQL running (for database)
- PHP built-in server: `php -S localhost:8000 -t api`
- Files stay in your project folder

❌ **Don't do this:**
- Copy files to htdocs (unnecessary)
- Use XAMPP Apache (unless you really want to)

Your current setup is perfect! Just make sure:
1. XAMPP MySQL is running
2. PHP server is running: `php -S localhost:8000 -t api`
3. Database is created (via phpMyAdmin or setup script)
