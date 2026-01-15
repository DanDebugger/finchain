<?php
/**
 * API Router - Entry Point
 * Routes requests to appropriate endpoints
 */

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Get the request URI and method
$requestUri = $_SERVER['REQUEST_URI'];
$requestMethod = $_SERVER['REQUEST_METHOD'];

// Remove query string
$path = parse_url($requestUri, PHP_URL_PATH);

// Remove /api prefix if present (works for both PHP built-in server and Apache)
$path = preg_replace('#^/api#', '', $path);
// Also handle XAMPP path structure
$path = preg_replace('#^/finchain-backend/api#', '', $path);
$path = trim($path, '/');

// If path is empty, show API info
if (empty($path)) {
    echo json_encode([
        'success' => true,
        'message' => 'FinChain API',
        'version' => '1.0.0',
        'endpoints' => [
            'POST /api/auth/login' => 'User login',
            'POST /api/auth/register' => 'User registration',
            'PUT /api/auth/update-profile' => 'Update user profile',
            'GET /api/wallet/balance' => 'Get wallet balance',
            'POST /api/wallet/add-funds' => 'Add funds to wallet',
            'GET /api/wallet/transactions' => 'Get transactions',
            'POST /api/wallet/connect' => 'Connect wallet',
            'POST /api/wallet/disconnect' => 'Disconnect wallet',
            'POST /api/transactions/send' => 'Send transaction'
        ]
    ]);
    exit();
}

// Split path into segments
$segments = explode('/', $path);

// Route the request
try {
    if (empty($segments[0])) {
        // Root API endpoint
        echo json_encode([
            'success' => true,
            'message' => 'FinChain API',
            'version' => '1.0.0',
            'endpoints' => [
                'POST /api/auth/login' => 'User login',
                'POST /api/auth/register' => 'User registration',
                'GET /api/wallet/balance' => 'Get wallet balance',
                'GET /api/wallet/transactions' => 'Get transactions'
            ]
        ]);
        exit();
    }
    
    // Route: /auth/*
    if ($segments[0] === 'auth') {
        $endpoint = $segments[1] ?? 'index';
        
        switch ($endpoint) {
            case 'login':
                if ($requestMethod === 'POST') {
                    require_once __DIR__ . '/auth/login.php';
                } else {
                    http_response_code(405);
                    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
                }
                break;
                
            case 'register':
                if ($requestMethod === 'POST') {
                    require_once __DIR__ . '/auth/register.php';
                } else {
                    http_response_code(405);
                    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
                }
                break;
                
            case 'update-profile':
                if ($requestMethod === 'PUT') {
                    require_once __DIR__ . '/auth/update-profile.php';
                } else {
                    http_response_code(405);
                    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
                }
                break;
                
            case 'profile':
                if ($requestMethod === 'GET') {
                    require_once __DIR__ . '/auth/profile.php';
                } else {
                    http_response_code(405);
                    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
                }
                break;
                
            default:
                http_response_code(404);
                echo json_encode(['success' => false, 'error' => 'Endpoint not found']);
        }
        exit();
    }
    
    // Route: /transactions/*
    if ($segments[0] === 'transactions') {
        $endpoint = $segments[1] ?? 'index';
        
        switch ($endpoint) {
            case 'send':
                if ($requestMethod === 'POST') {
                    require_once __DIR__ . '/transactions/send.php';
                } else {
                    http_response_code(405);
                    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
                }
                break;
                
            default:
                http_response_code(404);
                echo json_encode(['success' => false, 'error' => 'Endpoint not found']);
        }
        exit();
    }
    
    // Route: /wallet/*
    if ($segments[0] === 'wallet') {
        $endpoint = $segments[1] ?? 'index';
        
        switch ($endpoint) {
            case 'balance':
                if ($requestMethod === 'GET') {
                    require_once __DIR__ . '/wallet/balance.php';
                } else {
                    http_response_code(405);
                    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
                }
                break;
                
            case 'transactions':
                if ($requestMethod === 'GET') {
                    require_once __DIR__ . '/wallet/transactions.php';
                } else {
                    http_response_code(405);
                    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
                }
                break;
                
            case 'connect':
                if ($requestMethod === 'POST') {
                    require_once __DIR__ . '/wallet/connect.php';
                } else {
                    http_response_code(405);
                    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
                }
                break;
                
            case 'disconnect':
                if ($requestMethod === 'POST') {
                    require_once __DIR__ . '/wallet/disconnect.php';
                } else {
                    http_response_code(405);
                    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
                }
                break;
                
            case 'add-funds':
                if ($requestMethod === 'POST') {
                    require_once __DIR__ . '/wallet/add-funds.php';
                } else {
                    http_response_code(405);
                    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
                }
                break;
                
            default:
                http_response_code(404);
                echo json_encode(['success' => false, 'error' => 'Endpoint not found']);
        }
        exit();
    }
    
    // 404 - Not found
    http_response_code(404);
    echo json_encode([
        'success' => false,
        'error' => 'Endpoint not found',
        'path' => $path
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
