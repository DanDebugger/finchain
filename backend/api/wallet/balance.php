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
    
    // Get user's wallet address
    $stmt = $pdo->prepare("SELECT wallet_address FROM users WHERE id = ?");
    $stmt->execute([$userId]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if (!$user || !$user['wallet_address']) {
        http_response_code(404);
        echo json_encode(['success' => false, 'error' => 'Wallet not connected']);
        exit();
    }
    
    // Fetch balance from blockchain
    $blockchainService = new BlockchainService();
    $balance = $blockchainService->getBalance($user['wallet_address']);
    $assets = $blockchainService->getAssets($user['wallet_address']);
    
    // Calculate totals
    $total = array_sum(array_column($assets, 'value'));
    $available = $balance['available'] ?? $total;
    $locked = $balance['locked'] ?? 0;
    
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'data' => [
            'total' => $total,
            'available' => $available,
            'locked' => $locked,
            'assets' => $assets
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
