<?php
/**
 * Get Wallet Balance Endpoint
 * GET /api/wallet/balance
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../utils/jwt.php';
require_once __DIR__ . '/../../services/blockchain_service.php';

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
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
    
    // Get balances from database
    $stmt = $pdo->prepare("
        SELECT currency, available, locked, total 
        FROM balances 
        WHERE user_id = ?
    ");
    $stmt->execute([$userId]);
    $balances = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    // Get assets from database
    $stmt = $pdo->prepare("
        SELECT symbol, name, balance, value, price, change24h, icon 
        FROM assets 
        WHERE user_id = ?
        ORDER BY value DESC
    ");
    $stmt->execute([$userId]);
    $assets = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    // Calculate totals
    $total = 0;
    $available = 0;
    $locked = 0;
    
    foreach ($balances as $bal) {
        $total += floatval($bal['total']);
        $available += floatval($bal['available']);
        $locked += floatval($bal['locked']);
    }
    
    // Format assets
    $formattedAssets = [];
    foreach ($assets as $asset) {
        $formattedAssets[] = [
            'id' => $asset['symbol'],
            'symbol' => $asset['symbol'],
            'name' => $asset['name'],
            'balance' => floatval($asset['balance']),
            'value' => floatval($asset['value']),
            'price' => floatval($asset['price']),
            'change24h' => floatval($asset['change24h']),
            'icon' => $asset['icon']
        ];
    }
    
    // If no balance exists, create zero balance
    if (empty($balances)) {
        $stmt = $pdo->prepare("
            INSERT INTO balances (user_id, currency, available, locked, total) 
            VALUES (?, 'USDT', 0, 0, 0)
        ");
        $stmt->execute([$userId]);
    }
    
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'data' => [
            'total' => $total,
            'available' => $available,
            'locked' => $locked,
            'assets' => $formattedAssets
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
