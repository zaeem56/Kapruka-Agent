<?php
declare(strict_types=1);

class LiveProduct
{
    public static function text(array $product, string $field): string
    {
        return sanitizeText($product[$field] ?? '');
    }

    public static function number($value): float
    {
        if (is_string($value)) {
            $value = preg_replace('/[^0-9.]/', '', $value);
        }

        return is_numeric($value) ? (float) $value : 0.0;
    }

    public static function isKaprukaUrl(string $url): bool
    {
        $host = parse_url($url, PHP_URL_HOST);
        return is_string($host) && str_contains(strtolower($host), 'kapruka.com');
    }

    public static function sourceLooksKapruka(array $product): bool
    {
        $source = strtolower(self::text($product, 'source'));
        $url = self::text($product, 'url') ?: self::text($product, 'link') ?: self::text($product, 'source_url');

        return $source === 'kapruka' || self::isKaprukaUrl($url);
    }

    public static function idCandidates(array $product): array
    {
        $fields = ['product_id', 'source_id', 'id', 'sku', 'code'];
        $ids = [];

        foreach ($fields as $field) {
            $value = self::text($product, $field);
            if ($value !== '' && !self::isKaprukaUrl($value)) {
                $ids[] = $value;
            }
        }

        return array_slice(array_values(array_unique($ids)), 0, 4);
    }

    public static function fetchDetails(Kapruka $kapruka, array $product): array
    {
        $attempted = [];
        foreach (self::idCandidates($product) as $productId) {
            $attempted[] = $productId;
            $details = $kapruka->getProductDetails($productId);
            if (is_array($details) && $details !== []) {
                return [
                    'details' => $details,
                    'verified' => true,
                    'attempted_ids' => $attempted,
                ];
            }
        }

        return [
            'details' => [],
            'verified' => false,
            'attempted_ids' => $attempted,
        ];
    }

    public static function merged(array $submitted, array $live): array
    {
        return array_merge($submitted, array_filter($live, static function ($value): bool {
            return $value !== null && $value !== '' && $value !== [];
        }));
    }

    public static function rating(array $product): ?float
    {
        foreach (['rating', 'average_rating', 'avg_rating', 'rating_average', 'review_rating'] as $field) {
            if (isset($product[$field]) && is_numeric($product[$field])) {
                return (float) $product[$field];
            }
        }

        return null;
    }

    public static function reviewCount(array $product): ?int
    {
        foreach (['review_count', 'reviewCount', 'reviews_count', 'reviewsCount', 'number_of_reviews'] as $field) {
            if (isset($product[$field]) && is_numeric($product[$field])) {
                return max(0, (int) $product[$field]);
            }
        }

        return null;
    }

    public static function publicSignals(array $product): array
    {
        $signals = [];
        $rating = self::rating($product);
        $reviewCount = self::reviewCount($product);

        if ($rating !== null) {
            $signals[] = 'Live rating: ' . number_format($rating, 1) . '/5';
        }

        if ($reviewCount !== null) {
            $signals[] = 'Live reviews: ' . number_format($reviewCount);
        }

        foreach (['sold_count' => 'sold', 'orders_count' => 'orders', 'view_count' => 'views'] as $field => $label) {
            if (isset($product[$field]) && is_numeric($product[$field])) {
                $signals[] = 'Live ' . $label . ': ' . number_format((int) $product[$field]);
            }
        }

        if (self::sourceLooksKapruka($product)) {
            $signals[] = 'Kapruka listing source verified';
        }

        return array_values(array_unique($signals));
    }

    public static function compactForAi(array $product): array
    {
        return [
            'id' => self::text($product, 'id') ?: self::text($product, 'product_id'),
            'name' => self::text($product, 'name') ?: self::text($product, 'title'),
            'price' => self::number($product['price'] ?? $product['amount'] ?? 0),
            'currency' => self::text($product, 'currency') ?: 'LKR',
            'category' => self::text($product, 'category') ?: self::text($product, 'type'),
            'description' => self::text($product, 'description') ?: self::text($product, 'summary'),
            'image' => self::text($product, 'image') ?: self::text($product, 'image_url'),
            'url' => self::text($product, 'url') ?: self::text($product, 'link'),
            'source' => self::text($product, 'source'),
            'rating' => self::rating($product),
            'review_count' => self::reviewCount($product),
        ];
    }
}
