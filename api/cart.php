<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';

const CART_DELIVERY_CHARGE = 850.0;

function ensureCartSession(): void
{
    if (!isset($_SESSION['cart']) || !is_array($_SESSION['cart'])) {
        $_SESSION['cart'] = [];
    }
}

function normalizeQuantity($quantity, int $fallback = 1): int
{
    if (!is_numeric($quantity)) {
        return max(1, $fallback);
    }

    return max(1, (int) $quantity);
}

function normalizeCartPrice($price): ?float
{
    if (is_string($price)) {
        $price = preg_replace('/[^0-9.]/', '', $price);
    }

    if (!is_numeric($price)) {
        return null;
    }

    return max(0, (float) $price);
}

function normalizeCartProduct(array $product, int $quantity = 1): ?array
{
    $name = sanitizeText($product['name'] ?? $product['title'] ?? '');
    $id = sanitizeText($product['id'] ?? $product['sku'] ?? '');
    $price = normalizeCartPrice($product['price'] ?? $product['amount'] ?? null);

    if ($id === '' && $name !== '') {
        $id = strtolower(trim(preg_replace('/[^a-zA-Z0-9]+/', '-', $name), '-'));
    }

    if ($id === '' || $name === '' || $price === null) {
        return null;
    }

    return [
        'id' => $id,
        'name' => $name,
        'price' => $price,
        'currency' => sanitizeText($product['currency'] ?? 'LKR') ?: 'LKR',
        'image' => sanitizeText($product['image'] ?? $product['image_url'] ?? $product['imageUrl'] ?? ''),
        'quantity' => normalizeQuantity($product['quantity'] ?? $product['qty'] ?? $quantity),
        'category' => sanitizeText($product['category'] ?? ''),
        'url' => sanitizeText($product['url'] ?? ''),
        'value_score' => is_numeric($product['value_score'] ?? $product['valueScore'] ?? null)
            ? (int) ($product['value_score'] ?? $product['valueScore'])
            : 0,
        'customized' => !empty($product['customized']),
        'design_id' => sanitizeText($product['design_id'] ?? $product['designId'] ?? ''),
        'product_type' => sanitizeText($product['product_type'] ?? $product['productType'] ?? ''),
        'source_id' => sanitizeText($product['source_id'] ?? $product['sourceId'] ?? ''),
        'source_url' => sanitizeText($product['source_url'] ?? $product['sourceUrl'] ?? ''),
        'edit_url' => sanitizeText($product['edit_url'] ?? $product['editUrl'] ?? ''),
        'preview_url' => sanitizeText($product['preview_url'] ?? $product['previewUrl'] ?? ''),
    ];
}

function normalizeStoredCart(): void
{
    ensureCartSession();
    $normalized = [];

    foreach ($_SESSION['cart'] as $item) {
        if (!is_array($item)) {
            continue;
        }

        $product = normalizeCartProduct($item, normalizeQuantity($item['quantity'] ?? $item['qty'] ?? 1));
        if ($product === null) {
            continue;
        }

        if (isset($normalized[$product['id']])) {
            $normalized[$product['id']]['quantity'] += $product['quantity'];
            continue;
        }

        $normalized[$product['id']] = $product;
    }

    $_SESSION['cart'] = array_values($normalized);
}

function findCartIndex(string $productId): ?int
{
    foreach ($_SESSION['cart'] as $index => $item) {
        if (($item['id'] ?? '') === $productId) {
            return $index;
        }
    }

    return null;
}

function getProductIdFromInput(array $input): string
{
    if (isset($input['product']) && is_array($input['product'])) {
        return sanitizeText($input['product']['id'] ?? $input['product']['sku'] ?? '');
    }

    return sanitizeText($input['id'] ?? $input['product_id'] ?? '');
}

