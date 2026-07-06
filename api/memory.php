<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

const MEMORY_FIELDS = [
    'favorite_categories',
    'common_recipients',
    'preferred_budget_min',
    'preferred_budget_max',
    'preferred_city',
    'occasions',
    'last_products',
    'language_preference',
];

function defaultShoppingMemory(): array
{
    return [
        'favorite_categories' => [],
        'common_recipients' => [],
        'preferred_budget_min' => null,
        'preferred_budget_max' => null,
        'preferred_city' => '',
        'occasions' => [],
        'last_products' => [],
        'language_preference' => '',
    ];
}

function ensureMemorySession(): void
{
    if (!isset($_SESSION['memory_consent'])) {
        $_SESSION['memory_consent'] = false;
    }

    if (!isset($_SESSION['shopping_memory']) || !is_array($_SESSION['shopping_memory'])) {
        $_SESSION['shopping_memory'] = defaultShoppingMemory();
    }
}

function cleanMemoryList($value): array
{
    $items = is_array($value) ? $value : [$value];
    $clean = [];

    foreach ($items as $item) {
        if (is_array($item)) {
            $item = $item['name'] ?? $item['title'] ?? $item['category'] ?? '';
        }

        $text = sanitizeText($item);
        if ($text === '' || preg_match('/\b(?:\+?94|0)?7\d{8}\b/', $text)) {
            continue;
        }

        if (preg_match('/\b(?:road|street|lane|mawatha|no\.|apartment|house)\b/i', $text)) {
            continue;
        }

        $clean[] = $text;
    }

    return array_values(array_unique(array_slice($clean, 0, 8)));
}

function sanitizeMemoryPayload(array $data): array
{
    $clean = [];

    foreach (MEMORY_FIELDS as $field) {
        if (!array_key_exists($field, $data)) {
            continue;
        }

        if (in_array($field, ['favorite_categories', 'common_recipients', 'occasions', 'last_products'], true)) {
            $clean[$field] = cleanMemoryList($data[$field]);
            continue;
        }

        if (in_array($field, ['preferred_budget_min', 'preferred_budget_max'], true)) {
            $clean[$field] = is_numeric($data[$field]) ? max(0, (float) $data[$field]) : null;
            continue;
        }

        $value = sanitizeText($data[$field]);
        if ($field === 'preferred_city' && preg_match('/\d{3,}/', $value)) {
            continue;
        }

        $clean[$field] = $value;
    }

    return $clean;
}

function mergeMemory(array $current, array $updates): array
{
    $memory = array_merge(defaultShoppingMemory(), $current);

    foreach ($updates as $field => $value) {
        if (is_array($value)) {
            $existing = is_array($memory[$field] ?? null) ? $memory[$field] : [];
            $memory[$field] = array_values(array_unique(array_slice(array_merge($existing, $value), -8)));
            continue;
        }

        if ($value !== null && $value !== '') {
            $memory[$field] = $value;
        }
    }

    return $memory;
}

ensureMemorySession();

$input = getJsonInput();
$action = sanitizeText($input['action'] ?? 'get');

switch ($action) {
    case 'get':
        jsonResponse([
            'success' => true,
            'consent' => (bool) $_SESSION['memory_consent'],
            'memory' => $_SESSION['shopping_memory'],
        ]);

    case 'consent':
        $_SESSION['memory_consent'] = true;
        $_SESSION['shopping_memory'] = mergeMemory($_SESSION['shopping_memory'], sanitizeMemoryPayload($input['data'] ?? []));
        jsonResponse([
            'success' => true,
            'consent' => true,
            'memory' => $_SESSION['shopping_memory'],
            'message' => 'Shopping Twin memory is now on.',
        ]);

    case 'update':
        if (empty($_SESSION['memory_consent'])) {
            jsonResponse([
                'success' => false,
                'consent' => false,
                'message' => 'Please allow Shopping Twin memory first.',
            ], 403);
        }

        $updates = isset($input['data']) && is_array($input['data']) ? sanitizeMemoryPayload($input['data']) : [];
        $_SESSION['shopping_memory'] = mergeMemory($_SESSION['shopping_memory'], $updates);

        jsonResponse([
            'success' => true,
            'consent' => true,
            'memory' => $_SESSION['shopping_memory'],
            'message' => 'Shopping Twin memory updated.',
        ]);

    case 'clear':
        $_SESSION['memory_consent'] = false;
        $_SESSION['shopping_memory'] = defaultShoppingMemory();
        jsonResponse([
            'success' => true,
            'consent' => false,
            'memory' => $_SESSION['shopping_memory'],
            'message' => 'Shopping Twin memory cleared.',
        ]);

    default:
        jsonResponse([
            'success' => false,
            'message' => 'Unsupported memory action.',
        ], 400);
}
