<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';
require_once dirname(__DIR__) . '/classes/Kapruka.php';
require_once dirname(__DIR__) . '/classes/AiJson.php';
require_once dirname(__DIR__) . '/classes/LiveProduct.php';

$input = getJsonInput();
$product = $input['product'] ?? [];

if (!is_array($product) || $product === []) {
    jsonResponse([
        'success' => false,
        'signals' => [],
        'confidence' => null,
        'message' => 'I need product details before I can read social proof.',
        'source' => 'missing_product',
    ], 400);
}

$live = ['details' => [], 'verified' => false, 'attempted_ids' => []];
if (LiveProduct::sourceLooksKapruka($product)) {
    try {
        $kapruka = new Kapruka();
        $live = LiveProduct::fetchDetails($kapruka, $product);
    } catch (Throwable $error) {
        logMessage('social-proof.log', 'Kapruka social proof lookup failed', [
            'error' => $error->getMessage(),
        ]);
    }
}

$combined = LiveProduct::merged($product, is_array($live['details'] ?? null) ? $live['details'] : []);
$signals = LiveProduct::publicSignals($combined);
$rating = LiveProduct::rating($combined);
$reviewCount = LiveProduct::reviewCount($combined);
$hasReviewSignal = $rating !== null || $reviewCount !== null;

if (!$hasReviewSignal) {
    jsonResponse([
        'success' => true,
        'signals' => $live['verified'] ? ['Kapruka listing source verified'] : [],
        'confidence' => null,
        'message' => $live['verified']
            ? 'Live Kapruka listing data is available, but public rating or review counts were not listed for this product.'
            : 'Live review or social proof data is not available for this product right now.',
        'source' => $live['verified'] ? 'kapruka_mcp_no_review_data' : 'social_data_unavailable',
    ]);
}

$confidence = 55;
if ($rating !== null) {
    $confidence += (int) round(max(0, min(5, $rating)) * 7);
}
if ($reviewCount !== null) {
    $confidence += min(25, (int) floor(log(max(1, $reviewCount), 2) * 4));
}
$confidence = max(40, min(96, $confidence));

try {
    $ai = AiJson::complete(
        'You are Maya, Kapruka’s social proof explainer. Return JSON only: {"message":""}. Summarize only the provided live rating/review/source signals. Do not invent popularity, reviews, or customer behavior.',
        [
            'product' => LiveProduct::compactForAi($combined),
            'live_signals' => $signals,
            'confidence' => $confidence,
        ],
        260
    );
    $message = AiJson::text($ai['message'] ?? '', 'This product has live social proof signals from Kapruka/public listing data.');
} catch (Throwable $error) {
    logMessage('social-proof.log', 'OpenAI social proof summary failed', [
        'error' => $error->getMessage(),
    ]);
    $message = 'This product has live rating or review signals available from the product listing.';
}

jsonResponse([
    'success' => true,
    'signals' => $signals,
    'confidence' => $confidence,
    'message' => $message,
    'source' => $live['verified'] ? 'kapruka_mcp_live_social_signals' : 'submitted_live_product_signals',
]);
