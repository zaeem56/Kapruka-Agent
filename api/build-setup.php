<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';
require_once dirname(__DIR__) . '/classes/Kapruka.php';
require_once dirname(__DIR__) . '/classes/ValueScore.php';

function setupLower(string $value): string
{
    return function_exists('mb_strtolower')
        ? mb_strtolower($value, 'UTF-8')
        : strtolower($value);
}

function setupOccasionPlan(string $occasion): array
{
    $key = setupLower($occasion);

    return match (true) {
        str_contains($key, 'anniversary') => ['flowers', 'chocolate', 'greeting card', 'perfume', 'hamper'],
        str_contains($key, 'wedding') => ['flowers', 'hamper', 'chocolate', 'greeting card', 'home gift'],
        str_contains($key, 'baby') => ['baby hamper', 'toy', 'flowers', 'greeting card', 'chocolate'],
        str_contains($key, 'graduation') => ['flowers', 'chocolate', 'greeting card', 'watch', 'hamper'],
        str_contains($key, 'valentine') => ['flowers', 'chocolate', 'greeting card', 'perfume', 'hamper'],
        str_contains($key, 'get well') => ['flowers', 'fruit basket', 'greeting card', 'chocolate', 'hamper'],
        str_contains($key, 'corporate') => ['corporate hamper', 'greeting card', 'chocolate', 'flowers', 'desk gift'],
        default => ['cake', 'flowers', 'greeting card', 'chocolate', 'gift hamper'],
    };
}

function setupSearchAliases(string $category): array
{
    return match ($category) {
        'flowers' => ['flowers', 'bouquet'],
        'greeting card' => ['greeting card', 'card'],
        'gift hamper', 'corporate hamper' => ['hamper', 'gift hamper'],
        'baby hamper' => ['baby hamper', 'baby gift'],
        'fruit basket' => ['fruit basket', 'fruit'],
        'home gift' => ['home gift', 'gift'],
        'desk gift' => ['desk gift', 'gift'],
        default => [$category],
    };
}

function setupProductForApi(array $product, array $context, string $slot): array
{
    $valueData = ValueScore::calculate($product, [
        'budget' => $context['budget'] ?? null,
        'category' => $slot,
        'occasion' => $context['occasion'] ?? '',
        'recipient' => $context['recipient'] ?? '',
        'city' => $context['city'] ?? '',
    ]);

    return [
        'id' => sanitizeText($product['id'] ?? ''),
        'name' => sanitizeText($product['name'] ?? ''),
        'price' => (float) ($product['price'] ?? 0),
        'currency' => sanitizeText($product['currency'] ?? 'LKR') ?: 'LKR',
        'image' => sanitizeText($product['image'] ?? ''),
        'url' => sanitizeText($product['url'] ?? ''),
        'rating' => isset($product['rating']) && is_numeric($product['rating']) ? (float) $product['rating'] : null,
        'category' => sanitizeText($product['category'] ?? $slot),
        'description' => sanitizeText($product['description'] ?? ''),
        'setup_role' => ucwords($slot),
        'value_score' => (int) ($valueData['score'] ?? 0),
        'value_label' => sanitizeText($valueData['label'] ?? 'Good Match'),
        'reason' => sanitizeText($valueData['reason'] ?? 'Fits this setup.'),
        'safe_badge' => 'Verified Safe',
        'source' => 'kapruka',
    ];
}

function setupTotal(array $items): float
{
    return array_reduce($items, static function (float $sum, array $item): float {
        return $sum + (float) ($item['price'] ?? 0);
    }, 0.0);
}

function setupAverageScore(array $items, int $bonus = 0): int
{
    if ($items === []) {
        return 0;
    }

    $sum = array_reduce($items, static function (int $carry, array $item): int {
        return $carry + (int) ($item['value_score'] ?? 0);
    }, 0);

    return min(100, max(0, (int) round($sum / count($items)) + $bonus));
}

function setupBundle(string $name, array $items, string $occasion, string $recipient, string $mood, int $bonus = 0): array
{
    $displayOccasion = $occasion !== '' ? $occasion : 'gift';
    $displayRecipient = $recipient !== '' ? $recipient : 'your recipient';
    $displayMood = $mood !== '' ? $mood : 'thoughtful';

    return [
        'name' => $name,
        'total' => setupTotal($items),
        'items' => array_values($items),
        'reason' => ucfirst($displayMood) . ' ' . $displayOccasion . ' setup for ' . $displayRecipient . '.',
        'value_score' => setupAverageScore($items, $bonus),
    ];
}

function uniqueSetupItems(array $items): array
{
    $seen = [];
    $unique = [];

    foreach ($items as $item) {
        $id = sanitizeText($item['id'] ?? '');
        if ($id === '' || isset($seen[$id])) {
            continue;
        }

        $seen[$id] = true;
        $unique[] = $item;
    }

    return $unique;
}

function pickSetupItem(array $slotProducts, string $slot, string $mode): ?array
{
    $products = $slotProducts[$slot] ?? [];
    if ($products === []) {
        return null;
    }

    usort($products, static function (array $a, array $b) use ($mode): int {
        if ($mode === 'luxury') {
            return ((float) ($b['price'] ?? 0)) <=> ((float) ($a['price'] ?? 0));
        }

        if ($mode === 'premium') {
            return ((int) ($b['value_score'] ?? 0) <=> (int) ($a['value_score'] ?? 0))
                ?: ((float) ($a['price'] ?? 0) <=> (float) ($b['price'] ?? 0));
        }

        return ((float) ($a['price'] ?? 0)) <=> ((float) ($b['price'] ?? 0));
    });

    return $products[0];
}

