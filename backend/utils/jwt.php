<?php
/**
 * JWT Token Utilities
 */

function generateJWT(array $payload): string {
    $secret = getenv('JWT_SECRET') ?: 'your-secret-key-change-in-production';
    
    // Add expiration (24 hours)
    $payload['exp'] = time() + (24 * 60 * 60);
    $payload['iat'] = time();
    
    $header = base64UrlEncode(json_encode(['typ' => 'JWT', 'alg' => 'HS256']));
    $payload_encoded = base64UrlEncode(json_encode($payload));
    $signature = base64UrlEncode(hash_hmac('sha256', "$header.$payload_encoded", $secret, true));
    
    return "$header.$payload_encoded.$signature";
}

function verifyJWT(string $token): ?array {
    $secret = getenv('JWT_SECRET') ?: 'your-secret-key-change-in-production';
    $parts = explode('.', $token);
    
    if (count($parts) !== 3) {
        return null;
    }
    
    [$header, $payload, $signature] = $parts;
    $expected_signature = base64UrlEncode(hash_hmac('sha256', "$header.$payload", $secret, true));
    
    if (!hash_equals($signature, $expected_signature)) {
        return null;
    }
    
    $decoded = json_decode(base64UrlDecode($payload), true);
    
    // Check expiration
    if (isset($decoded['exp']) && $decoded['exp'] < time()) {
        return null;
    }
    
    return $decoded;
}

function getBearerToken(): ?string {
    $headers = getallheaders();
    $authHeader = $headers['Authorization'] ?? $headers['authorization'] ?? '';
    
    if (preg_match('/Bearer\s+(.*)$/i', $authHeader, $matches)) {
        return $matches[1];
    }
    
    return null;
}

function base64UrlEncode(string $data): string {
    return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
}

function base64UrlDecode(string $data): string {
    return base64_decode(strtr($data, '-_', '+/'));
}
?>
