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
        'safe' => false,
        'score' => null,
        'badge' => 'Needs Product Details',
        'warnings' => ['I need product details before I can check safety.'],
        'message' => 'I could not check this product yet.',
        'verification_source' => 'missing_product',
    ], 400);
}

if (!LiveProduct::sourceLooksKapruka($product)) {
    jsonResponse([
        'success' => true,
        'safe' => false,
        'score' => null,
        'badge' => 'Unverified Source',
        'warnings' => ['This does not look like a Kapruka product source, so I cannot mark it safe.'],
        'message' => 'I can only verify products through live Kapruka data.',
        'verification_source' => 'not_kapruka',
    ]);
}

try {
    $kapruka = new Kapruka();
    $live = LiveProduct::fetchDetails($kapruka, $product);
} catch (Throwable $error) {
    logMessage('scam-detector.log', 'Kapruka live verification failed', [
        'error' => $error->getMessage(),
    ]);
    $live = ['details' => [], 'verified' => false, 'attempted_ids' => []];
}

if (empty($live['details'])) {
    jsonResponse([
        'success' => true,
        'safe' => false,
        'score' => null,
        'badge' => 'Live Verification Needed',
        'warnings' => ['I could not verify this listing against live Kapruka product details right now.'],
        'message' => 'Please open the product on Kapruka or try again in a moment before checkout.',
        'verification_source' => 'kapruka_mcp_unavailable',
    ]);
}

$submitted = LiveProduct::compactForAi($product);
$details = LiveProduct::compactForAi($live['details']);

try {
    $ai = AiJson::complete(
        'You are Maya, Kapruka’s product safety reviewer. Return JSON only: {"safe":boolean,"score":number|null,"badge":"","warnings":[],"message":""}. Base the result only on the submitted product and live Kapruka product details. Do not invent facts. If live details confirm the listing but review data is absent, say the listing is verified but reviews are not part of this safety check.',
        [
            'submitted_product' => $submitted,
            'live_kapruka_product' => $details,
            'verification_note' => 'Live Kapruka MCP returned product details for this product id/source.',
        ],
        520
    );

    $score = isset($ai['score']) && is_numeric($ai['score'])
        ? AiJson::int($ai['score'], 80, 0, 100)
        : null;
    $safe = AiJson::bool($ai['safe'] ?? null, $score === null ? true : $score >= 75);
    $badge = AiJson::text($ai['badge'] ?? '', $safe ? 'Kapruka Verified' : 'Review Suggested');
    $warnings = AiJson::stringList($ai['warnings'] ?? [], 5);
    $message = AiJson::text(
        $ai['message'] ?? '',
        $safe ? 'This listing was verified against live Kapruka product data.' : 'This product needs review before buying.'
    );
} catch (Throwable $error) {
    logMessage('scam-detector.log', 'OpenAI safety review failed', [
        'error' => $error->getMessage(),
    ]);

    $safe = true;
    $score = null;
    $badge = 'Kapruka Listing Verified';
    $warnings = ['AI safety wording is temporarily unavailable, but live Kapruka product details were found.'];
    $message = 'This listing was verified against live Kapruka product data.';
}

jsonResponse([
    'success' => true,
    'safe' => $safe,
    'score' => $score,
    'badge' => $badge,
    'warnings' => $warnings,
    'message' => $message,
    'verification_source' => 'kapruka_mcp_live',
]);
