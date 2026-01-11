<?php
/**
 * Simple API Test Script
 * Run: php test-api.php
 */

echo "Testing FinChain API Setup\n";
echo "==========================\n\n";

// Test 1: Check PHP version
echo "1. PHP Version: " . PHP_VERSION . "\n";
if (version_compare(PHP_VERSION, '8.0.0', '>=')) {
    echo "   ✅ PHP version is OK\n";
} else {
    echo "   ❌ PHP 8.0+ required\n";
}

// Test 2: Check PDO MySQL
echo "\n2. PDO MySQL Extension: ";
if (extension_loaded('pdo_mysql')) {
    echo "✅ Installed\n";
} else {
    echo "❌ Not installed\n";
    echo "   Install with: brew install php (macOS) or apt-get install php-mysql (Linux)\n";
}

// Test 3: Check required files
echo "\n3. Required Files:\n";
$requiredFiles = [
    'api/index.php' => 'API Router',
    'api/auth/login.php' => 'Login Endpoint',
    'api/auth/register.php' => 'Register Endpoint',
    'api/wallet/balance.php' => 'Balance Endpoint',
    'config/database.php' => 'Database Config',
    'utils/jwt.php' => 'JWT Utils',
    'utils/validation.php' => 'Validation Utils',
    'services/blockchain_service.php' => 'Blockchain Service'
];

foreach ($requiredFiles as $file => $name) {
    if (file_exists($file)) {
        echo "   ✅ $name ($file)\n";
    } else {
        echo "   ❌ $name ($file) - MISSING\n";
    }
}

// Test 4: Check .env file
echo "\n4. Environment Configuration: ";
if (file_exists('.env')) {
    echo "✅ .env exists\n";
} else {
    echo "⚠️  .env not found\n";
    echo "   Create from .env.example\n";
}

// Test 5: Database connection (if .env exists)
if (file_exists('.env')) {
    echo "\n5. Database Connection: ";
    try {
        require_once 'config/database.php';
        echo "✅ Connected\n";
    } catch (Exception $e) {
        echo "❌ Failed: " . $e->getMessage() . "\n";
    }
}

echo "\n==========================\n";
echo "To start the server, run:\n";
echo "  php -S localhost:8000 -t api\n\n";
echo "Then test with:\n";
echo "  curl http://localhost:8000/api\n";
?>
