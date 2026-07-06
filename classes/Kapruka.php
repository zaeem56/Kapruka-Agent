<?php
declare(strict_types=1);

require_once dirname(__DIR__) . '/api/config.php';

class Kapruka
{
    private string $productSearchTool = 'kapruka_search_products';
    private string $productDetailsTool = 'kapruka_get_product';
    private string $deliveryTool = 'kapruka_check_delivery';
    private string $orderTool = 'kapruka_create_order';
    private string $trackingTool = 'kapruka_track_order';

    private string $endpoint;

    public function __construct(?string $endpoint = null)
    {
        $this->endpoint = $endpoint ?: KAPRUKA_MCP_URL;
    }

    private function request($methodName, $arguments = []): array
    {
        $usedCachedSession = false;

        try {
            $sessionId = isset($_SESSION['kapruka_mcp_session_id'])
                ? sanitizeText((string) $_SESSION['kapruka_mcp_session_id'])
                : '';

            if ($sessionId !== '') {
                $usedCachedSession = true;
            } else {
                $sessionId = $this->initializeMcpSession();
                $_SESSION['kapruka_mcp_session_id'] = $sessionId;
                $this->sendInitializedNotification($sessionId);
            }
        } catch (Throwable $error) {
            logMessage('kapruka.log', 'Kapruka MCP initialization failed', [
                'tool' => (string) $methodName,
                'error' => $error->getMessage(),
            ]);

            return [];
        }

        $payload = [
            'jsonrpc' => '2.0',
            'id' => uniqid('kapruka_', true),
            'method' => 'tools/call',
            'params' => [
                'name' => (string) $methodName,
                'arguments' => is_array($arguments) ? $arguments : [],
            ],
        ];

        try {
            return $this->postJsonRpc($payload, [
                'MCP-Protocol-Version: 2024-11-05',
                'mcp-session-id: ' . $sessionId,
            ]);
        } catch (Throwable $error) {
            if ($usedCachedSession) {
                unset($_SESSION['kapruka_mcp_session_id']);

                try {
                    $sessionId = $this->initializeMcpSession();
                    $_SESSION['kapruka_mcp_session_id'] = $sessionId;
                    $this->sendInitializedNotification($sessionId);

                    return $this->postJsonRpc($payload, [
                        'MCP-Protocol-Version: 2024-11-05',
                        'mcp-session-id: ' . $sessionId,
                    ]);
                } catch (Throwable $retryError) {
                    $error = $retryError;
                }
            }

            logMessage('kapruka.log', 'Kapruka MCP request failed', [
                'tool' => (string) $methodName,
                'error' => $error->getMessage(),
            ]);

            return [];
        }
    }

    private function initializeMcpSession(): string
    {
        $headers = [];
        $payload = [
            'jsonrpc' => '2.0',
            'id' => uniqid('kapruka_init_', true),
            'method' => 'initialize',
            'params' => [
                'protocolVersion' => '2024-11-05',
                'capabilities' => new stdClass(),
                'clientInfo' => [
                    'name' => 'kapruka-gift-genie',
                    'version' => '1.0.0',
                ],
            ],
        ];

        $this->postJsonRpc($payload, [], $headers);
        $sessionId = $headers['mcp-session-id'] ?? '';
        if ($sessionId === '') {
            throw new RuntimeException('MCP session id was not returned.');
        }

        return $sessionId;
    }

    private function sendInitializedNotification(string $sessionId): void
    {
        $responseHeaders = [];
        $payload = [
            'jsonrpc' => '2.0',
            'method' => 'notifications/initialized',
            'params' => new stdClass(),
        ];

        $this->postJsonRpc($payload, [
            'MCP-Protocol-Version: 2024-11-05',
            'mcp-session-id: ' . $sessionId,
        ], $responseHeaders, true);
    }

