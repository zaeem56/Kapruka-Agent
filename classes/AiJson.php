<?php
declare(strict_types=1);

class AiJson
{
    public static function complete(string $systemPrompt, array $payload, int $maxTokens = 700): array
    {
        if (!defined('OPENAI_API_KEY') || OPENAI_API_KEY === '') {
            throw new RuntimeException('OpenAI API key is not configured.');
        }

        $request = [
            'model' => OPENAI_MODEL,
            'messages' => [
                [
                    'role' => 'system',
                    'content' => $systemPrompt,
                ],
                [
                    'role' => 'user',
                    'content' => json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
                ],
            ],
            'temperature' => 0.2,
            'max_tokens' => $maxTokens,
            'response_format' => [
                'type' => 'json_object',
            ],
        ];

        $ch = curl_init('https://api.openai.com/v1/chat/completions');
        if ($ch === false) {
            throw new RuntimeException('Unable to initialize OpenAI cURL.');
        }

        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_POST => true,
            CURLOPT_HTTPHEADER => [
                'Authorization: Bearer ' . OPENAI_API_KEY,
                'Content-Type: application/json',
            ],
            CURLOPT_POSTFIELDS => json_encode($request, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES),
            CURLOPT_CONNECTTIMEOUT => 8,
            CURLOPT_TIMEOUT => 22,
        ]);

        $rawResponse = curl_exec($ch);
        $curlError = curl_error($ch);
        $httpCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        if ($rawResponse === false || $curlError !== '') {
            throw new RuntimeException('OpenAI cURL error: ' . $curlError);
        }

        if ($httpCode < 200 || $httpCode >= 300) {
            throw new RuntimeException('OpenAI HTTP error: ' . $httpCode);
        }

        $decoded = json_decode((string) $rawResponse, true);
        if (!is_array($decoded)) {
            throw new RuntimeException('OpenAI returned invalid JSON wrapper.');
        }

        $content = $decoded['choices'][0]['message']['content'] ?? '';
        if (!is_string($content) || trim($content) === '') {
            throw new RuntimeException('OpenAI response content was empty.');
        }

        $json = json_decode($content, true);
        if (!is_array($json)) {
            throw new RuntimeException('OpenAI response content was not valid JSON.');
        }

        return $json;
    }

    public static function text($value, string $fallback = ''): string
    {
        $text = is_scalar($value) ? sanitizeText($value) : '';
        return $text !== '' ? $text : $fallback;
    }

    public static function bool($value, bool $fallback = false): bool
    {
        return is_bool($value) ? $value : $fallback;
    }

    public static function int($value, int $fallback = 0, int $min = 0, int $max = 100): int
    {
        if (!is_numeric($value)) {
            return $fallback;
        }

        return max($min, min($max, (int) round((float) $value)));
    }

    public static function stringList($value, int $limit = 5): array
    {
        if (!is_array($value)) {
            return [];
        }

        $items = [];
        foreach ($value as $item) {
            $text = sanitizeText($item);
            if ($text !== '') {
                $items[] = $text;
            }
        }

        return array_slice(array_values(array_unique($items)), 0, $limit);
    }
}
