<?php
include_once 'WebsiteScraper.php';
include_once 'Helper.php';
Helper::setHeaders();


// Create an instance of WebsiteScraper
$websiteScraper = new WebsiteScraper();

// URL of the website you want to scrape
$websiteUrl = $_GET['url'];

// Use the scrapeWebsite method to get information from the website
$result = $websiteScraper->scrapeWebsite($websiteUrl);

// Output the scraped data
echo json_encode($result, JSON_PRETTY_PRINT);