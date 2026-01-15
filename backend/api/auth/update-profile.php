<?php
/**
 * Update User Profile Endpoint
 * PUT /api/auth/update-profile
 */

// Set to production mode - suppress all notices/warnings
error_reporting(E_ALL);
ini_set('display_errors', '0');
ini_set('log_errors', '1');

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: PUT, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/../../config/database.php';
require_once __DIR__ . '/../../utils/validation.php';
require_once __DIR__ . '/../../utils/jwt.php';

if ($_SERVER['REQUEST_METHOD'] !== 'PUT') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'error' => 'Method not allowed'
    ]);
    exit();
}

try {
    // Get authorization token from headers
    $authHeader = '';
    
    // Try getallheaders() first (Apache)
    if (function_exists('getallheaders')) {
        $headers = getallheaders();
        $authHeader = $headers['Authorization'] ?? $headers['authorization'] ?? '';
    }
    
    // Fallback to $_SERVER for nginx and other servers
    if (empty($authHeader) && !empty($_SERVER['HTTP_AUTHORIZATION'])) {
        $authHeader = $_SERVER['HTTP_AUTHORIZATION'];
    }
    
    if (empty($authHeader)) {
        http_response_code(401);
        echo json_encode([
            'success' => false,
            'error' => 'Missing authorization token'
        ]);
        exit();
    }
    
    // Extract token from "Bearer <token>"
    $token = str_replace('Bearer ', '', $authHeader);
    $token = trim($token);
    
    // Verify token and get user ID
    $decoded = verifyJWT($token);
    if (!$decoded) {
        http_response_code(401);
        echo json_encode([
            'success' => false,
            'error' => 'Invalid or expired token'
        ]);
        exit();
    }
    
    // Get user ID from token (login/register use 'user_id')
    $userId = $decoded['user_id'] ?? null;
    if (!$userId) {
        http_response_code(401);
        echo json_encode([
            'success' => false,
            'error' => 'Invalid token - no user ID'
        ]);
        exit();
    }
    
    // Parse JSON input
    $rawInput = file_get_contents('php://input');
    $data = json_decode($rawInput, true);
    
    if (!$data) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'error' => 'Invalid JSON input'
        ]);
        exit();
    }
    
    // Validate input - check isset instead of !empty for profileImage
    $name = isset($data['name']) && !empty($data['name']) ? sanitizeString($data['name']) : null;
    $email = isset($data['email']) && !empty($data['email']) ? validateEmail($data['email']) : null;
    $profileImage = isset($data['profileImage']) ? $data['profileImage'] : null;
    
    // Build update query using PDO
    $updates = [];
    $params = [];
    
    if ($name !== null) {
        $updates[] = "name = ?";
        $params[] = $name;
    }
    
    if ($email !== null) {
        $updates[] = "email = ?";
        $params[] = $email;
    }
    
    if ($profileImage !== null) {
        $updates[] = "profile_image = ?";
        $params[] = $profileImage;
    }
    
    if (empty($updates)) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'error' => 'No data to update'
        ]);
        exit();
    }
    
    // Add user ID to params
    $params[] = $userId;
    
    // Build the query
    $query = "UPDATE users SET " . implode(", ", $updates) . ", updated_at = CURRENT_TIMESTAMP WHERE id = ?";
    
    $stmt = $pdo->prepare($query);
    if (!$stmt) {
        throw new Exception("Prepare failed");
    }
    
    // Execute with user ID
    if (!$stmt->execute($params)) {
        throw new Exception("Execute failed: " . json_encode($stmt->errorInfo()));
    }
    
    // Fetch updated user data
    $userQuery = "SELECT id, name, email, profile_image, wallet_address, created_at FROM users WHERE id = ?";
    $userStmt = $pdo->prepare($userQuery);
    $userStmt->execute([$userId]);
    $user = $userStmt->fetch();
    
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Profile updated successfully',
        'user' => [
            'id' => $user['id'],
            'name' => $user['name'],
            'email' => $user['email'],
            'profileImage' => $user['profile_image'],
            'walletAddress' => $user['wallet_address'],
            'createdAt' => $user['created_at']
        ]
    ]);
    
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Error updating profile: ' . $e->getMessage()
    ]);
}
?>
