<?php
include_once 'ProfileExtractor.php';
include_once 'Helper.php';
Helper::setHeaders();
// Path: ai/get.php
$profileExtractor = new ProfileExtractor($_GET['path'] ?? 'tybo.txt');

$patterns = [
    'Header' => '/# Welcome to (.*)/',
    'Services Overview' => '/Providing top-notch services to our clients\./',
    'Contact Info' => '/\*\*Contact us:\*\* (.*)/',
    'Location' => '/\*\*Location:\*\* (.*)/',
];

$result = [];

foreach ($patterns as $section => $pattern) {
    $extractedInfo = $profileExtractor->extract($section,$pattern,$_GET['attempt'] ?? 1);
    $result[$section] = ($extractedInfo !== null ? $extractedInfo : 'Not available');
}

echo json_encode($result, JSON_PRETTY_PRINT);

