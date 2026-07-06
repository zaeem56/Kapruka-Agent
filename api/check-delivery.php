<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';
require_once dirname(__DIR__) . '/classes/Kapruka.php';

const DELIVERY_PRIVACY_NOTE = 'Your delivery details are used only to complete this order.';

function deliveryCartItems(): array
{
    if (!isset($_SESSION['cart']) || !is_array($_SESSION['cart'])) {
        $_SESSION['cart'] = [];
    }

    return array_values(array_filter($_SESSION['cart'], static function ($item): bool {
        return is_array($item) && sanitizeText($item['id'] ?? '') !== '';
    }));
}

function sriLankanPhoneLooksValid(string $phone): bool
{
    $compact = preg_replace('/[\s\-()]/', '', $phone);
    if ($compact === null) {
        return false;
    }

    return (bool) preg_match('/^(?:0?7\d{8}|\+947\d{8}|00947\d{8})$/', $compact);
}

function deliveryFeeFromResponse(array $response, float $fallback = 850.0): float
{
    foreach (['delivery_fee', 'fee', 'deliveryCharge', 'delivery_charge'] as $key) {
        if (isset($response[$key]) && is_numeric($response[$key])) {
            return max(0, (float) $response[$key]);
        }
    }

    return $fallback;
}

function deliveryAvailabilityFromResponse(array $response): ?bool
{
    foreach (['available', 'is_available', 'delivery_available', 'success'] as $key) {
        if (array_key_exists($key, $response)) {
            return filter_var($response[$key], FILTER_VALIDATE_BOOLEAN, FILTER_NULL_ON_FAILURE);
        }
    }

    return null;
}

function deliveryEstimatedTimeFromResponse(array $response, string $fallback): string
{
    foreach (['estimated_time', 'eta', 'delivery_time', 'estimate'] as $key) {
        if (isset($response[$key])) {
            $value = sanitizeText($response[$key]);
            if ($value !== '') {
                return $value;
            }
        }
    }

    return $fallback;
}

$input = getJsonInput();
$cart = deliveryCartItems();

if ($cart === []) {
    jsonResponse([
        'success' => false,
        'available' => false,
        'delivery_fee' => 0,
        'estimated_time' => '',
        'message' => 'Please add something lovely to your cart first.',
        'privacy_note' => DELIVERY_PRIVACY_NOTE,
    ], 422);
}

$delivery = [
    'recipient_name' => sanitizeText($input['recipient_name'] ?? ''),
    'phone' => sanitizeText($input['phone'] ?? ''),
    'city' => sanitizeText($input['city'] ?? ''),
    'address' => sanitizeText($input['address'] ?? ''),
    'date' => sanitizeText($input['date'] ?? ''),
    'gift_message' => sanitizeText($input['gift_message'] ?? ''),
];

$missing = requireFields($delivery, ['recipient_name', 'phone', 'city', 'address', 'date']);
if ($missing !== []) {
    jsonResponse([
        'success' => false,
        'available' => false,
        'delivery_fee' => 0,
        'estimated_time' => '',
        'message' => 'Please add: ' . implode(', ', $missing) . '.',
        'privacy_note' => DELIVERY_PRIVACY_NOTE,
    ], 422);
}

if (!sriLankanPhoneLooksValid($delivery['phone'])) {
    jsonResponse([
        'success' => false,
        'available' => false,
        'delivery_fee' => 0,
        'estimated_time' => '',
        'message' => 'Please enter a valid Sri Lankan phone number.',
        'privacy_note' => DELIVERY_PRIVACY_NOTE,
    ], 422);
}

try {
    $kapruka = new Kapruka();
    $kaprukaResponse = $kapruka->checkDelivery($cart, $delivery['city'], $delivery['address'], $delivery['date']);

    $available = deliveryAvailabilityFromResponse($kaprukaResponse);
    if ($kaprukaResponse === [] || $available === null) {
        jsonResponse([
            'success' => false,
            'available' => false,
            'delivery_fee' => 0,
            'estimated_time' => '',
            'message' => 'Live delivery check is temporarily unavailable. Please try again in a moment.',
            'privacy_note' => DELIVERY_PRIVACY_NOTE,
        ], 503);
    }

    $result = [
        'available' => $available,
        'delivery_fee' => deliveryFeeFromResponse($kaprukaResponse, 0.0),
        'estimated_time' => deliveryEstimatedTimeFromResponse($kaprukaResponse, ''),
        'message' => sanitizeText($kaprukaResponse['message'] ?? '') ?: (
            $available ? 'Good news, delivery is available.' : 'Delivery is not available for this address yet.'
        ),
    ];

    $_SESSION['delivery'] = $delivery;
    $_SESSION['delivery_checked'] = true;
    $_SESSION['delivery_consent'] = true;
    $_SESSION['delivery_fee'] = (float) $result['delivery_fee'];

    jsonResponse([
        'success' => true,
        'available' => (bool) $result['available'],
        'delivery_fee' => (float) $result['delivery_fee'],
        'estimated_time' => $result['estimated_time'],
        'message' => $result['message'],
        'privacy_note' => DELIVERY_PRIVACY_NOTE,
    ]);
} catch (Throwable $error) {
    logMessage('kapruka.log', 'Delivery check failed', [
        'error' => $error->getMessage(),
        'city' => $delivery['city'],
        'date' => $delivery['date'],
    ]);

    jsonResponse([
        'success' => false,
        'available' => false,
        'delivery_fee' => 0,
        'estimated_time' => '',
        'message' => 'Live delivery check is temporarily unavailable. Please try again in a moment.',
        'privacy_note' => DELIVERY_PRIVACY_NOTE,
    ], 503);
}
