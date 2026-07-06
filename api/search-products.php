<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';
require_once dirname(__DIR__) . '/classes/Kapruka.php';
require_once dirname(__DIR__) . '/classes/ValueScore.php';

function searchLower(string $value): string
{
    return function_exists('mb_strtolower')
        ? mb_strtolower($value, 'UTF-8')
        : strtolower($value);
}

function containsText(string $haystack, string $needle): bool
{
    $needle = trim($needle);
    if ($needle === '') {
        return false;
    }

    return str_contains(searchLower($haystack), searchLower($needle));
}

function productText(array $product): string
{
    return implode(' ', [
        $product['name'] ?? '',
        $product['category'] ?? '',
        $product['description'] ?? '',
    ]);
}

function calculateValueScore(array $product, ?float $budget, string $category, string $occasion): int
{
    $score = 0;
    $price = (float) ($product['price'] ?? 0);
    $text = productText($product);

    if ($budget !== null && $budget > 0) {
        if ($price > 0 && $price <= $budget) {
            $priceRatio = $price / $budget;
            $score += $priceRatio <= 0.85 ? 30 : 24;
        } elseif ($price > 0 && $price <= ($budget * 1.1)) {
            $score += 15;
        }
    } elseif ($price > 0) {
        $score += 22;
    }

    if ($category !== '' && containsText($text, $category)) {
        $score += 20;
    } elseif ($category !== '') {
        $score += 8;
    } else {
        $score += 14;
    }

    if ($occasion !== '' && containsText($text, $occasion)) {
        $score += 20;
    } elseif ($occasion !== '') {
        $giftFriendlyCategories = ['cake', 'flower', 'bouquet', 'hamper', 'gift', 'chocolate', 'jewellery', 'jewelry'];
        foreach ($giftFriendlyCategories as $keyword) {
            if (containsText($text, $keyword)) {
                $score += 15;
                break;
            }
        }
    } else {
        $score += 12;
    }

    $rating = $product['rating'] ?? null;
    if (is_numeric($rating)) {
        $ratingValue = (float) $rating;
        $score += (int) min(15, max(0, round(($ratingValue / 5) * 15)));
    } else {
        $score += 9;
    }

    $score += 15;

    return min(100, max(0, $score));
}

function recommendationReason(array $product, ?float $budget, string $category, string $occasion, string $recipient, string $city): string
{
    $parts = [];

    if ($occasion !== '') {
        $parts[] = 'Great ' . $occasion . ' choice';
    } else {
        $parts[] = 'Thoughtful Kapruka pick';
    }

    if ($recipient !== '') {
        $parts[] = 'for ' . $recipient;
    }

    if ($budget !== null && (float) ($product['price'] ?? 0) <= $budget) {
        $parts[] = 'under your budget';
    }

    if ($city !== '') {
        $parts[] = 'with delivery confidence for ' . $city;
    }

    return ucfirst(implode(' ', $parts)) . '.';
}

function normalizeProductForApi(array $product, array $valueData): array
{
    $rating = $product['rating'] ?? null;

    return [
        'id' => sanitizeText($product['id'] ?? ''),
        'name' => sanitizeText($product['name'] ?? ''),
        'price' => (float) ($product['price'] ?? 0),
        'currency' => sanitizeText($product['currency'] ?? 'LKR') ?: 'LKR',
        'image' => sanitizeText($product['image'] ?? ''),
        'url' => sanitizeText($product['url'] ?? ''),
        'rating' => is_numeric($rating) ? round((float) $rating, 2) : null,
        'review_count' => isset($product['review_count']) && is_numeric($product['review_count']) ? (int) $product['review_count'] : null,
        'category' => sanitizeText($product['category'] ?? ''),
        'description' => sanitizeText($product['description'] ?? ''),
        'value_score' => (int) ($valueData['score'] ?? 0),
        'value_label' => sanitizeText($valueData['label'] ?? ''),
        'reason' => sanitizeText($valueData['reason'] ?? ''),
        'safe_badge' => 'Verified Safe',
        'source' => 'kapruka',
    ];
}

function productIdentity(array $product): string
{
    foreach (['id', 'url', 'name'] as $field) {
        $value = sanitizeText($product[$field] ?? '');
        if ($value !== '') {
            return searchLower($field . ':' . $value);
        }
    }

    return uniqid('product_', true);
}

function enrichProductForSearch(array $product, ?float $budget, string $category, string $occasion, string $recipient, string $city): array
{
    $valueData = ValueScore::calculate($product, [
        'budget' => $budget,
        'category' => $category,
        'occasion' => $occasion,
        'recipient' => $recipient,
        'city' => $city,
    ]);

    return normalizeProductForApi($product, $valueData);
}

function liveSearchQueries(string $query, string $category): array
{
    $queries = [$query];

    if ($category !== '') {
        $queries[] = $category;
    }

    $lower = searchLower($query . ' ' . $category);
    $keywordMap = [
        'cake' => ['cake', 'cakes'],
        'flower' => ['flower', 'flowers', 'bouquet', 'rose', 'roses'],
        'chocolate' => ['chocolate', 'chocolates'],
        'hamper' => ['hamper', 'hampers'],
        'gift' => ['gift', 'gifts'],
        'perfume' => ['perfume'],
    ];

    foreach ($keywordMap as $searchTerm => $needles) {
        foreach ($needles as $needle) {
            if (str_contains($lower, $needle)) {
                $queries[] = $searchTerm;
                break;
            }
        }
    }

    return array_values(array_unique(array_filter($queries)));
}

function productSearchCachePath(string $key): string
{
    return dirname(__DIR__) . '/storage/cache/product_search_' . $key . '.json';
}

