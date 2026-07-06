<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';
require_once dirname(__DIR__) . '/classes/AiJson.php';
require_once dirname(__DIR__) . '/classes/LiveProduct.php';

function predictorCartFromInput(array $input): array
{
    if (isset($input['cart']) && is_array($input['cart'])) {
        return array_values(array_filter($input['cart'], 'is_array'));
    }

    return isset($_SESSION['cart']) && is_array($_SESSION['cart'])
        ? array_values(array_filter($_SESSION['cart'], 'is_array'))
        : [];
}

function predictorCompactCart(array $cart): array
{
    $items = [];
    foreach ($cart as $item) {
        if (!is_array($item)) {
            continue;
        }

        $items[] = [
            'name' => sanitizeText($item['name'] ?? $item['title'] ?? ''),
            'category' => sanitizeText($item['category'] ?? ''),
            'price' => LiveProduct::number($item['price'] ?? 0),
            'quantity' => max(1, (int) ($item['quantity'] ?? $item['qty'] ?? 1)),
            'customized' => !empty($item['customized']),
        ];
    }

    return $items;
}

function predictorSafeMemory(): array
{
    if (empty($_SESSION['memory_consent']) || empty($_SESSION['shopping_memory']) || !is_array($_SESSION['shopping_memory'])) {
        return [];
    }

    $memory = $_SESSION['shopping_memory'];
    unset($memory['phone'], $memory['address'], $memory['full_address']);

    return $memory;
}

function predictorBackup(array $cart, array $context, array $memory): array
{
    $predictions = [];
    $occasion = sanitizeText($context['occasion'] ?? '');
    $recipient = sanitizeText($context['recipient'] ?? $context['relationship'] ?? '');
    $city = sanitizeText($context['city'] ?? ($memory['preferred_city'] ?? ''));

    if ($cart !== []) {
        $first = $cart[0];
        $name = sanitizeText($first['name'] ?? 'this product');
        $category = sanitizeText($first['category'] ?? 'gift');
        $predictions[] = [
            'title' => 'Complete the ' . ($category !== '' ? $category : 'gift') . ' moment',
            'reason' => 'Your cart includes ' . $name . ', so a small matching add-on may make it feel more complete.',
            'action' => 'Search add-ons',
        ];
    }

    if ($occasion !== '') {
        $predictions[] = [
            'title' => 'Plan the next step for ' . $occasion,
            'reason' => 'This is based on the occasion you shared, not saved personal data.',
            'action' => 'Plan ' . $occasion,
        ];
    }

    if ($recipient !== '') {
        $predictions[] = [
            'title' => 'Make it personal for ' . $recipient,
            'reason' => 'A short greeting card can make the delivery feel warmer.',
            'action' => 'Search greeting cards',
        ];
    }

    if ($city !== '') {
        $predictions[] = [
            'title' => 'Check delivery timing for ' . $city,
            'reason' => 'Delivery timing can affect what products are practical to choose next.',
            'action' => 'Check delivery',
        ];
    }

    return [
        'success' => true,
        'predictions' => array_slice($predictions, 0, 4),
        'message' => 'Backup prediction is available. Full AI prediction is temporarily unavailable.',
        'source' => 'local_backup_openai_unavailable',
    ];
}

$input = getJsonInput();
$context = isset($input['current_context']) && is_array($input['current_context'])
    ? $input['current_context']
    : [];
$cart = predictorCompactCart(predictorCartFromInput($input));
$memory = predictorSafeMemory();

if ($cart === [] && $context === [] && $memory === []) {
    jsonResponse([
        'success' => true,
        'predictions' => [],
        'message' => 'Maya can predict the next shopping need once you add a product or share an occasion.',
        'source' => 'not_enough_context',
    ]);
}

try {
    $ai = AiJson::complete(
        'You are Maya, Kapruka’s future purchase predictor. Predict useful next shopping needs from the current cart, context, and consented shopping memory only. Return JSON only: {"predictions":[{"title":"","reason":"","action":""}],"message":""}. Do not invent private facts. Do not claim reminders are saved. Keep predictions practical for Kapruka shopping in Sri Lanka.',
        [
            'cart' => $cart,
            'current_context' => $context,
            'consented_memory' => $memory,
            'limits' => [
                'max_predictions' => 4,
                'reason_length' => 'one short sentence',
                'action_length' => 'short button text',
            ],
        ],
        650
    );
} catch (Throwable $error) {
    logMessage('future-predictor.log', 'OpenAI future prediction failed', [
        'error' => $error->getMessage(),
        'cart_count' => count($cart),
    ]);

    jsonResponse(predictorBackup($cart, $context, $memory));
}

$predictions = [];
foreach (($ai['predictions'] ?? []) as $prediction) {
    if (!is_array($prediction)) {
        continue;
    }

    $title = AiJson::text($prediction['title'] ?? '');
    $reason = AiJson::text($prediction['reason'] ?? '');
    $action = AiJson::text($prediction['action'] ?? '');

    if ($title !== '' && $reason !== '') {
        $predictions[] = [
            'title' => $title,
            'reason' => $reason,
            'action' => $action,
        ];
    }
}

jsonResponse([
    'success' => true,
    'predictions' => array_slice($predictions, 0, 4),
    'message' => AiJson::text($ai['message'] ?? '', 'Maya predicted a few useful next shopping steps.'),
    'source' => 'openai_context_reasoning',
]);
