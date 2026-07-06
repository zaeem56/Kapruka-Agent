<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

function couponCartItems(): array
{
    if (!isset($_SESSION['cart']) || !is_array($_SESSION['cart'])) {
        $_SESSION['cart'] = [];
    }

    return array_values(array_filter($_SESSION['cart'], static function ($item): bool {
        return is_array($item) && sanitizeText($item['id'] ?? '') !== '';
    }));
}

function couponMoney($value): float
{
    if (is_string($value)) {
        $value = preg_replace('/[^0-9.]/', '', $value);
    }

    return is_numeric($value) ? max(0, (float) $value) : 0.0;
}

function couponQuantity($value): int
{
    return is_numeric($value) ? max(1, (int) $value) : 1;
}

function couponSummary(array $cart): array
{
    $subtotal = 0.0;
    $itemCount = 0;

    foreach ($cart as $item) {
        $quantity = couponQuantity($item['quantity'] ?? $item['qty'] ?? 1);
        $subtotal += couponMoney($item['price'] ?? 0) * $quantity;
        $itemCount += $quantity;
    }

    $delivery = $itemCount > 0 ? couponMoney($_SESSION['delivery_fee'] ?? 850) : 0.0;
    if (!empty($_SESSION['free_shipping'])) {
        $delivery = 0.0;
    }

    $discount = min(couponMoney($_SESSION['discount'] ?? 0), $subtotal + $delivery);

    return [
        'subtotal' => $subtotal,
        'delivery' => $delivery,
        'discount' => $discount,
        'total' => max(0, $subtotal + $delivery - $discount),
        'item_count' => $itemCount,
    ];
}

$input = getJsonInput();
$coupon = strtoupper(str_replace(' ', '', sanitizeText($input['coupon'] ?? '')));
$cart = couponCartItems();

if ($coupon === '') {
    jsonResponse([
        'success' => false,
        'message' => 'Coupon code is required.',
    ], 422);
}

$summaryBefore = couponSummary($cart);
$subtotal = (float) $summaryBefore['subtotal'];
$discount = 0.0;
$freeShipping = false;

switch ($coupon) {
    case 'GIFT10':
        $discount = round($subtotal * 0.10, 2);
        break;

    case 'FIRST500':
        $discount = min(500.0, $subtotal);
        break;

    case 'FREESHIP':
        $freeShipping = true;
        break;

    default:
        jsonResponse([
            'success' => false,
            'message' => 'That coupon does not seem active. I can still find a better value option.',
        ]);
}

$_SESSION['coupon'] = $coupon;
$_SESSION['discount'] = $discount;
$_SESSION['free_shipping'] = $freeShipping;

$summary = couponSummary($cart);
$savedAmount = $freeShipping ? $summaryBefore['delivery'] : $discount;

jsonResponse([
    'success' => true,
    'coupon' => $coupon,
    'discount' => $discount,
    'message' => 'Coupon applied. I saved you ' . moneyFormatLKR($savedAmount) . '.',
    'summary' => $summary,
]);
