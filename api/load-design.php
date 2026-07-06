<?php
declare(strict_types=1);

require_once __DIR__ . '/config.php';
require_once dirname(__DIR__) . '/classes/GiftStudio.php';

try {
    $input = getJsonInput();
    $designId = sanitizeText($input['design_id'] ?? $_GET['design_id'] ?? '');

    if ($designId === '') {
        jsonResponse([
            'success' => false,
            'message' => 'Design id is required.',
        ], 422);
    }

    $studio = new GiftStudio();
    $design = $studio->loadDesign($designId);

    if ($design === null) {
        jsonResponse([
            'success' => false,
            'message' => 'That design could not be found.',
        ], 404);
    }

    jsonResponse([
        'success' => true,
        'design' => $design,
    ]);
} catch (Throwable $error) {
    logMessage('gift-studio.log', 'Load design failed', [
        'error' => $error->getMessage(),
    ]);

    jsonResponse([
        'success' => false,
        'message' => 'I could not load that design yet.',
    ], 500);
}
