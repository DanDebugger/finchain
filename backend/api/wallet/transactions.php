<?php
/**
 * Get Wallet Transactions Endpoint
 * GET /api/wallet/transactions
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
    $limit = isset($_GET['limit']) ? (int)$_GET['limit'] : 20;
    $offset = isset($_GET['offset']) ? (int)$_GET['offset'] : 0;
    
    // Log for debugging (all transactions - public blockchain ledger)
    error_log("Fetching all blockchain transactions, limit: $limit, offset: $offset");
    
    // Check if transactions table exists
    try {
        $checkTable = $pdo->query("SHOW TABLES LIKE 'transactions'");
        if ($checkTable->rowCount() === 0) {
            // Table doesn't exist, return empty array
            error_log("Transactions table does not exist");
            http_response_code(200);
            echo json_encode([
                'success' => true,
                'data' => []
            ]);
            exit();
        }
    } catch (PDOException $e) {
        error_log("Error checking transactions table: " . $e->getMessage());
        // Continue anyway, might be a permission issue
    }
    
    // Fetch all transactions from blockchain (public ledger - visible to all users)
    // Use bindValue for LIMIT and OFFSET to avoid issues with PDO
    $stmt = $pdo->prepare("
        SELECT 
            id, tx_hash as hash, from_address as `from`, to_address as `to`, 
            amount, currency, type, status, timestamp, fee, block_number as blockNumber
        FROM transactions 
        ORDER BY timestamp DESC 
        LIMIT ? OFFSET ?
    ");
    
    // Bind parameters with explicit types (no user_id filter for public blockchain)
    $stmt->bindValue(1, $limit, PDO::PARAM_INT);
    $stmt->bindValue(2, $offset, PDO::PARAM_INT);
    
    $stmt->execute();
    $transactions = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    // Log count for debugging
    error_log("Found " . count($transactions) . " blockchain transactions");
    
    // Format transactions
    $formattedTransactions = [];
    foreach ($transactions as $tx) {
        $formattedTransactions[] = [
            'id' => (string)$tx['id'],
            'hash' => $tx['hash'] ?? '',
            'from' => $tx['from'] ?? '',
            'to' => $tx['to'] ?? '',
            'amount' => floatval($tx['amount'] ?? 0),
            'currency' => $tx['currency'] ?? 'USDT',
            'type' => $tx['type'] ?? 'send',
            'status' => 'confirmed', // Always confirmed
            'timestamp' => intval($tx['timestamp'] ?? time() * 1000),
            'fee' => isset($tx['fee']) && $tx['fee'] !== null ? floatval($tx['fee']) : null,
            'blockNumber' => isset($tx['blockNumber']) && $tx['blockNumber'] !== null ? intval($tx['blockNumber']) : null
        ];
    }
    
    http_response_code(200);
    echo json_encode([
        'success' => true,
        'data' => $formattedTransactions
    ]);
    
} catch (PDOException $e) {
    error_log("Database error in transactions endpoint: " . $e->getMessage());
    error_log("SQL State: " . $e->getCode());
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Database error',
        'message' => $e->getMessage(),
        'code' => $e->getCode()
    ]);
} catch (Exception $e) {
    error_log("Error in transactions endpoint: " . $e->getMessage());
    error_log("Stack trace: " . $e->getTraceAsString());
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Internal server error',
        'message' => $e->getMessage()
    ]);
}
?>
