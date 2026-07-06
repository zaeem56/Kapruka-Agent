<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

function negotiatorCart(): array
{
    if (!isset($_SESSION['cart']) || !is_array($_SESSION['cart'])) {
        $_SESSION['cart'] = [];
    }

    return array_values(array_filter($_SESSION['cart'], static function ($item): bool {
        return is_array($item) && sanitizeText($item['id'] ?? '') !== '';
    }));
}

function negotiatorMoney($value): float
{
    if (is_string($value)) {
        $value = preg_replace('/[^0-9.]/', '', $value);
    }

    return is_numeric($value) ? max(0, (float) $value) : 0.0;
}

function negotiatorQty($value): int
{
    return is_numeric($value) ? max(1, (int) $value) : 1;
}

function negotiatorSummary(array $cart, ?float $discount = null, ?bool $freeShipping = null): array
{
    $subtotal = 0.0;
    $itemCount = 0;

    foreach ($cart as $item) {
        $quantity = negotiatorQty($item['quantity'] ?? $item['qty'] ?? 1);
        $subtotal += negotiatorMoney($item['price'] ?? 0) * $quantity;
        $itemCount += $quantity;
    }

    $delivery = $itemCount > 0 ? negotiatorMoney($_SESSION['delivery_fee'] ?? 850) : 0.0;
    if ($freeShipping ?? !empty($_SESSION['free_shipping'])) {
        $delivery = 0.0;
    }

    $discountValue = $discount ?? negotiatorMoney($_SESSION['discount'] ?? 0);
    $discountValue = min($discountValue, $subtotal + $delivery);

    return [
        'subtotal' => $subtotal,
        'delivery' => $delivery,
        'discount' => $discountValue,
        'total' => max(0, $subtotal + $delivery - $discountValue),
        'item_count' => $itemCount,
    ];
}

function negotiatorItemText(array $item): string
{
    return strtolower(implode(' ', [
        sanitizeText($item['name'] ?? ''),
        sanitizeText($item['category'] ?? ''),
        sanitizeText($item['description'] ?? ''),
    ]));
}

function negotiatorOptionalItem(array $cart): ?array
{
    if (count($cart) <= 1) {
        return null;
    }

    $optionalKeywords = ['greeting card', 'card', 'chocolate', 'kitkat', 'add-on', 'addon', 'small'];
    foreach ($cart as $item) {
        $text = negotiatorItemText($item);
        foreach ($optionalKeywords as $keyword) {
            if (str_contains($text, $keyword)) {
                return $item;
            }
        }
    }

    $candidates = array_values(array_filter($cart, static function (array $item): bool {
        $text = negotiatorItemText($item);
        return !preg_match('/cake|flower|bouquet|hamper|main gift|jewel|necklace|watch|perfume/', $text);
    }));

    if ($candidates === []) {
        return null;
    }

    usort($candidates, static function (array $a, array $b): int {
        return negotiatorMoney($a['price'] ?? 0) <=> negotiatorMoney($b['price'] ?? 0);
    });

    return $candidates[0];
}

function negotiatorRemoveItem(array $cart, string $productId): array
{
    return array_values(array_filter($cart, static function (array $item) use ($productId): bool {
        return sanitizeText($item['id'] ?? '') !== $productId;
    }));
}

function negotiatorReplacementSuggestion(array $cart): string
{
    $highest = null;
    foreach ($cart as $item) {
        if ($highest === null || negotiatorMoney($item['price'] ?? 0) > negotiatorMoney($highest['price'] ?? 0)) {
            $highest = $item;
        }
    }

    if ($highest === null) {
        return 'Suggested a better-value gift option';
    }

    $text = negotiatorItemText($highest);
    $category = match (true) {
        str_contains($text, 'cake') => 'cake',
        str_contains($text, 'flower'), str_contains($text, 'bouquet') => 'flower bouquet',
        str_contains($text, 'hamper') => 'hamper',
        str_contains($text, 'perfume') => 'perfume',
        default => sanitizeText($highest['category'] ?? 'gift'),
    };

    return 'Suggested a better-value ' . $category;
}