function calculateCartSummary(): array
{
    normalizeStoredCart();

    $subtotal = 0.0;
    $itemCount = 0;

    foreach ($_SESSION['cart'] as $item) {
        $quantity = normalizeQuantity($item['quantity'] ?? 1);
        $subtotal += ((float) ($item['price'] ?? 0)) * $quantity;
        $itemCount += $quantity;
    }

    $delivery = $itemCount > 0 ? normalizeCartPrice($_SESSION['delivery_fee'] ?? CART_DELIVERY_CHARGE) ?? CART_DELIVERY_CHARGE : 0.0;
    if (!empty($_SESSION['free_shipping'])) {
        $delivery = 0.0;
    }
    $discount = normalizeCartPrice($_SESSION['discount'] ?? 0) ?? 0.0;
    $discount = min($discount, $subtotal + $delivery);
    $total = max(0, $subtotal + $delivery - $discount);

    return [
        'subtotal' => $subtotal,
        'delivery' => $delivery,
        'discount' => $discount,
        'total' => $total,
        'item_count' => $itemCount,
    ];
}

function cartResponse(string $message = '', bool $success = true, int $statusCode = 200): void
{
    normalizeStoredCart();

    jsonResponse([
        'success' => $success,
        'cart' => $_SESSION['cart'],
        'summary' => calculateCartSummary(),
        'message' => $message,
    ], $statusCode);
}

try {
    ensureCartSession();
    normalizeStoredCart();

    $input = getJsonInput();
    $action = sanitizeText($input['action'] ?? 'get');
    $quantity = normalizeQuantity($input['quantity'] ?? 1);

    if (isset($input['coupon'])) {
        $_SESSION['coupon'] = sanitizeText($input['coupon']);
    }

    if (isset($input['discount']) && is_numeric($input['discount'])) {
        $_SESSION['discount'] = max(0, (float) $input['discount']);
    } elseif (!isset($_SESSION['discount'])) {
        $_SESSION['discount'] = 0.0;
    }

    switch ($action) {
        case 'get':
            cartResponse('Cart loaded.');
            break;

        case 'add':
            $productInput = isset($input['product']) && is_array($input['product']) ? $input['product'] : [];
            $product = normalizeCartProduct($productInput, $quantity);

            if ($product === null) {
                cartResponse('Please choose a valid product before adding to cart.', false, 422);
            }

            $index = findCartIndex($product['id']);
            if ($index !== null) {
                $_SESSION['cart'][$index]['quantity'] += $quantity;
            } else {
                $product['quantity'] = $quantity;
                $_SESSION['cart'][] = $product;
            }

            cartResponse('Product added to cart.');
            break;

        case 'remove':
            $productId = getProductIdFromInput($input);
            if ($productId === '') {
                cartResponse('Product id is required.', false, 422);
            }

            $_SESSION['cart'] = array_values(array_filter($_SESSION['cart'], static function (array $item) use ($productId): bool {
                return ($item['id'] ?? '') !== $productId;
            }));

            cartResponse('Product removed from cart.');
            break;

        case 'update_quantity':
            $productId = getProductIdFromInput($input);
            if ($productId === '') {
                cartResponse('Product id is required.', false, 422);
            }

            $index = findCartIndex($productId);
            if ($index === null) {
                cartResponse('Product was not found in cart.', false, 404);
            }

            $_SESSION['cart'][$index]['quantity'] = $quantity;
            cartResponse('Quantity updated.');
            break;

        case 'increase':
        case 'decrease':
            $productId = getProductIdFromInput($input);
            if ($productId === '') {
                cartResponse('Product id is required.', false, 422);
            }

            $index = findCartIndex($productId);
            if ($index === null) {
                cartResponse('Product was not found in cart.', false, 404);
            }

            $currentQuantity = normalizeQuantity($_SESSION['cart'][$index]['quantity'] ?? 1);
            $delta = $action === 'increase' ? $quantity : -$quantity;
            $_SESSION['cart'][$index]['quantity'] = max(1, $currentQuantity + $delta);
            cartResponse($action === 'increase' ? 'Quantity increased.' : 'Quantity decreased.');
            break;

        case 'clear':
            $_SESSION['cart'] = [];
            $_SESSION['discount'] = 0.0;
            unset($_SESSION['coupon']);
            cartResponse('Cart cleared.');
            break;

        default:
            cartResponse('Unsupported cart action.', false, 400);
    }
} catch (Throwable $error) {
    logMessage('cart.log', 'Cart API failed', [
        'error' => $error->getMessage(),
    ]);

    ensureCartSession();
    cartResponse('Something went wrong with the cart. Please try again.', false, 500);
}
