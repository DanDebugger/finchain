<?php
/**
 * Database Configuration
 * Supports XAMPP, MAMP, and standard MySQL installations
 */

$host = getenv('DB_HOST') ?: '127.0.0.1'; // Use 127.0.0.1 instead of localhost for better compatibility
$dbname = getenv('DB_NAME') ?: 'finchain';
$username = getenv('DB_USER') ?: 'root';
$password = getenv('DB_PASS') ?: '';
$port = getenv('DB_PORT') ?: '3306';

// Try to connect with TCP/IP first (127.0.0.1)
try {
    $dsn = "mysql:host=$host;port=$port;dbname=$dbname;charset=utf8mb4";
    $pdo = new PDO(
        $dsn,
        $username,
        $password,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
            PDO::ATTR_TIMEOUT => 5
        ]
    );
} catch (PDOException $e) {
    // If TCP/IP fails, try socket connection (for XAMPP/MAMP)
    $socketPaths = [
        '/Applications/XAMPP/xamppfiles/var/mysql/mysql.sock', // XAMPP macOS
        '/Applications/MAMP/tmp/mysql/mysql.sock', // MAMP macOS
        '/tmp/mysql.sock', // Common Linux socket
        '/var/run/mysqld/mysqld.sock' // Another common Linux socket
    ];
    
    $connected = false;
    foreach ($socketPaths as $socket) {
        if (file_exists($socket)) {
            try {
                $dsn = "mysql:unix_socket=$socket;dbname=$dbname;charset=utf8mb4";
                $pdo = new PDO(
                    $dsn,
                    $username,
                    $password,
                    [
                        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                        PDO::ATTR_EMULATE_PREPARES => false
                    ]
                );
                $connected = true;
                break;
            } catch (PDOException $socketError) {
                // Try next socket path
                continue;
            }
        }
    }
    
    // If all connection attempts failed
    if (!$connected) {
        error_log("Database connection failed: " . $e->getMessage());
        error_log("Tried TCP/IP connection to $host:$port");
        error_log("Tried socket connections: " . implode(', ', $socketPaths));
        
        // Only exit if this is a web request (not CLI)
        if (php_sapi_name() !== 'cli') {
            http_response_code(500);
            echo json_encode([
                'success' => false, 
                'error' => 'Database connection failed',
                'message' => 'Please check: 1) MySQL is running, 2) Database exists, 3) Credentials are correct'
            ]);
            exit();
        } else {
            // For CLI scripts, throw exception
            throw $e;
        }
    }
}
?>
