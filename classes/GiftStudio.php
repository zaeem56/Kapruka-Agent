<?php
declare(strict_types=1);

class GiftStudio
{
    private string $storageDir;
    private string $publicBase;

    public function __construct(?string $storageDir = null, string $publicBase = 'uploads/custom-designs')
    {
        $this->storageDir = $storageDir ?: dirname(__DIR__) . DIRECTORY_SEPARATOR . 'uploads' . DIRECTORY_SEPARATOR . 'custom-designs';
        $this->publicBase = trim($publicBase, '/');

        if (!is_dir($this->storageDir)) {
            mkdir($this->storageDir, 0775, true);
        }
    }

    public function createDesign(array $input): array
    {
        $productType = $this->clean($input['product_type'] ?? 'mug');
        $productName = $this->clean($input['product_name'] ?? 'Personalized Gift');
        $designJson = isset($input['design_json']) && is_array($input['design_json']) ? $input['design_json'] : [];
        $previewImage = (string) ($input['preview_image'] ?? '');
        $price = is_numeric($input['price'] ?? null) ? max(0, (float) $input['price']) : 0.0;

        if ($previewImage === '' || $designJson === []) {
            throw new InvalidArgumentException('Design preview and canvas data are required.');
        }

        $designId = 'maya_' . date('Ymd_His') . '_' . bin2hex(random_bytes(4));
        $pngPath = $this->storageDir . DIRECTORY_SEPARATOR . $designId . '.png';
        $jsonPath = $this->storageDir . DIRECTORY_SEPARATOR . $designId . '.json';

        $this->writeBase64Png($previewImage, $pngPath);

        $payload = [
            'design_id' => $designId,
            'product_type' => $productType,
            'product_name' => $productName,
            'price' => $price,
            'design_json' => $designJson,
            'preview_url' => $this->publicBase . '/' . $designId . '.png',
            'created_at' => date(DATE_ATOM),
            'updated_at' => date(DATE_ATOM),
        ];

        file_put_contents($jsonPath, json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT), LOCK_EX);

        return $payload;
    }

    public function loadDesign(string $designId): ?array
    {
        $designId = $this->safeDesignId($designId);
        if ($designId === '') {
            return null;
        }

        $path = $this->storageDir . DIRECTORY_SEPARATOR . $designId . '.json';
        if (!is_file($path)) {
            return null;
        }

        $decoded = json_decode((string) file_get_contents($path), true);
        return is_array($decoded) ? $decoded : null;
    }

    private function writeBase64Png(string $dataUrl, string $path): void
    {
        if (preg_match('/^data:image\/png;base64,/', $dataUrl) !== 1 && preg_match('/^data:image\/jpeg;base64,/', $dataUrl) !== 1) {
            throw new InvalidArgumentException('Preview image must be a PNG or JPEG data URL.');
        }

        $base64 = preg_replace('/^data:image\/(?:png|jpeg);base64,/', '', $dataUrl);
        $binary = base64_decode((string) $base64, true);
        if ($binary === false || strlen($binary) < 100) {
            throw new InvalidArgumentException('Preview image could not be decoded.');
        }

        file_put_contents($path, $binary, LOCK_EX);
    }

    private function safeDesignId(string $value): string
    {
        return preg_match('/^[a-zA-Z0-9_-]+$/', $value) === 1 ? $value : '';
    }

    private function clean($value): string
    {
        if (function_exists('sanitizeText')) {
            return sanitizeText($value);
        }

        return trim(strip_tags((string) $value));
    }
}
