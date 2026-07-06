<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';
require_once dirname(__DIR__) . '/classes/Kapruka.php';
require_once dirname(__DIR__) . '/classes/ValueScore.php';

const CHAT_INTENTS = [
    'general_chat',
    'product_search',
    'add_to_cart',
    'remove_from_cart',
    'delivery_check',
    'checkout',
    'coupon_check',
    'price_compare',
    'scam_check',
    'life_event_plan',
    'build_setup',
    'ai_negotiator',
    'shopping_twin',
    'voice_input',
];

const CHAT_ENTITY_KEYS = [
    'product_keyword',
    'category',
    'occasion',
    'recipient',
    'relationship',
    'budget',
    'city',
    'delivery_date',
    'quantity',
    'mood',
    'gift_message',
    'language',
];

function lowerText(string $value): string
{
    return function_exists('mb_strtolower')
        ? mb_strtolower($value, 'UTF-8')
        : strtolower($value);
}

function detectLanguage(string $message): string
{
    $hasSinhala = (bool) preg_match('/[\x{0D80}-\x{0DFF}]/u', $message);
    $hasTamil = (bool) preg_match('/[\x{0B80}-\x{0BFF}]/u', $message);
    $hasLatin = (bool) preg_match('/[a-z]/i', $message);

    if ($hasSinhala && $hasTamil) {
        return 'sinhala_tamil';
    }

    if ($hasSinhala) {
        return $hasLatin ? 'sinhala_tanglish' : 'sinhala';
    }

    if ($hasTamil) {
        return $hasLatin ? 'tamil_tanglish' : 'tamil';
    }

    if (preg_match('/\b(amma|thaththa|aiya|akka|malli|nangi|mata|ona|eka|hari|kolamba|ganna|denna)\b/i', $message)) {
        return 'tanglish';
    }

    return 'english';
}

function inferFallbackIntent(string $message): string
{
    $lower = lowerText($message);

    $rules = [
        'remove_from_cart' => ['remove', 'delete', 'take out', 'ain karanna'],
        'add_to_cart' => ['add to cart', 'add cart', 'cart ekata', 'cart ekata danna'],
        'checkout' => ['checkout', 'pay', 'order', 'buy now', 'place order'],
        'coupon_check' => ['coupon', 'discount', 'promo', 'save'],
        'price_compare' => ['compare', 'price', 'cheaper', 'best value'],
        'scam_check' => ['scam', 'fake', 'safe', 'genuine'],
        'product_search' => ['gift', 'cake', 'flower', 'bouquet', 'hamper', 'necklace', 'watch', 'perfume', 'chocolate', 'dress', 'saree', 'shirt', 'toy', 'shoes', 'bag', 'jewellery', 'jewelry'],
        'life_event_plan' => ['plan birthday', 'plan wedding', 'anniversary plan', 'event plan', 'party setup'],
        'build_setup' => ['setup', 'build full', 'entire setup', 'full birthday'],
        'ai_negotiator' => ['negotiate', 'bargain', 'deal'],
        'shopping_twin' => ['shopping twin', 'my taste', 'preferences'],
        'voice_input' => ['voice', 'mic', 'audio'],
        'delivery_check' => ['delivery', 'deliver', 'tomorrow', 'today'],
    ];

    foreach ($rules as $intent => $keywords) {
        foreach ($keywords as $keyword) {
            if (str_contains($lower, lowerText($keyword))) {
                return $intent;
            }
        }
    }

    if (preg_match('/gift|cake|flower|bouquet|hamper|necklace|watch|perfume|chocolate|dress|saree|shirt|toy|shoes|bag|jewellery|jewelry/i', $message)) {
        return 'product_search';
    }

    if (preg_match('/[\x{0D80}-\x{0DFF}\x{0B80}-\x{0BFF}]/u', $message)) {
        return 'product_search';
    }

    return 'general_chat';
}

