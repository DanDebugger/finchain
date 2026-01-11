<?php
/**
 * Test Send Transaction Endpoint
 * Run: php test-send-transaction.php
 */

echo "🧪 Testing Send Transaction Endpoint\n";
echo "====================================\n\n";

// Test 1: Check if endpoint exists
echo "1. Checking endpoint file: ";
if (file_exists('api/transactions/send.php')) {
    echo "✅ Found\n";
} else {
    echo "❌ NOT FOUND\n";
    exit(1);
}

// Test 2: Check database connection
echo "\n2. Testing database connection: ";
try {
    require_once 'config/database.php';
    echo "✅ Connected\n";
} catch (Exception $e) {
    echo "❌ Failed: " . $e->getMessage() . "\n";
    exit(1);
}

// Test 3: Check if tables exist
echo "\n3. Checking required tables:\n";
$tables = ['users', 'balances', 'assets', 'transactions'];
foreach ($tables as $table) {
    try {
        $stmt = $pdo->query("SHOW TABLES LIKE '$table'");
        if ($stmt->rowCount() > 0) {
            echo "   ✅ Table '$table' exists\n";
        } else {
            echo "   ❌ Table '$table' MISSING\n";
        }
    } catch (Exception $e) {
        echo "   ❌ Error checking '$table': " . $e->getMessage() . "\n";
    }
}

// Test 4: Check if we have test users
echo "\n4. Checking test users:\n";
try {
    $stmt = $pdo->query("SELECT id, email, wallet_address FROM users LIMIT 5");
    $users = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (count($users) > 0) {
        echo "   ✅ Found " . count($users) . " user(s)\n";
        foreach ($users as $user) {
            echo "      - User ID: {$user['id']}, Email: {$user['email']}\n";
            echo "        Wallet: " . ($user['wallet_address'] ?: 'Not connected') . "\n";
        }
    } else {
        echo "   ⚠️  No users found. Create users first via registration.\n";
    }
} catch (Exception $e) {
    echo "   ❌ Error: " . $e->getMessage() . "\n";
}

// Test 5: Check syntax
echo "\n5. Checking PHP syntax: ";
$output = [];
$returnVar = 0;
exec("php -l api/transactions/send.php 2>&1", $output, $returnVar);
if ($returnVar === 0) {
    echo "✅ Valid syntax\n";
} else {
    echo "❌ Syntax error:\n";
    echo implode("\n", $output) . "\n";
}

echo "\n====================================\n";
echo "✅ Test complete!\n";
echo "\nTo test the endpoint:\n";
echo "1. Make sure you have at least 2 users with connected wallets\n";
echo "2. User 1 should have balance (add funds first)\n";
echo "3. Send transaction from User 1 to User 2's wallet address\n";
echo "\n";
