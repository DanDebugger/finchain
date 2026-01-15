<?php
/**
 * Connect Wallet Endpoint
 * POST /api/wallet/connect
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
    $provider = $data['provider'] ?? '';
    
    if (empty($provider)) {
        http_response_code(400);
        echo json_encode(['success' => false, 'error' => 'Provider is required']);
        exit();
    }
    
    // Check if user already has a wallet address
    $stmt = $pdo->prepare("SELECT wallet_address FROM users WHERE id = ?");
    $stmt->execute([$userId]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if ($user && !empty($user['wallet_address'])) {
        // User already has a wallet address, reuse it
        $walletAddress = $user['wallet_address'];
    } else {
        // Generate a new mock wallet address (in production, this would come from the wallet provider)
        $walletAddress = '0x' . bin2hex(random_bytes(20));
        
        // Update user's wallet address
        $stmt = $pdo->prepare("UPDATE users SET wallet_address = ? WHERE id = ?");
        $stmt->execute([$walletAddress, $userId]);
    }
    
    // Log wallet connection
    $stmt = $pdo->prepare("INSERT INTO wallet_connections (user_id, provider, address, network) VALUES (?, ?, ?, ?)");
    $stmt->execute([$userId, $provider, $walletAddress, 'mainnet']);
    
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'data' => [
            'address' => $walletAddress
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