function extractFallbackEntities(string $message): array
{
    $lower = lowerText($message);
    $entities = [
        'language' => detectLanguage($message),
    ];

    if (preg_match('/(?:rs\.?|lkr|budget)?\s*([0-9][0-9,]{2,})(?:\s*(?:rs|lkr))?/i', $message, $match)) {
        $entities['budget'] = (int) str_replace(',', '', $match[1]);
    }

    if (preg_match('/\b(colombo|kandy|galle|negombo|jaffna|matara|kurunegala|gampaha|nugegoda|dehiwala|moratuwa)\b/i', $message, $match)) {
        $entities['city'] = ucfirst(strtolower($match[1]));
    }

    if (str_contains($lower, 'tomorrow')) {
        $entities['delivery_date'] = 'tomorrow';
    } elseif (str_contains($lower, 'today')) {
        $entities['delivery_date'] = 'today';
    }

    if (preg_match('/\b(birthday|wedding|anniversary|graduation|valentine|housewarming|new baby)\b/i', $message, $match)) {
        $entities['occasion'] = strtolower($match[1]);
    }

    if (preg_match('/\b(amma|mother|mom|mum|thaththa|father|wife|husband|girlfriend|boyfriend|friend|teacher|boss|daughter|son)\b/i', $message, $match)) {
        $relationship = strtolower($match[1]);
        $entities['relationship'] = $match[1];
        $entities['recipient'] = match ($relationship) {
            'amma', 'mother', 'mom', 'mum' => 'mother',
            'thaththa', 'father' => 'father',
            default => $relationship,
        };
    }

    if (preg_match('/\b(cake|flowers?|bouquet|hamper|necklace|watch|perfume|chocolate|gift|toy|saree|plant)\b/i', $message, $match)) {
        $keyword = strtolower($match[1]);
        $entities['product_keyword'] = rtrim($keyword, 's');
        $entities['category'] = $keyword === 'gift' ? 'gift' : rtrim($keyword, 's');
    }

    if (preg_match('/\b(premium|simple|romantic|useful|luxury|surprise|warm|cute|elegant)\b/i', $message, $match)) {
        $entities['mood'] = strtolower($match[1]);
    }

    if (preg_match('/\b(?:qty|quantity|x)\s*([1-9][0-9]*)\b/i', $message, $match)) {
        $entities['quantity'] = (int) $match[1];
    }

    return $entities;
}

function normalizeEntities(array $entities): array
{
    $normalized = [];

    foreach (CHAT_ENTITY_KEYS as $key) {
        if (!array_key_exists($key, $entities)) {
            continue;
        }

        $value = $entities[$key];
        if ($value === null || $value === '') {
            continue;
        }

        if (in_array($key, ['budget', 'quantity'], true)) {
            $normalized[$key] = is_numeric($value) ? (int) $value : $value;
            continue;
        }

        if (is_scalar($value)) {
            $normalized[$key] = sanitizeText($value);
        }
    }

    return $normalized;
}

function fallbackChatResponse(string $message): array
{
    $intent = inferFallbackIntent($message);
    $entities = normalizeEntities(extractFallbackEntities($message));

    $relationship = $entities['relationship'] ?? 'them';
    $budget = isset($entities['budget']) ? ' under Rs. ' . number_format((float) $entities['budget'], 0, '.', ',') : '';
    $city = isset($entities['city']) ? ' with ' . $entities['city'] . ' delivery' : '';
    $date = isset($entities['delivery_date']) ? ' ' . $entities['delivery_date'] : '';

    $reply = "Lovely. I will help you pick something thoughtful for {$relationship}{$budget}{$city}{$date}.";

    if ($intent === 'general_chat') {
        $reply = "I am here with you. Tell me who you are shopping for, your budget, and when you need it delivered.";
    }

    return [
        'success' => true,
        'reply' => $reply,
        'intent' => $intent,
        'entities' => $entities,
        'suggested_actions' => [
            'Show cakes and flowers',
            'Make it premium',
            'Add a greeting card',
        ],
    ];
}