function negotiatorApplyProposal(array $proposal): array
{
    $cart = negotiatorCart();

    if (!empty($proposal['remove_item_id'])) {
        $cart = negotiatorRemoveItem($cart, sanitizeText($proposal['remove_item_id']));
        $_SESSION['cart'] = $cart;
    }

    if (($proposal['coupon'] ?? '') === 'GIFT10') {
        $summary = negotiatorSummary($cart, 0.0, false);
        $_SESSION['coupon'] = 'GIFT10';
        $_SESSION['discount'] = round(((float) $summary['subtotal']) * 0.10, 2);
        $_SESSION['free_shipping'] = false;
    }

    return negotiatorSummary(negotiatorCart());
}

$input = getJsonInput();
$action = sanitizeText($input['action'] ?? 'propose');

try {
    if ($action === 'accept') {
        $proposal = isset($_SESSION['negotiation_proposal']) && is_array($_SESSION['negotiation_proposal'])
            ? $_SESSION['negotiation_proposal']
            : [];

        if ($proposal === []) {
            jsonResponse([
                'success' => false,
                'message' => 'There is no active negotiation to accept.',
            ], 422);
        }

        $summary = negotiatorApplyProposal($proposal);
        unset($_SESSION['negotiation_proposal']);

        jsonResponse([
            'success' => true,
            'accepted' => true,
            'cart' => negotiatorCart(),
            'summary' => $summary,
            'message' => 'Done. I applied the negotiated savings to your cart.',
        ]);
    }

    $cart = negotiatorCart();
    if ($cart === []) {
        jsonResponse([
            'success' => false,
            'message' => 'Let’s add something lovely first, then I can negotiate the total.',
        ], 422);
    }

    $targetBudget = negotiatorMoney($input['target_budget'] ?? 10000);
    $targetBudget = $targetBudget > 0 ? $targetBudget : 10000.0;
    $oldSummary = negotiatorSummary($cart);
    $oldTotal = (float) $oldSummary['total'];

    if ($oldTotal <= $targetBudget) {
        unset($_SESSION['negotiation_proposal']);
        jsonResponse([
            'success' => true,
            'optimized' => true,
            'old_total' => $oldTotal,
            'new_total' => $oldTotal,
            'saving' => 0,
            'changes' => ['Your cart is already under the target budget.'],
            'message' => 'Your cart is already optimized for this budget.',
            'summary' => $oldSummary,
        ]);
    }

    $changes = [];
    $proposal = [
        'coupon' => null,
        'remove_item_id' => null,
        'target_budget' => $targetBudget,
    ];

    $couponDiscount = round(((float) $oldSummary['subtotal']) * 0.10, 2);
    $candidateCart = $cart;
    $candidateSummary = negotiatorSummary($candidateCart, $couponDiscount, false);
    $changes[] = 'Applied GIFT10 coupon';
    $proposal['coupon'] = 'GIFT10';

    if ((float) $candidateSummary['total'] > $targetBudget) {
        $optional = negotiatorOptionalItem($candidateCart);
        if ($optional !== null) {
            $proposal['remove_item_id'] = sanitizeText($optional['id'] ?? '');
            $changes[] = 'Suggested removing optional item: ' . sanitizeText($optional['name'] ?? 'add-on');
            $candidateCart = negotiatorRemoveItem($candidateCart, $proposal['remove_item_id']);
            $candidateDiscount = round(((float) negotiatorSummary($candidateCart, 0.0, false)['subtotal']) * 0.10, 2);
            $candidateSummary = negotiatorSummary($candidateCart, $candidateDiscount, false);
        }
    }

    if ((float) $candidateSummary['total'] > $targetBudget) {
        $changes[] = negotiatorReplacementSuggestion($candidateCart);
    }

    $saving = max(0, $oldTotal - (float) $candidateSummary['total']);
    $proposal['candidate_summary'] = $candidateSummary;
    $_SESSION['negotiation_proposal'] = $proposal;

    jsonResponse([
        'success' => true,
        'old_total' => $oldTotal,
        'new_total' => (float) $candidateSummary['total'],
        'saving' => $saving,
        'target_budget' => $targetBudget,
        'changes' => $changes,
        'message' => $saving > 0
            ? 'I reduced the total without hurting the gift feeling.'
            : 'I found the cart is already close to its best value.',
        'proposal' => [
            'coupon' => $proposal['coupon'],
            'remove_item_id' => $proposal['remove_item_id'],
        ],
        'summary' => $candidateSummary,
    ]);
} catch (Throwable $error) {
    logMessage('negotiator.log', 'Negotiator failed', [
        'error' => $error->getMessage(),
    ]);

    jsonResponse([
        'success' => false,
        'message' => 'I had a small issue negotiating the cart. Please try again.',
    ], 500);
}
