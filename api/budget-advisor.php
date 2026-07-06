<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

function advisorMoney($value): float
{
    if (is_string($value)) {
        $value = preg_replace('/[^0-9.]/', '', $value);
    }

    return is_numeric($value) ? max(0, (float) $value) : 0.0;
}

function advisorCartTotal(): float
{
    if (!isset($_SESSION['cart']) || !is_array($_SESSION['cart'])) {
        return 0.0;
    }

    $subtotal = 0.0;
    foreach ($_SESSION['cart'] as $item) {
        if (!is_array($item)) {
            continue;
        }
        $quantity = is_numeric($item['quantity'] ?? 1) ? max(1, (int) ($item['quantity'] ?? 1)) : 1;
        $subtotal += advisorMoney($item['price'] ?? 0) * $quantity;
    }

    $delivery = $subtotal > 0 ? advisorMoney($_SESSION['delivery_fee'] ?? 850) : 0.0;
    if (!empty($_SESSION['free_shipping'])) {
        $delivery = 0.0;
    }
    $discount = min(advisorMoney($_SESSION['discount'] ?? 0), $subtotal + $delivery);

    return max(0, $subtotal + $delivery - $discount);
}

function advisorSuggestionSet(string $status, string $occasion): array
{
    $occasion = strtolower($occasion);

    if ($status === 'over_budget') {
        $suggestions = [
            'Use GIFT10 coupon',
            'Choose a smaller cake',
            'Keep flowers but remove hamper',
        ];

        if (str_contains($occasion, 'wedding')) {
            $suggestions[1] = 'Choose a better-value hamper';
        } elseif (str_contains($occasion, 'baby')) {
            $suggestions[1] = 'Keep essentials and remove decorative add-ons';
        } elseif (str_contains($occasion, 'corporate')) {
            $suggestions[2] = 'Keep the hamper but simplify the card';
        }

        return $suggestions;
    }

    if ($status === 'near_limit') {
        return [
            'Avoid adding another main gift',
            'Use GIFT10 before checkout',
            'Add only a small card or candles',
        ];
    }

    return [
        'You still have room for a personal card',
        'Consider candles or chocolates',
        'Keep delivery fee in mind before checkout',
    ];
}

$input = getJsonInput();
$budget = advisorMoney($input['budget'] ?? 10000);
$budget = $budget > 0 ? $budget : 10000.0;
$cartTotal = array_key_exists('cart_total', $input) ? advisorMoney($input['cart_total']) : advisorCartTotal();
$occasion = sanitizeText($input['occasion'] ?? 'gift');

$difference = $cartTotal - $budget;
$ratio = $budget > 0 ? $cartTotal / $budget : 0;

if ($difference > 0) {
    $status = 'over_budget';
    $message = 'You are ' . moneyFormatLKR($difference) . ' above budget. I can reduce this without making the gift feel cheap.';
} elseif ($ratio >= 0.85) {
    $status = 'near_limit';
    $message = 'You are close to your budget. I will protect the gift feeling before adding more.';
} else {
    $status = 'under_budget';
    $message = 'You are within budget. There is still room for a thoughtful add-on if needed.';
}

jsonResponse([
    'success' => true,
    'status' => $status,
    'budget' => $budget,
    'cart_total' => $cartTotal,
    'difference' => abs($difference),
    'message' => $message,
    'suggestions' => advisorSuggestionSet($status, $occasion),
]);