function setupItemsFromSlots(array $slotProducts, array $slots, int $count, string $mode): array
{
    $items = [];

    foreach ($slots as $slot) {
        $item = pickSetupItem($slotProducts, $slot, $mode);
        if ($item !== null) {
            $items[] = $item;
        }

        if (count($items) >= $count) {
            break;
        }
    }

    return uniqueSetupItems($items);
}

function trimSetupToBudget(array $items, float $budget, int $minimumItems): array
{
    if ($budget <= 0 || setupTotal($items) <= $budget || count($items) <= $minimumItems) {
        return $items;
    }

    usort($items, static function (array $a, array $b): int {
        return ((float) ($b['price'] ?? 0)) <=> ((float) ($a['price'] ?? 0));
    });

    while (count($items) > $minimumItems && setupTotal($items) > $budget) {
        array_shift($items);
    }

    usort($items, static function (array $a, array $b): int {
        return ((float) ($a['price'] ?? 0)) <=> ((float) ($b['price'] ?? 0));
    });

    return $items;
}

$input = getJsonInput();
$occasion = sanitizeText($input['occasion'] ?? 'birthday');
$recipient = sanitizeText($input['recipient'] ?? 'mother');
$budget = isset($input['budget']) && is_numeric($input['budget']) ? (float) $input['budget'] : 15000.0;
$city = sanitizeText($input['city'] ?? 'Colombo');
$mood = sanitizeText($input['mood'] ?? 'emotional');

$budget = $budget > 0 ? $budget : 15000.0;
$context = compact('occasion', 'recipient', 'budget', 'city', 'mood');

try {
    $kapruka = new Kapruka();
    $slots = setupOccasionPlan($occasion);
    $slotProducts = [];
    $allItems = [];

    foreach ($slots as $slot) {
        foreach (setupSearchAliases($slot) as $query) {
            $results = $kapruka->searchProducts($query, $budget, null);
            if ($results === []) {
                continue;
            }

            usort($results, static function (array $a, array $b): int {
                return ((float) ($a['price'] ?? 0)) <=> ((float) ($b['price'] ?? 0));
            });

            $slotProducts[$slot] = array_map(static function (array $product) use ($context, $slot): array {
                return setupProductForApi($product, $context, $slot);
            }, array_slice($results, 0, 3));

            $allItems = array_merge($allItems, $slotProducts[$slot]);
            break;
        }
    }

    $allItems = uniqueSetupItems($allItems);
    usort($allItems, static function (array $a, array $b): int {
        return ((float) ($a['price'] ?? 0)) <=> ((float) ($b['price'] ?? 0));
    });

    if (count($allItems) < 2) {
        jsonResponse([
            'success' => true,
            'bundles' => [],
            'message' => 'No live Kapruka setup products found.',
        ]);
    }

    $essentialItems = setupItemsFromSlots($slotProducts, $slots, 3, 'essential');
    $premiumItems = setupItemsFromSlots($slotProducts, $slots, 5, 'premium');
    $premiumItems = trimSetupToBudget($premiumItems, $budget, min(3, count($premiumItems)));

    $luxuryItems = $premiumItems;
    $upgradePool = $allItems;
    usort($upgradePool, static function (array $a, array $b): int {
        return ((int) ($b['value_score'] ?? 0) <=> (int) ($a['value_score'] ?? 0))
            ?: ((float) ($b['price'] ?? 0) <=> (float) ($a['price'] ?? 0));
    });

    foreach ($upgradePool as $item) {
        if (count($luxuryItems) >= 7) {
            break;
        }

        if (setupTotal($luxuryItems) + (float) ($item['price'] ?? 0) > $budget) {
            continue;
        }

        $luxuryItems[] = $item;
        $luxuryItems = uniqueSetupItems($luxuryItems);
    }

    $titleOccasion = ucwords($occasion !== '' ? $occasion : 'Gift');
    $bundles = [
        setupBundle('Essential ' . $titleOccasion . ' Setup', $essentialItems, $occasion, $recipient, $mood, 2),
        setupBundle('Premium ' . $titleOccasion . ' Setup', $premiumItems, $occasion, $recipient, $mood, 6),
        setupBundle('Luxury ' . $titleOccasion . ' Setup', $luxuryItems, $occasion, $recipient, $mood, 8),
    ];

    $bundles = array_values(array_filter($bundles, static function (array $bundle): bool {
        return count($bundle['items'] ?? []) >= 2;
    }));

    jsonResponse([
        'success' => true,
        'bundles' => $bundles,
        'message' => $bundles === []
            ? 'No live Kapruka setup products found.'
            : 'Maya built live Kapruka setup options for you.',
    ]);
} catch (Throwable $error) {
    logMessage('kapruka.log', 'Build setup failed', [
        'error' => $error->getMessage(),
        'occasion' => $occasion,
    ]);

    jsonResponse([
        'success' => true,
        'bundles' => [],
        'message' => 'No live Kapruka setup products found.',
    ]);
}
