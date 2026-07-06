<?php
declare(strict_types=1);

class ValueScore
{
    public static function calculate($product, $context = []): array
    {
        $product = is_array($product) ? $product : [];
        $context = is_array($context) ? $context : [];

        $priceScore = self::priceFit($product, $context);
        $categoryScore = self::categoryMatch($product, $context);
        $occasionScore = self::occasionMatch($product, $context);
        $socialScore = self::socialProof($product);
        $deliveryScore = self::deliveryConfidence($context);

        $score = min(100, max(0, $priceScore + $categoryScore + $occasionScore + $socialScore + $deliveryScore));
        $label = self::label($score);

        return [
            'score' => $score,
            'label' => $label,
            'reason' => self::reason($product, $context, $score),
        ];
    }

    private static function priceFit(array $product, array $context): int
    {
        $budget = self::number($context['budget'] ?? null);
        $price = self::number($product['price'] ?? null);

        if ($budget <= 0) {
            return 20;
        }

        if ($price > 0 && $price <= $budget) {
            return ($price / $budget) <= 0.9 ? 30 : 26;
        }

        if ($price > 0 && $price <= ($budget * 1.15)) {
            return 18;
        }

        return 8;
    }

    private static function categoryMatch(array $product, array $context): int
    {
        $requested = self::lower($context['category'] ?? $context['product_keyword'] ?? '');
        if ($requested === '') {
            return 12;
        }

        $text = self::productText($product);
        return str_contains($text, $requested) ? 20 : 7;
    }

    private static function occasionMatch(array $product, array $context): int
    {
        $occasion = self::lower($context['occasion'] ?? '');
        if ($occasion === '') {
            return 12;
        }

        $text = self::productText($product);
        if (str_contains($text, $occasion)) {
            return 20;
        }

        $occasionKeywords = [
            'birthday' => ['cake', 'flower', 'bouquet', 'chocolate', 'gift', 'hamper'],
            'wedding' => ['flower', 'hamper', 'gift', 'home', 'romance'],
            'anniversary' => ['flower', 'chocolate', 'romance', 'jewellery', 'gift'],
            'get well' => ['flower', 'fruit', 'hamper', 'plant'],
            'corporate' => ['hamper', 'tea', 'coffee', 'gift'],
            'romance' => ['rose', 'flower', 'chocolate', 'love'],
            'family' => ['cake', 'hamper', 'gift', 'flower'],
        ];

        foreach ($occasionKeywords[$occasion] ?? [] as $keyword) {
            if (str_contains($text, $keyword)) {
                return 16;
            }
        }

        return 8;
    }

    private static function socialProof(array $product): int
    {
        $rating = self::number($product['rating'] ?? null);
        if ($rating <= 0) {
            return 8;
        }

        return (int) min(15, max(0, round(($rating / 5) * 15)));
    }

    private static function deliveryConfidence(array $context): int
    {
        $city = self::lower($context['city'] ?? '');
        if ($city === '') {
            return 9;
        }

        $likelyDeliverable = ['colombo', 'rajagiriya', 'nugegoda', 'kandy', 'galle', 'negombo', 'gampaha', 'dehiwala', 'moratuwa'];
        foreach ($likelyDeliverable as $area) {
            if (str_contains($city, $area)) {
                return 15;
            }
        }

        return 10;
    }

    private static function label(int $score): string
    {
        if ($score >= 88) {
            return 'Excellent Match';
        }

        if ($score >= 74) {
            return 'Great Value';
        }

        if ($score >= 60) {
            return 'Good Option';
        }

        return 'Worth Reviewing';
    }

    private static function reason(array $product, array $context, int $score): string
    {
        $occasion = trim((string) ($context['occasion'] ?? 'gift'));
        $recipient = trim((string) ($context['recipient'] ?? $context['relationship'] ?? 'them'));
        $budget = self::number($context['budget'] ?? null);
        $price = self::number($product['price'] ?? null);

        $parts = [];
        $parts[] = $score >= 88 ? 'Excellent fit' : 'Good fit';

        if ($occasion !== '') {
            $parts[] = 'for ' . $occasion;
        }

        if ($recipient !== '') {
            $parts[] = 'for ' . $recipient;
        }

        if ($budget > 0 && $price > 0 && $price <= $budget) {
            $parts[] = 'within your budget';
        }

        return ucfirst(implode(' ', $parts)) . '.';
    }

    private static function productText(array $product): string
    {
        return self::lower(implode(' ', [
            $product['name'] ?? '',
            $product['category'] ?? '',
            $product['description'] ?? '',
        ]));
    }

    private static function lower($value): string
    {
        $text = trim((string) $value);
        return function_exists('mb_strtolower') ? mb_strtolower($text, 'UTF-8') : strtolower($text);
    }

    private static function number($value): float
    {
        if (is_string($value)) {
            $value = preg_replace('/[^0-9.]/', '', $value);
        }

        return is_numeric($value) ? (float) $value : 0.0;
    }
}