function getProductSearchCache(string $key, int $ttlSeconds = 600): ?array
{
    $path = productSearchCachePath($key);
    if (!is_file($path) || (time() - filemtime($path)) > $ttlSeconds) {
        return null;
    }

    $decoded = json_decode((string) file_get_contents($path), true);
    return is_array($decoded) ? $decoded : null;
}

function setProductSearchCache(string $key, array $payload): void
{
    $path = productSearchCachePath($key);
    file_put_contents($path, json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));
}

$input = getJsonInput();
$query = sanitizeText($input['query'] ?? '');

if ($query === '') {
    jsonResponse([
        'success' => false,
        'products' => [],
        'message' => 'Please type what you want to find.',
    ], 400);
}

$budget = isset($input['budget']) && is_numeric($input['budget']) ? (float) $input['budget'] : null;
$category = sanitizeText($input['category'] ?? '');
$occasion = sanitizeText($input['occasion'] ?? '');
$recipient = sanitizeText($input['recipient'] ?? '');
$city = sanitizeText($input['city'] ?? '');
$limit = isset($input['limit']) && is_numeric($input['limit']) ? (int) $input['limit'] : 12;
$offset = isset($input['offset']) && is_numeric($input['offset']) ? (int) $input['offset'] : 0;
$cursor = sanitizeText($input['cursor'] ?? '');
$limit = max(1, min(24, $limit));
$offset = max(0, $offset);
$cacheKey = sha1(json_encode([
    'version' => 'live-rating-3',
    'query' => searchLower($query),
    'budget' => $budget,
    'category' => searchLower($category),
    'occasion' => searchLower($occasion),
    'recipient' => searchLower($recipient),
    'city' => searchLower($city),
    'limit' => $limit,
    'cursor' => $cursor,
], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES));

$cachedResponse = getProductSearchCache($cacheKey);
if ($cachedResponse !== null) {
    $cachedResponse['cached'] = true;
    jsonResponse($cachedResponse);
}

try {
    $kapruka = new Kapruka();
    $products = [];
    $seen = [];
    $rawResultCount = 0;
    $nextCursor = null;

    foreach (liveSearchQueries($query, $category) as $liveQuery) {
        $categoryOptions = $category !== '' ? [$category, null] : [null];
        foreach ($categoryOptions as $categoryOption) {
            $page = $kapruka->searchProductsPage($liveQuery, $budget, $categoryOption, $limit, $cursor !== '' ? $cursor : null);
            $liveProducts = $page['products'] ?? [];
            if ($nextCursor === null && !empty($page['next_cursor'])) {
                $nextCursor = sanitizeText((string) $page['next_cursor']);
            }
            $rawResultCount += count($liveProducts);

            foreach ($liveProducts as $product) {
                if (!is_array($product)) {
                    continue;
                }

                $key = productIdentity($product);
                if (isset($seen[$key])) {
                    continue;
                }

                $seen[$key] = true;
                $products[] = $product;
            }

            if (count($products) >= $limit) {
                break 2;
            }
        }

        if (count($products) >= $limit) {
            break;
        }
    }

    if ($budget !== null) {
        $products = array_values(array_filter($products, static function (array $product) use ($budget): bool {
            return (float) ($product['price'] ?? 0) <= $budget;
        }));
    }

    $products = $kapruka->enrichProductsWithPublicRatings($products, $limit);

    $formattedProducts = [];
    foreach ($products as $product) {
        if (!is_array($product)) {
            continue;
        }

        $formattedProducts[] = enrichProductForSearch($product, $budget, $category, $occasion, $recipient, $city);
    }

    usort($formattedProducts, static function (array $a, array $b): int {
        return ($b['value_score'] <=> $a['value_score']) ?: ($a['price'] <=> $b['price']);
    });

    $formattedProducts = array_slice($formattedProducts, 0, $limit);
    $hasMore = $nextCursor !== null && $nextCursor !== '';

    if ($formattedProducts === []) {
        $emptyPayload = [
            'success' => true,
            'products' => [],
            'pagination' => [
                'limit' => $limit,
                'offset' => $offset,
                'next_offset' => $offset,
                'next_cursor' => null,
                'has_more' => false,
                'returned' => 0,
                'total_hint' => null,
            ],
            'message' => 'No live Kapruka products found.',
        ];
        setProductSearchCache($cacheKey, $emptyPayload);
        jsonResponse($emptyPayload);
    }

    $payload = [
        'success' => true,
        'products' => $formattedProducts,
        'pagination' => [
            'limit' => $limit,
            'offset' => $offset,
            'next_offset' => $offset + count($formattedProducts),
            'next_cursor' => $nextCursor,
            'has_more' => $hasMore,
            'returned' => count($formattedProducts),
            'total_hint' => $hasMore ? 'Kapruka MCP has another live page for this search.' : null,
        ],
        'message' => $hasMore
            ? 'I found more live Kapruka products. You can keep loading more.'
            : 'I found live Kapruka products that match your request. Refine the search or browse another category for more.',
    ];
    setProductSearchCache($cacheKey, $payload);
    jsonResponse($payload);
} catch (Throwable $error) {
    logMessage('kapruka.log', 'Product search endpoint failed', [
        'error' => $error->getMessage(),
        'query' => $query,
    ]);

    jsonResponse([
        'success' => true,
        'products' => [],
        'pagination' => [
            'limit' => $limit,
            'offset' => $offset,
            'next_offset' => $offset,
            'next_cursor' => null,
            'has_more' => false,
            'returned' => 0,
            'total_hint' => null,
        ],
        'message' => 'No live Kapruka products found.',
    ]);
}
