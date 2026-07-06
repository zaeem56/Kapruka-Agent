<?php
declare(strict_types=1);

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

header('Content-Type: application/json; charset=utf-8');

error_reporting(E_ALL);
ini_set('display_errors', '0');
ini_set('display_startup_errors', '0');
ini_set('log_errors', '1');

function loadEnvFile(string $path): void
{
    if (!is_readable($path)) {
        return;
    }

    $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    if ($lines === false) {
        return;
    }

    foreach ($lines as $line) {
        $line = trim($line);
        if ($line === '' || str_starts_with($line, '#') || !str_contains($line, '=')) {
            continue;
        }

        [$key, $value] = explode('=', $line, 2);
        $key = trim($key);
        $value = trim($value);

        if ($key === '' || getenv($key) !== false) {
            continue;
        }

        if (
            (str_starts_with($value, '"') && str_ends_with($value, '"')) ||
            (str_starts_with($value, "'") && str_ends_with($value, "'"))
        ) {
            $value = substr($value, 1, -1);
        }

        putenv($key . '=' . $value);
        $_ENV[$key] = $value;
    }
}

loadEnvFile(dirname(__DIR__) . DIRECTORY_SEPARATOR . '.env');

define('APP_ENV', getenv('APP_ENV') ?: 'production');
define('OPENAI_API_KEY', getenv('OPENAI_API_KEY') ?: '');
define('OPENAI_MODEL', getenv('OPENAI_MODEL') ?: 'gpt-4.1-mini');
define('KAPRUKA_MCP_URL', getenv('KAPRUKA_MCP_URL') ?: 'https://mcp.kapruka.com/mcp');

$logDir = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'storage' . DIRECTORY_SEPARATOR . 'logs';
if (!is_dir($logDir)) {
    mkdir($logDir, 0775, true);
}
ini_set('error_log', $logDir . DIRECTORY_SEPARATOR . 'php_errors.log');

function getJsonInput(): array
{
    $rawInput = file_get_contents('php://input');
    if ($rawInput === false || trim($rawInput) === '') {
        return [];
    }

    $decoded = json_decode($rawInput, true);
    if (json_last_error() !== JSON_ERROR_NONE || !is_array($decoded)) {
        return [];
    }

    return $decoded;
}

function jsonResponse($data, int $statusCode = 200): void
{
    http_response_code($statusCode);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function logMessage(string $file, string $message, array $context = []): void
{
    $safeFile = preg_replace('/[^a-zA-Z0-9_.-]/', '_', $file);
    $safeFile = $safeFile !== '' ? $safeFile : 'app.log';

    if (!str_ends_with($safeFile, '.log')) {
        $safeFile .= '.log';
    }

    $logDir = dirname(__DIR__) . DIRECTORY_SEPARATOR . 'storage' . DIRECTORY_SEPARATOR . 'logs';
    if (!is_dir($logDir)) {
        mkdir($logDir, 0775, true);
    }

    $entry = '[' . date('Y-m-d H:i:s') . '] ' . $message;
    if ($context !== []) {
        $entry .= ' ' . json_encode($context, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    }
    $entry .= PHP_EOL;

    file_put_contents($logDir . DIRECTORY_SEPARATOR . $safeFile, $entry, FILE_APPEND | LOCK_EX);
}

function requireFields(array $data, array $fields): array
{
    $missing = [];

    foreach ($fields as $field) {
        if (!array_key_exists($field, $data)) {
            $missing[] = $field;
            continue;
        }

        if (is_string($data[$field]) && trim($data[$field]) === '') {
            $missing[] = $field;
            continue;
        }

        if ($data[$field] === null) {
            $missing[] = $field;
        }
    }

    return $missing;
}

function sanitizeText($value): string
{
    if (is_array($value) || is_object($value)) {
        return '';
    }

    $text = trim((string) $value);
    $text = strip_tags($text);
    $text = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/u', '', $text);

    return $text ?? '';
}

function moneyFormatLKR($amount): string
{
    $numericAmount = is_numeric($amount) ? (float) $amount : 0.0;

    return 'Rs. ' . number_format($numericAmount, 2, '.', ',');
}