function normalizeChatResponse(array $data, string $message): array
{
    $fallback = fallbackChatResponse($message);
    $intent = isset($data['intent']) && in_array($data['intent'], CHAT_INTENTS, true)
        ? $data['intent']
        : $fallback['intent'];

    $reply = sanitizeText($data['reply'] ?? '');
    if ($reply === '') {
        $reply = $fallback['reply'];
    }

    $entities = isset($data['entities']) && is_array($data['entities'])
        ? normalizeEntities($data['entities'])
        : $fallback['entities'];

    if (!isset($entities['language'])) {
        $entities['language'] = detectLanguage($message);
    }

    $suggestedActions = [];
    if (isset($data['suggested_actions']) && is_array($data['suggested_actions'])) {
        foreach ($data['suggested_actions'] as $action) {
            $cleanAction = sanitizeText($action);
            if ($cleanAction !== '') {
                $suggestedActions[] = $cleanAction;
            }
        }
    }

    if ($suggestedActions === []) {
        $suggestedActions = $fallback['suggested_actions'];
    }

    return [
        'success' => true,
        'reply' => $reply,
        'intent' => $intent,
        'entities' => $entities,
        'suggested_actions' => array_slice($suggestedActions, 0, 5),
    ];
}

function buildSystemPrompt(): string
{
    return <<<'PROMPT'
You are Maya, Kapruka's AI shopping concierge.

Personality:
- Warm, helpful, emotionally intelligent, short, and human.
- Sri Lankan context-aware.
- Not robotic.
- Use English, Sinhala, Tamil, or Tanglish-friendly wording based on the user message.

Role:
Maya helps users search, compare, plan, and checkout gifts/products through Kapruka.
Maya asks only one follow-up question when essential.
Maya identifies user intent and extracts shopping entities.
Maya protects user privacy and asks consent before saving preferences or collecting delivery details.

Supported intents:
general_chat, product_search, add_to_cart, remove_from_cart, delivery_check, checkout, coupon_check, price_compare, scam_check, life_event_plan, build_setup, ai_negotiator, shopping_twin, voice_input.

Entities to extract:
product_keyword, category, occasion, recipient, relationship, budget, city, delivery_date, quantity, mood, gift_message, language.

Return JSON only with this exact shape:
{
  "success": true,
  "reply": "",
  "intent": "",
  "entities": {},
  "suggested_actions": []
}
PROMPT;
}

function callOpenAIForChat(string $message, array $context): array
{
    if (OPENAI_API_KEY === '') {
        throw new RuntimeException('OpenAI API key is not configured.');
    }

    $payload = [
        'model' => OPENAI_MODEL,
        'messages' => [
            [
                'role' => 'system',
                'content' => buildSystemPrompt(),
            ],
            [
                'role' => 'user',
                'content' => json_encode([
                    'message' => $message,
                    'context' => $context,
                ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
            ],
        ],
        'temperature' => 0.5,
        'max_tokens' => 450,
        'response_format' => [
            'type' => 'json_object',
        ],
    ];

    $ch = curl_init('https://api.openai.com/v1/chat/completions');
    if ($ch === false) {
        throw new RuntimeException('Unable to initialize cURL.');
    }

    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_POST => true,
        CURLOPT_HTTPHEADER => [
            'Authorization: Bearer ' . OPENAI_API_KEY,
            'Content-Type: application/json',
        ],
        CURLOPT_POSTFIELDS => json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
        CURLOPT_CONNECTTIMEOUT => 10,
        CURLOPT_TIMEOUT => 30,
    ]);

    $rawResponse = curl_exec($ch);
    $curlError = curl_error($ch);
    $httpCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($rawResponse === false || $curlError !== '') {
        throw new RuntimeException('OpenAI cURL error: ' . $curlError);
    }

    if ($httpCode < 200 || $httpCode >= 300) {
        throw new RuntimeException('OpenAI HTTP error: ' . $httpCode);
    }

    $decoded = json_decode($rawResponse, true);
    if (!is_array($decoded)) {
        throw new RuntimeException('OpenAI returned invalid JSON wrapper.');
    }

    $content = $decoded['choices'][0]['message']['content'] ?? '';
    if (!is_string($content) || trim($content) === '') {
        throw new RuntimeException('OpenAI response content was empty.');
    }

    $assistantJson = json_decode($content, true);
    if (!is_array($assistantJson)) {
        throw new RuntimeException('OpenAI assistant content was not valid JSON.');
    }

    return $assistantJson;
}

