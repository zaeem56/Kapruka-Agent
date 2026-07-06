<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';
require_once dirname(__DIR__) . '/classes/GiftStudio.php';

try {
    $input = getJsonInput();
    $missing = requireFields($input, ['product_type', 'product_name', 'design_json', 'preview_image']);
    if ($missing !== []) {
        jsonResponse([
            'success' => false,
            'message' => 'Please complete your design before saving.',
            'missing' => $missing,
        ], 422);
    }

    $studio = new GiftStudio();
    $design = $studio->createDesign($input);

    jsonResponse([
        'success' => true,
        'design_id' => $design['design_id'],
        'preview_url' => $design['preview_url'],
        'product_type' => $design['product_type'],
        'product_name' => $design['product_name'],
        'price' => $design['price'],
        'message' => 'Your design is saved.',
    ]);
} catch (Throwable $error) {
    logMessage('gift-studio.log', 'Save design failed', [
        'error' => $error->getMessage(),
    ]);

    jsonResponse([
        'success' => false,
        'message' => 'I could not save that design yet. Please try once more.',
    ], 500);
}
