<?php
/**
 * Input Validation Utilities
 */

function validateEmail(string $email): string {
    $email = filter_var(trim($email), FILTER_SANITIZE_EMAIL);
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        throw new InvalidArgumentException('Invalid email format');
    }
    return $email;
}

function validatePassword(string $password): void {
    if (strlen($password) < 8) {
        throw new InvalidArgumentException('Password must be at least 8 characters');
    }
    if (!preg_match('/[A-Z]/', $password)) {
        throw new InvalidArgumentException('Password must contain at least one uppercase letter');
    }
    if (!preg_match('/[a-z]/', $password)) {
        throw new InvalidArgumentException('Password must contain at least one lowercase letter');
    }
    if (!preg_match('/[0-9]/', $password)) {
        throw new InvalidArgumentException('Password must contain at least one number');
    }
}

function sanitizeString(string $input): string {
    return htmlspecialchars(strip_tags(trim($input)), ENT_QUOTES, 'UTF-8');
}

function validateWalletAddress(string $address): bool {
    // Basic Ethereum address validation
    return preg_match('/^0x[a-fA-F0-9]{40}$/', $address);
}
?>
