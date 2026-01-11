<?php
/**
 * Test Transactions in Database
 * Run: php test-transactions.php
 */

echo "🔍 Testing Transaction History\n";
echo "=============================\n\n";

require_once __DIR__ . '/config/database.php';

// Test 1: Check if transactions table exists
echo "1. Checking transactions table: ";
try {
    $stmt = $pdo->query("SHOW TABLES LIKE 'transactions'");
    if ($stmt->rowCount() > 0) {
        echo "✅ Exists\n";
    } else {
        echo "❌ MISSING!\n";
        echo "   Run: mysql -u root -p finchain < sql/schema.sql\n";
        exit(1);
    }
} catch (Exception $e) {
    echo "❌ Error: " . $e->getMessage() . "\n";
    exit(1);
}

// Test 2: Count total transactions
echo "\n2. Total transactions in database: ";
try {
    $stmt = $pdo->query("SELECT COUNT(*) as count FROM transactions");
    $result = $stmt->fetch(PDO::FETCH_ASSOC);
    $count = $result['count'];
    echo "$count\n";
    
    if ($count === 0) {
        echo "   ⚠️  No transactions found in database\n";
        echo "   This is normal if you haven't sent any transactions yet\n";
    }
} catch (Exception $e) {
    echo "❌ Error: " . $e->getMessage() . "\n";
}

// Test 3: Show recent transactions
echo "\n3. Recent transactions (last 10):\n";
try {
    $stmt = $pdo->query("
        SELECT 
            t.id, t.user_id, u.email, t.tx_hash, t.type, 
            t.amount, t.currency, t.from_address, t.to_address, 
            t.timestamp, t.created_at
        FROM transactions t
        LEFT JOIN users u ON t.user_id = u.id
        ORDER BY t.id DESC
        LIMIT 10
    ");
    $transactions = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    if (count($transactions) > 0) {
        foreach ($transactions as $tx) {
            echo "   Transaction ID: {$tx['id']}\n";
            echo "   User: {$tx['email']} (ID: {$tx['user_id']})\n";
            echo "   Type: {$tx['type']}\n";
            echo "   Amount: {$tx['amount']} {$tx['currency']}\n";
            echo "   From: {$tx['from_address']}\n";
            echo "   To: {$tx['to_address']}\n";
            echo "   Hash: {$tx['tx_hash']}\n";
            echo "   Created: {$tx['created_at']}\n";
            echo "   ---\n";
        }
    } else {
        echo "   No transactions found\n";
    }
} catch (Exception $e) {
    echo "   ❌ Error: " . $e->getMessage() . "\n";
}

// Test 4: Check users with transactions
echo "\n4. Users with transactions:\n";
try {
    $stmt = $pdo->query("
        SELECT 
            u.id, u.email, u.wallet_address,
            COUNT(t.id) as tx_count
        FROM users u
        LEFT JOIN transactions t ON u.id = t.user_id
        GROUP BY u.id, u.email, u.wallet_address
        ORDER BY tx_count DESC
    ");
    $users = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    foreach ($users as $user) {
        echo "   User: {$user['email']} (ID: {$user['id']})\n";
        echo "   Wallet: " . ($user['wallet_address'] ?: 'Not connected') . "\n";
        echo "   Transactions: {$user['tx_count']}\n";
        echo "   ---\n";
    }
} catch (Exception $e) {
    echo "   ❌ Error: " . $e->getMessage() . "\n";
}

// Test 5: Test query that API uses
echo "\n5. Testing API query format:\n";
try {
    // Get first user ID
    $stmt = $pdo->query("SELECT id FROM users LIMIT 1");
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($user) {
        $userId = $user['id'];
        echo "   Testing for User ID: $userId\n";
        
        $stmt = $pdo->prepare("
            SELECT 
                id, tx_hash as hash, from_address as from, to_address as to, 
                amount, currency, type, status, timestamp, fee, block_number as blockNumber
            FROM transactions 
            WHERE user_id = ? 
            ORDER BY timestamp DESC 
            LIMIT 20 OFFSET 0
        ");
        $stmt->execute([$userId]);
        $transactions = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        echo "   Found " . count($transactions) . " transaction(s)\n";
        
        if (count($transactions) > 0) {
            echo "   Sample transaction:\n";
            $tx = $transactions[0];
            echo "      ID: {$tx['id']}\n";
            echo "      Hash: {$tx['hash']}\n";
            echo "      Type: {$tx['type']}\n";
            echo "      Amount: {$tx['amount']} {$tx['currency']}\n";
        }
    } else {
        echo "   ⚠️  No users found in database\n";
    }
} catch (Exception $e) {
    echo "   ❌ Error: " . $e->getMessage() . "\n";
}

echo "\n============================\n";
echo "✅ Test complete!\n";
echo "\nIf you see 0 transactions:\n";
echo "1. Make sure you've sent at least one transaction\n";
echo "2. Check that the transaction was saved (see Test 3)\n";
echo "3. Verify the user_id matches when fetching\n";
echo "\n";