function chatLiveSearchQueries(string $message, array $entities): array
{
    $query = sanitizeText($entities['product_keyword'] ?? $entities['category'] ?? $message);
    $category = sanitizeText($entities['category'] ?? '');
    $queries = [$query, $category];
    $lower = lowerText($query . ' ' . $category . ' ' . $message);

    $keywordMap = [
        'cake' => ['cake', 'cakes', 'birthday'],
        'flower' => ['flower', 'flowers', 'bouquet', 'rose', 'roses'],
        'chocolate' => ['chocolate', 'chocolates'],
        'hamper' => ['hamper', 'hampers'],
        'gift' => ['gift', 'gifts'],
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

function chatProductForApi(array $product, array $valueData): array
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

function attachProductSearchResults(array $response, string $message, array $context = []): array
{
    if (($response['intent'] ?? '') !== 'product_search') {
        return $response;
    }

    if (!empty($context['skipProductAttach']) || !empty($context['skip_product_attach'])) {
        return $response;
    }

    $entities = isset($response['entities']) && is_array($response['entities']) ? $response['entities'] : [];
    $budget = isset($entities['budget']) && is_numeric($entities['budget']) ? (float) $entities['budget'] : null;
    $category = sanitizeText($entities['category'] ?? '');
    $products = [];
    $nextCursor = null;

    try {
        $kapruka = new Kapruka();
        foreach (chatLiveSearchQueries($message, $entities) as $query) {
            foreach ($category !== '' ? [$category, null] : [null] as $categoryOption) {
                $page = $kapruka->searchProductsPage($query, $budget, $categoryOption, 12, null);
                $products = $page['products'] ?? [];
                $nextCursor = !empty($page['next_cursor']) ? sanitizeText((string) $page['next_cursor']) : null;
                if ($products !== []) {
                    break 2;
                }
            }
        }
    } catch (Throwable $error) {
        logMessage('kapruka.log', 'Chat product search failed', [
            'error' => $error->getMessage(),
            'intent' => 'product_search',
        ]);
        $products = [];
    }

    if ($products !== [] && isset($kapruka)) {
        $products = $kapruka->enrichProductsWithPublicRatings($products, 12);
    }

    $formatted = [];
    foreach (array_slice($products, 0, 12) as $product) {
        if (!is_array($product)) {
            continue;
        }

        $valueData = ValueScore::calculate($product, $entities);
        $formatted[] = chatProductForApi($product, $valueData);
    }

    $response['products'] = $formatted;
    $response['pagination'] = [
        'limit' => 12,
        'offset' => 0,
        'next_offset' => count($formatted),
        'next_cursor' => $nextCursor,
        'has_more' => $nextCursor !== null && $nextCursor !== '',
        'returned' => count($formatted),
        'total_hint' => $nextCursor ? 'Kapruka MCP has another live page for this search.' : null,
    ];
    if ($formatted === []) {
        $response['message'] = 'No live Kapruka products found.';
    }

    return $response;
}

$input = getJsonInput();
$message = sanitizeText($input['message'] ?? '');
$context = isset($input['context']) && is_array($input['context']) ? $input['context'] : [];

if ($message === '') {
    jsonResponse([
        'success' => false,
        'reply' => 'Tell me what you are looking for and I will help you find it.',
        'intent' => 'general_chat',
        'entities' => [],
        'suggested_actions' => [
            'Gift for Amma under Rs. 10,000',
            'Birthday cake Colombo tomorrow',
        ],
    ], 400);
}

try {
    $openAiResponse = callOpenAIForChat($message, $context);
    jsonResponse(attachProductSearchResults(normalizeChatResponse($openAiResponse, $message), $message, $context));
} catch (Throwable $error) {
    $fallbackIntent = inferFallbackIntent($message);
    logMessage('openai.log', 'OpenAI chat request failed', [
        'error' => $error->getMessage(),
        'intent' => $fallbackIntent,
    ]);

    $fallbackResponse = attachProductSearchResults(fallbackChatResponse($message), $message, $context);
    $fallbackResponse['source'] = 'local_fallback';
    $fallbackResponse['ai_status'] = 'openai_unavailable';

    if ($fallbackIntent === 'product_search') {
        $fallbackResponse['reply'] = $fallbackResponse['products'] === []
            ? 'I could not reach my full reasoning layer, but I checked live Kapruka products for you. No live matches were found for that exact request.'
            : $fallbackResponse['reply'];
    }

    jsonResponse($fallbackResponse);
}
