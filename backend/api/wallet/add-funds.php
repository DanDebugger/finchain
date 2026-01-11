<?php
/**
 * Add Funds Endpoint
 * POST /api/wallet/add-funds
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
    
    $amount = floatval($data['amount'] ?? 0);
    $currency = strtoupper($data['currency'] ?? 'USDT');
    
    if ($amount <= 0) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Invalid amount']);
        exit();
    }
    
    // Check if balance exists for this currency
    $stmt = $pdo->prepare("SELECT id, available, total FROM balances WHERE user_id = ? AND currency = ?");
    $stmt->execute([$userId, $currency]);
    $balance = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($balance) {
        // Update existing balance
        $newAvailable = floatval($balance['available']) + $amount;
        $newTotal = floatval($balance['total']) + $amount;
        
        $stmt = $pdo->prepare("
            UPDATE balances 
            SET available = ?, total = ?, updated_at = CURRENT_TIMESTAMP 
            WHERE user_id = ? AND currency = ?
        ");
        $stmt->execute([$newAvailable, $newTotal, $userId, $currency]);
    } else {
        // Create new balance
        $stmt = $pdo->prepare("
            INSERT INTO balances (user_id, currency, available, locked, total) 
            VALUES (?, ?, ?, 0, ?)
        ");
        $stmt->execute([$userId, $currency, $amount, $amount]);
    }
    
    // Update or create asset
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
    
    $stmt = $pdo->prepare("SELECT id, balance, value FROM assets WHERE user_id = ? AND symbol = ?");
    $stmt->execute([$userId, $currency]);
    $asset = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($asset) {
        $newBalance = floatval($asset['balance']) + $amount;
        $newValue = $newBalance * $price;
        
        $stmt = $pdo->prepare("
            UPDATE assets 
            SET balance = ?, value = ?, price = ?, updated_at = CURRENT_TIMESTAMP 
            WHERE user_id = ? AND symbol = ?
        ");
        $stmt->execute([$newBalance, $newValue, $price, $userId, $currency]);
    } else {
        $stmt = $pdo->prepare("
            INSERT INTO assets (user_id, symbol, name, balance, value, price, change24h) 
            VALUES (?, ?, ?, ?, ?, ?, 0)
        ");
        $stmt->execute([$userId, $currency, $assetName, $amount, $amount * $price, $price]);
    }
    
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Funds added successfully',
        'data' => [
            'amount' => $amount,
            'currency' => $currency
        ]
    ]);
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Internal server error',
        'message' => $e->getMessage()
    ]);
}
?>
