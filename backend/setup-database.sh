#!/bin/bash

echo "🚀 FinChain Database Setup"
echo "=========================="
echo ""

# Check if MySQL is accessible
echo "1. Checking MySQL connection..."
if mysql -u root -e "SELECT 1" 2>/dev/null; then
    echo "   ✅ MySQL is accessible"
    MYSQL_CMD="mysql -u root"
elif mysql -u root -proot -e "SELECT 1" 2>/dev/null; then
    echo "   ✅ MySQL is accessible (with password 'root')"
    MYSQL_CMD="mysql -u root -proot"
else
    echo "   ❌ Cannot connect to MySQL"
    echo ""
    echo "   Please make sure:"
    echo "   - MySQL server is running (XAMPP/MAMP)"
    echo "   - MySQL is in your PATH"
    echo ""
    echo "   Try manually:"
    echo "   mysql -u root -p"
    exit 1
fi

# Create database
echo ""
echo "2. Creating database 'finchain'..."
$MYSQL_CMD -e "CREATE DATABASE IF NOT EXISTS finchain CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;" 2>/dev/null

if [ $? -eq 0 ]; then
    echo "   ✅ Database created"
else
    echo "   ⚠️  Database might already exist (that's OK)"
fi

# Import schema
echo ""
echo "3. Importing schema..."
if [ -f "sql/schema.sql" ]; then
    $MYSQL_CMD finchain < sql/schema.sql 2>/dev/null
    if [ $? -eq 0 ]; then
        echo "   ✅ Schema imported"
    else
        echo "   ⚠️  Some tables might already exist (that's OK)"
    fi
else
    echo "   ❌ sql/schema.sql not found"
    exit 1
fi

# Create .env file if it doesn't exist
echo ""
echo "4. Checking .env file..."
if [ ! -f ".env" ]; then
    echo "   Creating .env file..."
    cat > .env << EOF
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=finchain
DB_USER=root
DB_PASS=
JWT_SECRET=$(openssl rand -hex 32)
EOF
    echo "   ✅ .env file created"
else
    echo "   ✅ .env file already exists"
fi

# Test connection
echo ""
echo "5. Testing PHP database connection..."
php test-database.php

echo ""
echo "=========================="
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Start PHP server: php -S localhost:8000 -t api"
echo "2. Test API: curl http://localhost:8000/api"
echo ""