    private function postJsonRpc(array $payload, array $extraHeaders = [], array &$responseHeaders = [], bool $allowEmptyResponse = false): array
    {
        $responseHeaders = [];
        $ch = curl_init($this->endpoint);
        if ($ch === false) {
            throw new RuntimeException('Unable to initialize cURL.');
        }

        $headers = array_merge([
            'Content-Type: application/json',
            'Accept: application/json, text/event-stream',
        ], $extraHeaders);

        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_POST => true,
            CURLOPT_HTTPHEADER => $headers,
            CURLOPT_POSTFIELDS => json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
            CURLOPT_CONNECTTIMEOUT => 10,
            CURLOPT_TIMEOUT => 30,
            CURLOPT_HEADERFUNCTION => static function ($curl, string $line) use (&$responseHeaders): int {
                $length = strlen($line);
                $parts = explode(':', $line, 2);
                if (count($parts) === 2) {
                    $responseHeaders[strtolower(trim($parts[0]))] = trim($parts[1]);
                }

                return $length;
            },
        ]);

        $rawResponse = curl_exec($ch);
        $curlError = curl_error($ch);
        $httpCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        if ($rawResponse === false || $curlError !== '') {
            throw new RuntimeException('Kapruka MCP cURL error: ' . $curlError);
        }

        if ($httpCode < 200 || $httpCode >= 300) {
            throw new RuntimeException('Kapruka MCP HTTP error: ' . $httpCode);
        }

        if (trim((string) $rawResponse) === '' && $allowEmptyResponse) {
            return [];
        }

        $decoded = $this->decodeMcpResponse((string) $rawResponse);
        if (isset($decoded['error'])) {
            $message = is_array($decoded['error'])
                ? ($decoded['error']['message'] ?? 'Unknown MCP error')
                : (string) $decoded['error'];
            throw new RuntimeException('Kapruka MCP error: ' . $message);
        }

        return $decoded;
    }

    private function decodeMcpResponse(string $rawResponse): array
    {
        $trimmed = trim($rawResponse);
        if (str_starts_with($trimmed, 'event:') || str_contains($trimmed, "\ndata:")) {
            foreach (preg_split('/\R/', $trimmed) ?: [] as $line) {
                if (str_starts_with($line, 'data:')) {
                    $json = trim(substr($line, 5));
                    $decoded = json_decode($json, true);
                    if (is_array($decoded)) {
                        return $decoded;
                    }
                }
            }
        }

        $decoded = json_decode($trimmed, true);
        if (!is_array($decoded)) {
            throw new RuntimeException('Kapruka MCP returned invalid JSON.');
        }

        return $decoded;
    }

    public function searchProducts($query, $budget = null, $category = null, int $limit = 48, $cursor = null): array
    {
        $query = sanitizeText($query);
        $category = $category !== null ? sanitizeText($category) : null;
        $limit = max(1, min(50, $limit));
        $cursor = $cursor !== null ? sanitizeText((string) $cursor) : null;

        if ($query === '') {
            return [];
        }

        $arguments = [
            'params' => [
                'q' => $query,
                'limit' => $limit,
                'cursor' => $cursor ?: null,
                'currency' => 'LKR',
                'in_stock_only' => true,
                'response_format' => 'json',
            ],
        ];

        if ($category !== null && $category !== '') {
            $arguments['params']['category'] = $category;
        }

        if ($budget !== null && is_numeric($budget)) {
            $arguments['params']['max_price'] = (float) $budget;
        }

        $raw = $this->request($this->productSearchTool, $arguments);
        $products = $this->normalizeProducts($raw);

        if ($budget !== null && is_numeric($budget)) {
            $maxPrice = (float) $budget;
            $products = array_values(array_filter($products, static function (array $product) use ($maxPrice): bool {
                return (float) ($product['price'] ?? 0) <= $maxPrice;
            }));
        }

        return array_slice($products, 0, $limit);
    }

    public function searchProductsPage($query, $budget = null, $category = null, int $limit = 48, $cursor = null): array
    {
        $query = sanitizeText($query);
        $category = $category !== null ? sanitizeText($category) : null;
        $limit = max(1, min(50, $limit));
        $cursor = $cursor !== null ? sanitizeText((string) $cursor) : null;

        if ($query === '') {
            return [
                'products' => [],
                'next_cursor' => null,
                'applied_filters' => [],
            ];
        }

        $arguments = [
            'params' => [
                'q' => $query,
                'limit' => $limit,
                'cursor' => $cursor ?: null,
                'currency' => 'LKR',
                'in_stock_only' => true,
                'response_format' => 'json',
            ],
        ];

        if ($category !== null && $category !== '') {
            $arguments['params']['category'] = $category;
        }

        if ($budget !== null && is_numeric($budget)) {
            $arguments['params']['max_price'] = (float) $budget;
        }

        $raw = $this->request($this->productSearchTool, $arguments);
        $result = $this->extractMcpResult($raw);
        $products = $this->normalizeProducts($raw);

        if ($budget !== null && is_numeric($budget)) {
            $maxPrice = (float) $budget;
            $products = array_values(array_filter($products, static function (array $product) use ($maxPrice): bool {
                return (float) ($product['price'] ?? 0) <= $maxPrice;
            }));
        }

        return [
            'products' => array_slice($products, 0, $limit),
            'next_cursor' => is_array($result) ? ($result['next_cursor'] ?? null) : null,
            'applied_filters' => is_array($result) ? ($result['applied_filters'] ?? []) : [],
        ];
    }

    public function getProductDetails($productId): array
    {
        $productId = sanitizeText($productId);
        if ($productId === '') {
            return [];
        }

        $raw = $this->request($this->productDetailsTool, [
            'params' => [
                'product_id' => $productId,
                'currency' => 'LKR',
                'response_format' => 'json',
            ],
        ]);

        $result = $this->extractMcpResult($raw);
        if (!is_array($result)) {
            return [];
        }

        $products = $this->normalizeProducts([$result]);
        return $products[0] ?? $result;
    }

    public function checkDelivery($items, $city, $address, $date): array
    {
        $arguments = [
            'params' => [
                'city' => sanitizeText($city),
                'delivery_date' => $this->normalizeDeliveryDate(sanitizeText($date)),
                'response_format' => 'json',
            ],
        ];

        if (is_array($items) && isset($items[0]['id'])) {
            $arguments['params']['product_id'] = sanitizeText($items[0]['id']);
        }

        $raw = $this->request($this->deliveryTool, $arguments);
        $result = $this->extractMcpResult($raw);

        return is_array($result) ? $result : [
            'available' => false,
            'message' => 'Delivery availability could not be checked right now.',
        ];
    }

    public function createOrder($cart, $deliveryDetails): array
    {
        $raw = $this->request($this->orderTool, $this->buildOrderArguments($cart, $deliveryDetails));

        $result = $this->extractMcpResult($raw);

        return is_array($result) ? $result : [
            'success' => false,
            'message' => 'Order could not be created right now.',
        ];
    }

    public function trackOrder($orderId): array
    {
        $orderId = sanitizeText($orderId);
        if ($orderId === '') {
            return [];
        }

        $raw = $this->request($this->trackingTool, [
            'params' => [
                'order_number' => $orderId,
                'response_format' => 'json',
            ],
        ]);

        $result = $this->extractMcpResult($raw);
        return is_array($result) ? $result : [];
    }

    private function normalizeDeliveryDate(string $date): string
    {
        $lower = strtolower($date);
        $timezone = new DateTimeZone('Asia/Colombo');

        if ($lower === '' || $lower === 'today') {
            return (new DateTimeImmutable('today', $timezone))->format('Y-m-d');
        }

        if ($lower === 'tomorrow') {
            return (new DateTimeImmutable('tomorrow', $timezone))->format('Y-m-d');
        }

        try {
            return (new DateTimeImmutable($date, $timezone))->format('Y-m-d');
        } catch (Throwable) {
            return (new DateTimeImmutable('tomorrow', $timezone))->format('Y-m-d');
        }
    }

    private function buildOrderArguments($cart, $deliveryDetails): array
    {
        $items = [];
        foreach (is_array($cart) ? $cart : [] as $item) {
            if (!is_array($item)) {
                continue;
            }

            $productId = sanitizeText($item['id'] ?? $item['product_id'] ?? '');
            if ($productId === '') {
                continue;
            }

            $items[] = [
                'product_id' => $productId,
                'quantity' => max(1, (int) ($item['quantity'] ?? $item['qty'] ?? 1)),
            ];
        }

        $delivery = is_array($deliveryDetails) ? $deliveryDetails : [];
        $recipientName = sanitizeText($delivery['recipient_name'] ?? $delivery['name'] ?? 'Kapruka Customer');
        $phone = sanitizeText($delivery['phone'] ?? '');

        return [
            'params' => [
                'cart' => $items,
                'recipient' => [
                    'name' => $recipientName,
                    'phone' => $phone,
                ],
                'delivery' => [
                    'address' => sanitizeText($delivery['address'] ?? ''),
                    'city' => sanitizeText($delivery['city'] ?? ''),
                    'location_type' => 'house',
                    'date' => $this->normalizeDeliveryDate(sanitizeText($delivery['date'] ?? 'tomorrow')),
                    'instructions' => sanitizeText($delivery['instructions'] ?? ''),
                ],
                'sender' => [
                    'name' => sanitizeText($delivery['sender_name'] ?? 'Kapruka Gift Genie'),
                    'anonymous' => false,
                ],
                'gift_message' => sanitizeText($delivery['gift_message'] ?? ''),
                'currency' => 'LKR',
                'response_format' => 'json',
            ],
        ];
    }

    public function normalizeProducts($raw): array
    {
        $result = $this->extractMcpResult($raw);
        $items = $this->findProductList($result);
        $products = [];

        foreach ($items as $item) {
            if (!is_array($item)) {
                continue;
            }

            $id = $item['id']
                ?? $item['product_id']
                ?? $item['sku']
                ?? $item['code']
                ?? $item['url']
                ?? '';

            $name = $item['name']
                ?? $item['title']
                ?? $item['product_name']
                ?? '';

            $price = $this->extractPrice(
                $item['price']
                ?? $item['sale_price']
                ?? $item['amount']
                ?? $item['price_lkr']
                ?? 0
            );

            $image = $item['image']
                ?? $item['image_url']
                ?? $item['thumbnail']
                ?? $item['photo']
                ?? '';

            $url = $item['url']
                ?? $item['product_url']
                ?? $item['link']
                ?? '';

            $category = $item['category'] ?? $item['type'] ?? '';
            if (is_array($category)) {
                $category = $category['name'] ?? $category['slug'] ?? $category['id'] ?? '';
            }

            $description = $item['description']
                ?? $item['short_description']
                ?? $item['summary']
                ?? '';

            $products[] = [
                'id' => sanitizeText($id),
                'name' => sanitizeText($name),
                'price' => $price,
                'currency' => sanitizeText($item['currency'] ?? 'LKR') ?: 'LKR',
                'image' => sanitizeText($image),
                'url' => sanitizeText($url),
                'rating' => $this->extractRating($item),
                'review_count' => $this->extractReviewCount($item),
                'category' => sanitizeText($category),
                'description' => sanitizeText($description),
                'source' => 'kapruka',
            ];
        }

        return array_values(array_filter($products, static function (array $product): bool {
            return $product['name'] !== '' || $product['id'] !== '';
        }));
    }

    public function enrichProductsWithPublicRatings(array $products, int $limit = 12): array
    {
        $limit = max(1, min(24, $limit));
        $pending = [];

        foreach ($products as $index => $product) {
            if ($index >= $limit || !is_array($product)) {
                continue;
            }

            if (isset($product['rating']) && is_numeric($product['rating'])) {
                continue;
            }

            $url = sanitizeText($product['url'] ?? '');
            if ($url === '' || !str_starts_with($url, 'https://www.kapruka.com/')) {
                continue;
            }

            $id = sanitizeText($product['id'] ?? md5($url));
            $cached = $this->getCachedPublicRating($id);
            if ($cached !== null) {
                $products[$index]['rating'] = $cached['rating'];
                $products[$index]['review_count'] = $cached['review_count'] ?? null;
                continue;
            }

            $pending[] = [
                'index' => $index,
                'id' => $id,
                'url' => $url,
            ];
        }

        if ($pending === []) {
            return $products;
        }

        foreach ($this->fetchPublicRatings($pending) as $index => $ratingData) {
            if (!isset($products[$index]) || $ratingData === null) {
                continue;
            }

            $products[$index]['rating'] = $ratingData['rating'];
            $products[$index]['review_count'] = $ratingData['review_count'] ?? null;
            $this->cachePublicRating(sanitizeText($products[$index]['id'] ?? md5((string) ($products[$index]['url'] ?? ''))), $ratingData);
        }

        return $products;
    }

    public function extractPrice($value): float
    {
        if (is_int($value) || is_float($value)) {
            return max(0, (float) $value);
        }

        if (is_array($value)) {
            $value = $value['amount'] ?? $value['value'] ?? $value['price'] ?? 0;
        }

        $priceText = preg_replace('/[^0-9.]/', '', (string) $value);
        if ($priceText === null || $priceText === '') {
            return 0.0;
        }

        return max(0, (float) $priceText);
    }

    private function extractRating(array $item): ?float
    {
        $candidates = [
            $item['rating'] ?? null,
            $item['average_rating'] ?? null,
            $item['avg_rating'] ?? null,
            $item['rating_average'] ?? null,
            $item['review_rating'] ?? null,
            $item['reviews_average'] ?? null,
            $item['star_rating'] ?? null,
            $item['stars'] ?? null,
            $item['ratingValue'] ?? null,
        ];

        foreach (['aggregateRating', 'aggregate_rating', 'rating', 'reviews', 'review'] as $nestedKey) {
            if (!isset($item[$nestedKey]) || !is_array($item[$nestedKey])) {
                continue;
            }

            $nested = $item[$nestedKey];
            $candidates[] = $nested['ratingValue'] ?? null;
            $candidates[] = $nested['rating_value'] ?? null;
            $candidates[] = $nested['average'] ?? null;
            $candidates[] = $nested['average_rating'] ?? null;
            $candidates[] = $nested['rating'] ?? null;
            $candidates[] = $nested['value'] ?? null;
        }

        foreach ($candidates as $candidate) {
            $rating = $this->parseRatingValue($candidate);
            if ($rating !== null) {
                return $rating;
            }
        }

        return null;
    }

    private function extractReviewCount(array $item): ?int
    {
        $candidates = [
            $item['review_count'] ?? null,
            $item['reviews_count'] ?? null,
            $item['rating_count'] ?? null,
            $item['reviewCount'] ?? null,
            $item['ratingCount'] ?? null,
        ];

        foreach (['aggregateRating', 'aggregate_rating', 'rating', 'reviews', 'review'] as $nestedKey) {
            if (!isset($item[$nestedKey]) || !is_array($item[$nestedKey])) {
                continue;
            }

            $nested = $item[$nestedKey];
            $candidates[] = $nested['reviewCount'] ?? null;
            $candidates[] = $nested['review_count'] ?? null;
            $candidates[] = $nested['ratingCount'] ?? null;
            $candidates[] = $nested['rating_count'] ?? null;
            $candidates[] = $nested['count'] ?? null;
        }

        foreach ($candidates as $candidate) {
            if (is_int($candidate) || is_float($candidate) || (is_string($candidate) && is_numeric(trim($candidate)))) {
                $count = (int) $candidate;
                return $count >= 0 ? $count : null;
            }
        }

        return null;
    }

    private function parseRatingValue($value): ?float
    {
        if (is_array($value)) {
            foreach (['ratingValue', 'rating_value', 'average_rating', 'average', 'rating', 'value'] as $key) {
                if (array_key_exists($key, $value)) {
                    $rating = $this->parseRatingValue($value[$key]);
                    if ($rating !== null) {
                        return $rating;
                    }
                }
            }

            return null;
        }

        if (is_int($value) || is_float($value) || (is_string($value) && is_numeric(trim($value)))) {
            $rating = (float) $value;
            return ($rating >= 0 && $rating <= 5) ? round($rating, 2) : null;
        }

        if (is_string($value) && preg_match('/\b([0-5](?:\.\d+)?)\b/', $value, $matches) === 1) {
            $rating = (float) $matches[1];
            return ($rating >= 0 && $rating <= 5) ? round($rating, 2) : null;
        }

        return null;
    }

    private function publicRatingCachePath(string $productId): string
    {
        $safeId = preg_replace('/[^a-zA-Z0-9_-]/', '_', $productId) ?: md5($productId);
        return dirname(__DIR__) . '/storage/cache/ratings/' . $safeId . '.json';
    }

    private function getCachedPublicRating(string $productId): ?array
    {
        $path = $this->publicRatingCachePath($productId);
        if (!is_file($path) || (time() - filemtime($path)) > 604800) {
            return null;
        }

        $decoded = json_decode((string) file_get_contents($path), true);
        if (!is_array($decoded) || !isset($decoded['rating']) || !is_numeric($decoded['rating'])) {
            return null;
        }

        return [
            'rating' => round((float) $decoded['rating'], 2),
            'review_count' => isset($decoded['review_count']) && is_numeric($decoded['review_count'])
                ? (int) $decoded['review_count']
                : null,
        ];
    }

    private function cachePublicRating(string $productId, array $ratingData): void
    {
        if (!isset($ratingData['rating']) || !is_numeric($ratingData['rating'])) {
            return;
        }

        $dir = dirname($this->publicRatingCachePath($productId));
        if (!is_dir($dir)) {
            mkdir($dir, 0775, true);
        }

        file_put_contents($this->publicRatingCachePath($productId), json_encode([
            'rating' => round((float) $ratingData['rating'], 2),
            'review_count' => isset($ratingData['review_count']) && is_numeric($ratingData['review_count'])
                ? (int) $ratingData['review_count']
                : null,
            'cached_at' => date(DATE_ATOM),
        ], JSON_UNESCAPED_SLASHES));
    }

    private function fetchPublicRatings(array $pending): array
    {
        if (!function_exists('curl_multi_init')) {
            return $this->fetchPublicRatingsSequentially($pending);
        }

        $multi = curl_multi_init();
        if ($multi === false) {
            return $this->fetchPublicRatingsSequentially($pending);
        }

        $handles = [];
        foreach ($pending as $item) {
            $ch = curl_init($item['url']);
            if ($ch === false) {
                continue;
            }

            curl_setopt_array($ch, [
                CURLOPT_RETURNTRANSFER => true,
                CURLOPT_FOLLOWLOCATION => true,
                CURLOPT_CONNECTTIMEOUT => 2,
                CURLOPT_TIMEOUT => 6,
                CURLOPT_USERAGENT => 'KaprukaGiftGenie/1.0 (+rating-enrichment)',
                CURLOPT_SSL_VERIFYPEER => true,
            ]);

            curl_multi_add_handle($multi, $ch);
            $handles[(int) $ch] = [
                'handle' => $ch,
                'index' => (int) $item['index'],
            ];
        }

        do {
            $status = curl_multi_exec($multi, $active);
            if ($active) {
                curl_multi_select($multi, 1.0);
            }
        } while ($active && $status === CURLM_OK);

        $ratings = [];
        foreach ($handles as $handleData) {
            $ch = $handleData['handle'];
            $html = curl_multi_getcontent($ch);
            $httpCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);

            if ($httpCode >= 200 && $httpCode < 300 && is_string($html) && $html !== '') {
                $ratings[$handleData['index']] = $this->extractPublicProductRating($html);
            }

            curl_multi_remove_handle($multi, $ch);
            curl_close($ch);
        }

        curl_multi_close($multi);
        return $ratings;
    }

    private function fetchPublicRatingsSequentially(array $pending): array
    {
        $ratings = [];
        foreach ($pending as $item) {
            $ch = curl_init($item['url']);
            if ($ch === false) {
                continue;
            }

            curl_setopt_array($ch, [
                CURLOPT_RETURNTRANSFER => true,
                CURLOPT_FOLLOWLOCATION => true,
                CURLOPT_CONNECTTIMEOUT => 2,
                CURLOPT_TIMEOUT => 6,
                CURLOPT_USERAGENT => 'KaprukaGiftGenie/1.0 (+rating-enrichment)',
                CURLOPT_SSL_VERIFYPEER => true,
            ]);

            $html = curl_exec($ch);
            $httpCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
            curl_close($ch);

            if ($httpCode >= 200 && $httpCode < 300 && is_string($html) && $html !== '') {
                $ratings[(int) $item['index']] = $this->extractPublicProductRating($html);
            }
        }

        return $ratings;
    }

    private function extractPublicProductRating(string $html): ?array
    {
        $matchCount = preg_match_all('/<script[^>]+type=["\']application\/ld\+json["\'][^>]*>(.*?)<\/script>/is', $html, $matches);
        if ($matchCount === false || $matchCount < 1) {
            return null;
        }

        foreach ($matches[1] as $script) {
            $json = html_entity_decode(trim($script), ENT_QUOTES | ENT_HTML5, 'UTF-8');
            $decoded = json_decode($json, true);
            if (!is_array($decoded)) {
                continue;
            }

            $ratingData = $this->findProductRatingInStructuredData($decoded);
            if ($ratingData !== null) {
                return $ratingData;
            }
        }

        return null;
    }

    private function findProductRatingInStructuredData(array $data): ?array
    {
        $type = $data['@type'] ?? null;
        $types = is_array($type) ? $type : [$type];
        $isProduct = in_array('Product', $types, true);

        if ($isProduct && isset($data['aggregateRating']) && is_array($data['aggregateRating'])) {
            $rating = $this->parseRatingValue($data['aggregateRating']);
            if ($rating !== null) {
                return [
                    'rating' => $rating,
                    'review_count' => $this->extractReviewCount(['aggregateRating' => $data['aggregateRating']]),
                ];
            }
        }

        foreach (['@graph', 'mainEntity', 'itemListElement'] as $key) {
            if (!isset($data[$key]) || !is_array($data[$key])) {
                continue;
            }

            $items = array_keys($data[$key]) === range(0, count($data[$key]) - 1)
                ? $data[$key]
                : [$data[$key]];

            foreach ($items as $item) {
                if (!is_array($item)) {
                    continue;
                }

                $ratingData = $this->findProductRatingInStructuredData($item);
                if ($ratingData !== null) {
                    return $ratingData;
                }
            }
        }

        return null;
    }

    private function extractMcpResult($raw)
    {
        if (!is_array($raw)) {
            return [];
        }

        $result = $raw['result'] ?? $raw;

        if (isset($result['content']) && is_array($result['content'])) {
            foreach ($result['content'] as $contentItem) {
                if (!is_array($contentItem)) {
                    continue;
                }

                if (isset($contentItem['json']) && is_array($contentItem['json'])) {
                    return $contentItem['json'];
                }

                if (isset($contentItem['text']) && is_string($contentItem['text'])) {
                    $decoded = json_decode($contentItem['text'], true);
                    if (is_array($decoded)) {
                        return $decoded;
                    }
                }
            }
        }

        return $result;
    }

    private function findProductList($raw): array
    {
        if (!is_array($raw)) {
            return [];
        }

        if ($this->isListOfArrays($raw)) {
            return $raw;
        }

        foreach (['products', 'items', 'results', 'data'] as $key) {
            if (!isset($raw[$key]) || !is_array($raw[$key])) {
                continue;
            }

            if ($this->isListOfArrays($raw[$key])) {
                return $raw[$key];
            }

            $nested = $this->findProductList($raw[$key]);
            if ($nested !== []) {
                return $nested;
            }
        }

        if (isset($raw['id']) || isset($raw['product_id']) || isset($raw['name']) || isset($raw['title'])) {
            return [$raw];
        }

        return [];
    }

    private function isListOfArrays(array $value): bool
    {
        if ($value === [] || array_keys($value) !== range(0, count($value) - 1)) {
            return false;
        }

        foreach ($value as $item) {
            if (!is_array($item)) {
                return false;
            }
        }

        return true;
    }
}
