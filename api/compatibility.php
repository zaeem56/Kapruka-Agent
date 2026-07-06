<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';
require_once dirname(__DIR__) . '/classes/AiJson.php';
require_once dirname(__DIR__) . '/classes/LiveProduct.php';

function compatibilityCartFromInput(array $input): array
{
    if (isset($input['cart']) && is_array($input['cart'])) {
        return array_values(array_filter($input['cart'], 'is_array'));
    }

    return isset($_SESSION['cart']) && is_array($_SESSION['cart'])
        ? array_values(array_filter($_SESSION['cart'], 'is_array'))
        : [];
}

function compatibilityCompactCart(array $cart): array
{
    $items = [];
    foreach ($cart as $item) {
        if (!is_array($item)) {
            continue;
        }

        $items[] = [
            'id' => sanitizeText($item['id'] ?? ''),
            'name' => sanitizeText($item['name'] ?? $item['title'] ?? ''),
            'category' => sanitizeText($item['category'] ?? ''),
            'price' => LiveProduct::number($item['price'] ?? 0),
            'quantity' => max(1, (int) ($item['quantity'] ?? $item['qty'] ?? 1)),
            'description' => sanitizeText($item['description'] ?? ''),
            'customized' => !empty($item['customized']),
        ];
    }

    return $items;
}

function compatibilityBackupAnalysis(array $cart): array
{
    $names = [];
    $categories = [];
    $duplicates = [];
    $itemCount = 0;

    foreach ($cart as $item) {
        $quantity = max(1, (int) ($item['quantity'] ?? 1));
        $itemCount += $quantity;

        $name = strtolower(sanitizeText($item['name'] ?? ''));
        $category = strtolower(sanitizeText($item['category'] ?? ''));
        if ($name !== '') {
            $names[$name] = ($names[$name] ?? 0) + $quantity;
            if ($names[$name] > 1) {
                $duplicates[] = sanitizeText($item['name']);
            }
        }

        if ($category !== '') {
            $categories[$category] = true;
        }
    }

    $categoryCount = count($categories);
    $score = 62 + min(18, $categoryCount * 6) + min(10, max(0, $itemCount - 1) * 3);
    $warnings = [];
    $suggestions = [];

    if ($duplicates !== []) {
        $score -= 18;
        $warnings[] = 'Backup check found duplicate item names.';
    }

    if ($itemCount === 1) {
        $suggestions[] = 'Add one thoughtful add-on';
    }

    $suggestions[] = 'Add a greeting card if this is a gift';
    $score = max(0, min(100, $score));

    return [
        'success' => true,
        'compatible' => $score >= 70 && $warnings === [],
        'score' => $score,
        'message' => 'Backup check complete. Full AI bundle reasoning is temporarily unavailable.',
        'suggestions' => array_slice(array_values(array_unique($suggestions)), 0, 3),
        'warnings' => $warnings,
        'source' => 'local_backup_openai_unavailable',
    ];
}

$input = getJsonInput();
$cart = compatibilityCompactCart(compatibilityCartFromInput($input));
$context = isset($input['context']) && is_array($input['context']) ? $input['context'] : [];

if ($cart === []) {
    jsonResponse([
        'success' => true,
        'compatible' => false,
        'score' => 0,
        'message' => 'Your cart is empty. Maya can check the bundle once you add a product.',
        'suggestions' => [],
        'warnings' => [],
        'source' => 'cart_empty',
    ]);
}

try {
    $ai = AiJson::complete(
        'You are Maya, a warm Sri Lankan gift concierge. Analyze whether the cart items work together as a gift bundle. Return JSON only: {"compatible":boolean,"score":number,"message":"","suggestions":[],"warnings":[]}. Use only the provided cart/context. Do not use fixed canned pair rules. Do not invent products that are not in the cart; suggestions may be short search actions.',
        [
            'cart' => $cart,
            'context' => $context,
            'rules' => [
                'score must be 0-100',
                'message must be one short human sentence',
                'suggestions max 3',
                'warnings max 3',
            ],
        ],
        620
    );
} catch (Throwable $error) {
    logMessage('compatibility.log', 'OpenAI compatibility check failed', [
        'error' => $error->getMessage(),
        'item_count' => count($cart),
    ]);

    jsonResponse(compatibilityBackupAnalysis($cart));
}

$score = AiJson::int($ai['score'] ?? null, 0, 0, 100);
$suggestions = AiJson::stringList($ai['suggestions'] ?? [], 3);
$warnings = AiJson::stringList($ai['warnings'] ?? [], 3);

jsonResponse([
    'success' => true,
    'compatible' => AiJson::bool($ai['compatible'] ?? null, $score >= 70),
    'score' => $score,
    'message' => AiJson::text($ai['message'] ?? '', 'Maya checked this gift bundle.'),
    'suggestions' => $suggestions,
    'warnings' => $warnings,
    'source' => 'openai_cart_reasoning',
]);
