<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';
require_once dirname(__DIR__) . '/classes/Kapruka.php';

function orderCartItems(): array
{
    if (!isset($_SESSION['cart']) || !is_array($_SESSION['cart'])) {
        $_SESSION['cart'] = [];
    }

    return array_values(array_filter($_SESSION['cart'], static function ($item): bool {
        return is_array($item) && sanitizeText($item['id'] ?? '') !== '';
    }));
}

function orderMoney($value): float
{
    if (is_string($value)) {
        $value = preg_replace('/[^0-9.]/', '', $value);
    }

    return is_numeric($value) ? max(0, (float) $value) : 0.0;
}

function orderQuantity($value): int
{
    return is_numeric($value) ? max(1, (int) $value) : 1;
}

function orderTotals(array $cart): array
{
    $subtotal = 0.0;
    $itemCount = 0;

    foreach ($cart as $item) {
        $quantity = orderQuantity($item['quantity'] ?? $item['qty'] ?? 1);
        $subtotal += orderMoney($item['price'] ?? 0) * $quantity;
        $itemCount += $quantity;
    }

    $delivery = orderMoney($_SESSION['delivery_fee'] ?? 0);
    $discount = orderMoney($_SESSION['discount'] ?? 0);
    $discount = min($discount, $subtotal + $delivery);

    return [
        'subtotal' => $subtotal,
        'delivery' => $delivery,
        'discount' => $discount,
        'total' => max(0, $subtotal + $delivery - $discount),
        'item_count' => $itemCount,
    ];
}

function normalizedOrderCart(array $cart): array
{
    return array_map(static function (array $item): array {
        return [
            'id' => sanitizeText($item['id'] ?? ''),
            'name' => sanitizeText($item['name'] ?? $item['title'] ?? ''),
            'price' => orderMoney($item['price'] ?? 0),
            'currency' => sanitizeText($item['currency'] ?? 'LKR') ?: 'LKR',
            'image' => sanitizeText($item['image'] ?? ''),
            'quantity' => orderQuantity($item['quantity'] ?? $item['qty'] ?? 1),
            'category' => sanitizeText($item['category'] ?? ''),
            'url' => sanitizeText($item['url'] ?? ''),
            'value_score' => is_numeric($item['value_score'] ?? 0) ? (int) $item['value_score'] : 0,
        ];
    }, $cart);
}

function extractOrderId(array $response): string
{
    foreach (['order_id', 'orderId', 'id', 'reference', 'order_reference'] as $key) {
        if (isset($response[$key])) {
            $value = sanitizeText($response[$key]);
            if ($value !== '') {
                return $value;
            }
        }
    }

    return '';
}

function extractPaymentUrl(array $response): string
{
    foreach (['payment_url', 'paymentUrl', 'checkout_url', 'checkoutUrl', 'url'] as $key) {
        if (isset($response[$key])) {
            $value = sanitizeText($response[$key]);
            if (filter_var($value, FILTER_VALIDATE_URL)) {
                return $value;
            }
        }
    }

    return '';
}

$input = getJsonInput();
$coupon = sanitizeText($input['coupon'] ?? $_SESSION['coupon'] ?? '');
$cart = normalizedOrderCart(orderCartItems());

if ($cart === []) {
    jsonResponse([
        'success' => false,
        'message' => 'Please add something lovely to your cart first.',
    ], 422);
}

if (empty($_SESSION['delivery_checked'])) {
    jsonResponse([
        'success' => false,
        'message' => 'Please check delivery before creating the order.',
    ], 422);
}

if (empty($_SESSION['delivery']) || !is_array($_SESSION['delivery'])) {
    jsonResponse([
        'success' => false,
        'message' => 'Please add delivery details before creating the order.',
    ], 422);
}

if (empty($_SESSION['delivery_consent'])) {
    jsonResponse([
        'success' => false,
        'message' => 'Please confirm delivery consent before creating the order.',
    ], 422);
}

$delivery = [
    'recipient_name' => sanitizeText($_SESSION['delivery']['recipient_name'] ?? ''),
    'phone' => sanitizeText($_SESSION['delivery']['phone'] ?? ''),
    'address' => sanitizeText($_SESSION['delivery']['address'] ?? ''),
    'city' => sanitizeText($_SESSION['delivery']['city'] ?? ''),
    'date' => sanitizeText($_SESSION['delivery']['date'] ?? ''),
    'gift_message' => sanitizeText($_SESSION['delivery']['gift_message'] ?? ''),
];

$totals = orderTotals($cart);
try {
    $kapruka = new Kapruka();
    $orderResponse = $kapruka->createOrder($cart, [
        ...$delivery,
        'coupon' => $coupon,
        'totals' => $totals,
    ]);

    $orderId = extractOrderId($orderResponse);
    $paymentUrl = extractPaymentUrl($orderResponse);

    if ($orderId !== '' && $paymentUrl !== '') {
        $_SESSION['last_order'] = [
            'order_id' => $orderId,
            'payment_url' => $paymentUrl,
            'coupon' => $coupon,
            'totals' => $totals,
        ];

        jsonResponse([
            'success' => true,
            'order_id' => $orderId,
            'payment_url' => $paymentUrl,
            'message' => 'Your order is ready. You can pay securely on Kapruka.',
            'source' => 'kapruka',
        ]);
    }

    throw new RuntimeException('Kapruka order response did not include payment details.');
} catch (Throwable $error) {
    logMessage('kapruka.log', 'Create order failed', [
        'error' => $error->getMessage(),
        'cart_items' => count($cart),
        'city' => $delivery['city'],
        'coupon' => $coupon,
    ]);

    jsonResponse([
        'success' => false,
        'order_id' => '',
        'payment_url' => '',
        'message' => 'Secure checkout is temporarily unavailable. Please try again in a moment.',
    ], 503);
}
