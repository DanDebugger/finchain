<?php
/**
 * Debug Script - Why Data Isn't Being Stored
 * Run: php debug-storage.php
 */

echo "🔍 Debugging: Why Data Isn't Being Stored\n";
echo "==========================================\n\n";

// Step 1: Check database connection
echo "1. Testing Database Connection...\n";
try {
    require_once __DIR__ . '/config/database.php';
    echo "   ✅ Database connection successful!\n";
    echo "   Connected to database: $dbname\n\n";
} catch (Exception $e) {
    echo "   ❌ Database connection FAILED!\n";
    echo "   Error: " . $e->getMessage() . "\n\n";
    echo "   🔧 FIX THIS FIRST:\n";
    echo "   1. Make sure MySQL is running (XAMPP Control Panel → Start MySQL)\n";
    echo "   2. Create database: mysql -u root -p -e 'CREATE DATABASE finchain;'\n";
    echo "   3. Import schema: mysql -u root -p finchain < sql/schema.sql\n";
    echo "   4. Check .env file exists with correct credentials\n\n";
    exit(1);
}

// Step 2: Check if tables exist
echo "2. Checking Tables...\n";
$tables = ['users', 'transactions', 'wallet_connections'];
foreach ($tables as $table) {
    try {
        $stmt = $pdo->query("SHOW TABLES LIKE '$table'");
        if ($stmt->rowCount() > 0) {
            echo "   ✅ Table '$table' exists\n";
            
            // Count rows
            $countStmt = $pdo->query("SELECT COUNT(*) as count FROM $table");
            $count = $countStmt->fetch()['count'];
            echo "      Rows: $count\n";
        } else {
            echo "   ❌ Table '$table' MISSING!\n";
            echo "      Run: mysql -u root -p finchain < sql/schema.sql\n";
        }
    } catch (Exception $e) {
        echo "   ❌ Error checking table '$table': " . $e->getMessage() . "\n";
    }
}
echo "\n";

// Step 3: Test INSERT operation
echo "3. Testing INSERT Operation...\n";
try {
    // Test insert
    $testEmail = 'test_' . time() . '@example.com';
    $testName = 'Test User';
    $testPassword = password_hash('test123', PASSWORD_DEFAULT);
    
    $stmt = $pdo->prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)");
    $stmt->execute([$testName, $testEmail, $testPassword]);
    $insertedId = $pdo->lastInsertId();
    
    echo "   ✅ INSERT successful!\n";
    echo "      Inserted ID: $insertedId\n";
    echo "      Email: $testEmail\n";
    
    // Verify it was stored
    $verifyStmt = $pdo->prepare("SELECT * FROM users WHERE id = ?");
    $verifyStmt->execute([$insertedId]);
    $user = $verifyStmt->fetch();
    
    if ($user) {
        echo "   ✅ Data verified in database!\n";
        echo "      Name: " . $user['name'] . "\n";
        echo "      Email: " . $user['email'] . "\n";
        
        // Clean up test data
        $deleteStmt = $pdo->prepare("DELETE FROM users WHERE id = ?");
        $deleteStmt->execute([$insertedId]);
        echo "   ✅ Test data cleaned up\n";
    } else {
        echo "   ❌ Data was NOT stored!\n";
    }
    
} catch (Exception $e) {
    echo "   ❌ INSERT FAILED!\n";
    echo "   Error: " . $e->getMessage() . "\n";
    echo "\n   Common causes:\n";
    echo "   - Table doesn't exist (run schema.sql)\n";
    echo "   - Wrong column names\n";
    echo "   - Database permissions issue\n";
}
echo "\n";

// Step 4: Check API endpoint
echo "4. Testing API Endpoint...\n";
$apiUrl = 'http://localhost:8000/api/auth/register';
echo "   Testing: $apiUrl\n";

// Check if server is running
$ch = curl_init($apiUrl);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_TIMEOUT, 2);
curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode([
    'name' => 'Test User',
    'email' => 'test@example.com',
    'password' => 'Test123!',
    'confirmPassword' => 'Test123!'
]));
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);

$response = @curl_exec($ch);
$httpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

if ($httpCode > 0) {
    echo "   ✅ API server is running (HTTP $httpCode)\n";
    if ($httpCode === 201 || $httpCode === 200) {
        echo "   ✅ Registration endpoint works!\n";
    } else {
        echo "   ⚠️  API returned error code: $httpCode\n";
        echo "   Response: " . substr($response, 0, 200) . "\n";
    }
} else {
    echo "   ❌ API server is NOT running!\n";
    echo "   Start it with: php -S localhost:8000 -t api\n";
}
echo "\n";

// Step 5: Check .env file
echo "5. Checking Configuration...\n";
if (file_exists('.env')) {
    echo "   ✅ .env file exists\n";
    $envContent = file_get_contents('.env');
    if (strpos($envContent, 'DB_HOST') !== false) {
        echo "   ✅ DB_HOST configured\n";
    }
    if (strpos($envContent, 'DB_NAME') !== false) {
        echo "   ✅ DB_NAME configured\n";
    }
    if (strpos($envContent, 'JWT_SECRET') !== false) {
        echo "   ✅ JWT_SECRET configured\n";
    }
} else {
    echo "   ⚠️  .env file NOT found\n";
    echo "   Create it with:\n";
    echo "   DB_HOST=127.0.0.1\n";
    echo "   DB_NAME=finchain\n";
    echo "   DB_USER=root\n";
    echo "   DB_PASS=\n";
    echo "   JWT_SECRET=your-secret-key\n";
}
echo "\n";

echo "==========================================\n";
echo "📋 Summary:\n";
echo "If INSERT test passed, your database is working!\n";
echo "If API test failed, start the server: php -S localhost:8000 -t api\n";
echo "\n";
