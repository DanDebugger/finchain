<?php
/**
 * Send Transaction Endpoint
 * POST /api/transactions/send
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../utils/jwt.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
    exit();
}

try {
    // Verify JWT token
    $token = getBearerToken();
    if (!$token) {
        http_response_code(401);
        echo json_encode(['success' => false, 'error' => 'Unauthorized']);
        exit();
    }
    
    $payload = verifyJWT($token);
    if (!$payload) {
        http_response_code(401);
        echo json_encode(['success' => false, 'error' => 'Invalid token']);
        exit();
    }
    
    $userId = $payload['user_id'];
    $data = json_decode(file_get_contents('php://input'), true);
    
    $toAddress = $data['to'] ?? '';
    $amount = floatval($data['amount'] ?? 0);
    $currency = strtoupper($data['currency'] ?? 'USDT');
    
    // Validate input
    if (empty($toAddress) || !preg_match('/^0x[a-fA-F0-9]{40}$/', $toAddress)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Invalid recipient address']);
        exit();
    }
    
    if ($amount <= 0) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Invalid amount']);
        exit();
    }
    
    // Get user's wallet address
    $stmt = $pdo->prepare("SELECT wallet_address FROM users WHERE id = ?");
    $stmt->execute([$userId]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if (!$user || !$user['wallet_address']) {
        http_response_code(404);
        echo json_encode(['success' => false, 'error' => 'Wallet not connected']);
        exit();
    }
    
    $fromAddress = $user['wallet_address'];
    
    // Check balance
    $stmt = $pdo->prepare("SELECT available, total FROM balances WHERE user_id = ? AND currency = ?");
    $stmt->execute([$userId, $currency]);
    $balance = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if (!$balance || floatval($balance['available']) < $amount) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Insufficient balance']);
        exit();
    }
    
    // Start database transaction
    $pdo->beginTransaction();
    
    try {
        // Prevent sending to yourself
        if ($fromAddress === $toAddress) {
            throw new Exception('Cannot send to your own wallet address');
        }
        // Update balance
        $newAvailable = floatval($balance['available']) - $amount;
        $newTotal = floatval($balance['total']) - $amount;
        
        $stmt = $pdo->prepare("
            UPDATE balances 
            SET available = ?, total = ?, updated_at = CURRENT_TIMESTAMP 
            WHERE user_id = ? AND currency = ?
        ");
        $stmt->execute([$newAvailable, $newTotal, $userId, $currency]);
        
        // Update asset balance
        $stmt = $pdo->prepare("SELECT balance, value, price FROM assets WHERE user_id = ? AND symbol = ?");
        $stmt->execute([$userId, $currency]);
        $asset = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if ($asset) {
            $newAssetBalance = floatval($asset['balance']) - $amount;
            $newAssetValue = $newAssetBalance * floatval($asset['price']);
            
            $stmt = $pdo->prepare("
                UPDATE assets 
                SET balance = ?, value = ?, updated_at = CURRENT_TIMESTAMP 
                WHERE user_id = ? AND symbol = ?
            ");
            $stmt->execute([$newAssetBalance, $newAssetValue, $userId, $currency]);
        }
        
        // Create transaction record for sender
        $txHash = '0x' . bin2hex(random_bytes(32));
        $timestamp = time() * 1000; // milliseconds
        
        $stmt = $pdo->prepare("
            INSERT INTO transactions (
                user_id, tx_hash, from_address, to_address, amount, currency, 
                type, status, timestamp
            ) VALUES (?, ?, ?, ?, ?, ?, 'send', 'confirmed', ?)
        ");
        $stmt->execute([
            $userId,
            $txHash,
            $fromAddress,
            $toAddress,
            $amount,
            $currency,
            $timestamp
        ]);
        
        // Get sender transaction ID before recipient operations
        $senderTransactionId = $pdo->lastInsertId();
        
        // Check if recipient exists in the system
        $stmt = $pdo->prepare("SELECT id FROM users WHERE wallet_address = ?");
        $stmt->execute([$toAddress]);
        $recipient = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if ($recipient) {
            $recipientId = $recipient['id'];
            
            // Update recipient's balance
            $stmt = $pdo->prepare("SELECT available, total FROM balances WHERE user_id = ? AND currency = ?");
            $stmt->execute([$recipientId, $currency]);
            $recipientBalance = $stmt->fetch(PDO::FETCH_ASSOC);
            
            if ($recipientBalance) {
                // Update existing balance
                $newRecipientAvailable = floatval($recipientBalance['available']) + $amount;
                $newRecipientTotal = floatval($recipientBalance['total']) + $amount;
                
                $stmt = $pdo->prepare("
                    UPDATE balances 
                    SET available = ?, total = ?, updated_at = CURRENT_TIMESTAMP 
                    WHERE user_id = ? AND currency = ?
                ");
                $stmt->execute([$newRecipientAvailable, $newRecipientTotal, $recipientId, $currency]);
            } else {
                // Create new balance for recipient
                $stmt = $pdo->prepare("
                    INSERT INTO balances (user_id, currency, available, locked, total) 
                    VALUES (?, ?, ?, 0, ?)
                ");
                $stmt->execute([$recipientId, $currency, $amount, $amount]);
            }
            
            // Update recipient's asset balance
            $stmt = $pdo->prepare("SELECT balance, value, price FROM assets WHERE user_id = ? AND symbol = ?");
            $stmt->execute([$recipientId, $currency]);
            $recipientAsset = $stmt->fetch(PDO::FETCH_ASSOC);
            
            $assetName = [
                'USDT' => 'Tether',
                'ETH' => 'Ethereum',
                'BTC' => 'Bitcoin'
            ][$currency] ?? $currency;
            
            $price = [
                'USDT' => 1.00,
                'ETH' => 3000.00,
                'BTC' => 45000.00
            ][$currency] ?? 1.00;
            
            if ($recipientAsset) {
                $newRecipientAssetBalance = floatval($recipientAsset['balance']) + $amount;
                $newRecipientAssetValue = $newRecipientAssetBalance * floatval($recipientAsset['price']);
                
                $stmt = $pdo->prepare("
                    UPDATE assets 
                    SET balance = ?, value = ?, updated_at = CURRENT_TIMESTAMP 
                    WHERE user_id = ? AND symbol = ?
                ");
                $stmt->execute([$newRecipientAssetBalance, $newRecipientAssetValue, $recipientId, $currency]);
            } else {
                // Create new asset for recipient
                $stmt = $pdo->prepare("
                    INSERT INTO assets (user_id, symbol, name, balance, value, price, change24h) 
                    VALUES (?, ?, ?, ?, ?, ?, 0)
                ");
                $stmt->execute([$recipientId, $currency, $assetName, $amount, $amount * $price, $price]);
            }
            
            // Create receive transaction for recipient
            // Generate unique hash for recipient (same transaction, different record)
            $recipientTxHash = '0x' . bin2hex(random_bytes(32));
            $stmt = $pdo->prepare("
                INSERT INTO transactions (
                    user_id, tx_hash, from_address, to_address, amount, currency, 
                    type, status, timestamp
                ) VALUES (?, ?, ?, ?, ?, ?, 'receive', 'confirmed', ?)
            ");
            $stmt->execute([
                $recipientId,
                $recipientTxHash, // Unique hash for recipient transaction
                $fromAddress,
                $toAddress,
                $amount,
                $currency,
                $timestamp
            ]);
        }
        
        // Commit transaction
        $pdo->commit();
        
        http_response_code(200);
        echo json_encode([
            'success' => true,
            'data' => [
                'id' => (string)$senderTransactionId,
                'hash' => $txHash,
                'from' => $fromAddress,
                'to' => $toAddress,
                'amount' => $amount,
                'currency' => $currency,
                'type' => 'send',
                'status' => 'confirmed',
                'timestamp' => $timestamp
            ],
            'message' => 'Transaction sent successfully'
        ]);
        
    } catch (Exception $e) {
        $pdo->rollBack();
        throw $e;
    }
    
} catch (Exception $e) {
    // Log error for debugging
    error_log("Send transaction error: " . $e->getMessage());
    error_log("Stack trace: " . $e->getTraceAsString());
    
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Internal server error',
        'message' => $e->getMessage(),
        'file' => $e->getFile(),
        'line' => $e->getLine()
    ]);
}
?>
