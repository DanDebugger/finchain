<?php
/**
 * Database Connection Test
 * Run: php test-database.php
 */

echo "🔍 Testing Database Connection\n";
echo "==============================\n\n";

// Test 1: Check PHP PDO MySQL extension
echo "1. PHP PDO MySQL Extension: ";
if (extension_loaded('pdo_mysql')) {
    echo "✅ Installed\n";
} else {
    echo "❌ NOT INSTALLED\n";
    echo "   Install with: brew install php (macOS)\n";
    exit(1);
}

// Test 2: Try to connect with default settings
echo "\n2. Testing Connection with Default Settings:\n";
echo "   Host: localhost\n";
echo "   Database: finchain\n";
echo "   User: root\n";
echo "   Password: (empty)\n\n";

$host = 'localhost';
$dbname = 'finchain';
$username = 'root';
$password = '';

try {
    $pdo = new PDO(
        "mysql:host=$host;charset=utf8mb4",
        $username,
        $password,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );
    echo "   ✅ Connected to MySQL server\n";
    
    // Test 3: Check if database exists
    echo "\n3. Checking if database 'finchain' exists: ";
    $stmt = $pdo->query("SHOW DATABASES LIKE 'finchain'");
    $dbExists = $stmt->rowCount() > 0;
    
    if ($dbExists) {
        echo "✅ Database exists\n";
        
        // Test 4: Try to use the database
        echo "\n4. Connecting to 'finchain' database: ";
        $pdo->exec("USE finchain");
        echo "✅ Connected\n";
        
        // Test 5: Check if tables exist
        echo "\n5. Checking tables:\n";
        $tables = ['users', 'transactions', 'wallet_connections'];
        foreach ($tables as $table) {
            $stmt = $pdo->query("SHOW TABLES LIKE '$table'");
            if ($stmt->rowCount() > 0) {
                echo "   ✅ Table '$table' exists\n";
            } else {
                echo "   ❌ Table '$table' MISSING\n";
                echo "      Run: mysql -u root -p < sql/schema.sql\n";
            }
        }
        
    } else {
        echo "❌ Database does NOT exist\n";
        echo "\n   To create the database, run:\n";
        echo "   mysql -u root -p < sql/schema.sql\n";
        echo "\n   Or manually:\n";
        echo "   mysql -u root -p\n";
        echo "   CREATE DATABASE finchain;\n";
        echo "   USE finchain;\n";
        echo "   SOURCE sql/schema.sql;\n";
    }
    
} catch (PDOException $e) {
    echo "   ❌ Connection failed: " . $e->getMessage() . "\n";
    echo "\n   Common issues:\n";
    echo "   - MySQL server not running\n";
    echo "   - Wrong username/password\n";
    echo "   - Wrong host (try '127.0.0.1' instead of 'localhost')\n";
    echo "\n   To check MySQL:\n";
    echo "   mysql -u root -p\n";
    echo "\n   If that doesn't work, check if MySQL is running:\n";
    echo "   brew services list (macOS)\n";
    echo "   sudo systemctl status mysql (Linux)\n";
    exit(1);
}

// Test 6: Test with .env file if it exists
echo "\n6. Checking .env file: ";
if (file_exists('.env')) {
    echo "✅ Found\n";
    echo "   Reading configuration...\n";
    
    $envVars = [];
    $lines = file('.env', FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        if (strpos(trim($line), '#') === 0) continue;
        if (strpos($line, '=') !== false) {
            list($key, $value) = explode('=', $line, 2);
            $envVars[trim($key)] = trim($value);
        }
    }
    
    if (isset($envVars['DB_HOST'])) {
        echo "   DB_HOST: " . $envVars['DB_HOST'] . "\n";
    }
    if (isset($envVars['DB_NAME'])) {
        echo "   DB_NAME: " . $envVars['DB_NAME'] . "\n";
    }
    if (isset($envVars['DB_USER'])) {
        echo "   DB_USER: " . $envVars['DB_USER'] . "\n";
    }
    if (isset($envVars['DB_PASS'])) {
        echo "   DB_PASS: " . (empty($envVars['DB_PASS']) ? '(empty)' : '***') . "\n";
    }
} else {
    echo "⚠️  Not found\n";
    echo "   Create .env file with:\n";
    echo "   DB_HOST=localhost\n";
    echo "   DB_NAME=finchain\n";
    echo "   DB_USER=root\n";
    echo "   DB_PASS=your_password\n";
    echo "   JWT_SECRET=your-secret-key\n";
}

echo "\n==============================\n";
echo "✅ Database test complete!\n";
echo "\nNext steps:\n";
echo "1. Make sure database exists and tables are created\n";
echo "2. Create/update .env file with correct credentials\n";
echo "3. Start PHP server: php -S localhost:8000 -t api\n";
?>
