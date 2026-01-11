<?php
/**
 * Disconnect Wallet Endpoint
 * POST /api/wallet/disconnect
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
    
    // Clear wallet address
    $stmt = $pdo->prepare("UPDATE users SET wallet_address = NULL WHERE id = ?");
    $stmt->execute([$userId]);
    
    // Update connection status
    $stmt = $pdo->prepare("UPDATE wallet_connections SET disconnected_at = NOW() WHERE user_id = ? AND disconnected_at IS NULL");
    $stmt->execute([$userId]);
    
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Wallet disconnected'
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
