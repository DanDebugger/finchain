<?php
/**
 * Test Transactions Endpoint
 * Run: php test-transactions-endpoint.php
 */

echo "🔍 Testing Transactions Endpoint\n";
echo "==============================\n\n";

require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/utils/jwt.php';

// Test 1: Check database connection
echo "1. Database connection: ";
try {
    $pdo->query("SELECT 1");
    echo "✅ Connected\n";
} catch (Exception $e) {
    echo "❌ Failed: " . $e->getMessage() . "\n";
    exit(1);
}

// Test 2: Check if transactions table exists
echo "\n2. Transactions table exists: ";
try {
    $stmt = $pdo->query("SHOW TABLES LIKE 'transactions'");
    if ($stmt->rowCount() > 0) {
        echo "✅ Yes\n";
    } else {
        echo "❌ NO - Table doesn't exist!\n";
        echo "   Run: mysql -u root -p finchain < sql/schema.sql\n";
        exit(1);
    }
} catch (Exception $e) {
    echo "❌ Error: " . $e->getMessage() . "\n";
    exit(1);
}

// Test 3: Check table structure
echo "\n3. Table structure:\n";
try {
    $stmt = $pdo->query("DESCRIBE transactions");
    $columns = $stmt->fetchAll(PDO::FETCH_ASSOC);
    foreach ($columns as $col) {
        echo "   - {$col['Field']} ({$col['Type']})\n";
    }
} catch (Exception $e) {
    echo "   ❌ Error: " . $e->getMessage() . "\n";
}

// Test 4: Test query with a sample user_id
echo "\n4. Testing query with user_id = 1:\n";
try {
    $stmt = $pdo->prepare("
        SELECT 
            id, tx_hash as hash, from_address as `from`, to_address as `to`, 
            amount, currency, type, status, timestamp, fee, block_number as blockNumber
        FROM transactions 
        WHERE user_id = ? 
        ORDER BY timestamp DESC 
        LIMIT ? OFFSET ?
    ");
    
    $stmt->bindValue(1, 1, PDO::PARAM_INT);
    $stmt->bindValue(2, 20, PDO::PARAM_INT);
    $stmt->bindValue(3, 0, PDO::PARAM_INT);
    
    $stmt->execute();
    $transactions = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo "   Found " . count($transactions) . " transaction(s)\n";
    
    if (count($transactions) > 0) {
        echo "   Sample transaction:\n";
        $tx = $transactions[0];
        foreach ($tx as $key => $value) {
            echo "      $key: " . (is_null($value) ? 'NULL' : $value) . "\n";
        }
    }
} catch (PDOException $e) {
    echo "   ❌ PDO Error: " . $e->getMessage() . "\n";
    echo "   SQL State: " . $e->getCode() . "\n";
} catch (Exception $e) {
    echo "   ❌ Error: " . $e->getMessage() . "\n";
}

// Test 5: Check if there are any users
echo "\n5. Users in database:\n";
try {
    $stmt = $pdo->query("SELECT id, email FROM users LIMIT 5");
    $users = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (count($users) > 0) {
        foreach ($users as $user) {
            echo "   User ID: {$user['id']}, Email: {$user['email']}\n";
        }
    } else {
        echo "   ⚠️  No users found\n";
    }
} catch (Exception $e) {
    echo "   ❌ Error: " . $e->getMessage() . "\n";
}

// Test 6: Test JWT token generation
echo "\n6. JWT token test:\n";
try {
    $testPayload = ['user_id' => 1, 'email' => 'test@example.com'];
    $token = generateJWT($testPayload);
    echo "   ✅ Token generated: " . substr($token, 0, 50) . "...\n";
    
    $decoded = verifyJWT($token);
    if ($decoded) {
        echo "   ✅ Token verified: user_id = {$decoded['user_id']}\n";
    } else {
        echo "   ❌ Token verification failed\n";
    }
} catch (Exception $e) {
    echo "   ❌ Error: " . $e->getMessage() . "\n";
}

echo "\n==============================\n";
echo "✅ Test complete!\n";
echo "\nIf you see errors above, fix them before testing the API endpoint.\n";
echo "Common fixes:\n";
echo "1. Create transactions table: mysql -u root -p finchain < sql/schema.sql\n";
echo "2. Make sure MySQL is running\n";
echo "3. Check database credentials in backend/.env\n";
echo "\n";
