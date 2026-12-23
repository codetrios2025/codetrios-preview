<?php

$configuredFile = getenv("CODETRIOS_CONFIG_FILE");
if (!is_string($configuredFile) || trim($configuredFile) === "") {
    $configuredFile = dirname(__DIR__, 2) . "/codetrios-private/config.php";
}

if (!is_file($configuredFile)) {
    http_response_code(500);
    exit("Configuration unavailable.");
}

$config = require $configuredFile;

$required = [
    "RECAPTCHA_SECRET",
    "SMTP_HOST",
    "SMTP_USER",
    "SMTP_PASS",
    "SMTP_PORT",
    "ADMIN_EMAIL",
    "DB_HOST",
    "DB_USER",
    "DB_PASS",
    "DB_NAME",
    "ENQUIRIES_AUTH_USER",
    "ENQUIRIES_AUTH_PASSWORD_HASH",
];

foreach ($required as $key) {
    if (!array_key_exists($key, $config) || $config[$key] === "") {
        http_response_code(500);
        exit("Configuration unavailable.");
    }
}

foreach ($required as $key) {
    define($key, $config[$key]);
}