<?php

require_once 'goutte-v3.1.0.phar';

use Goutte\Client;

class WebsiteScraper
{
    private $client;

    public function __construct()
    {
        $this->client = new Client();
    }

    public function scrapeWebsite($url)
    {
        try {
            $crawler = $this->client->request('GET', $url);

            // Add scraping logic here to extract information from the website
            $title = $crawler->filter('title')->text();
            $metaDescription = $crawler->filter('meta[name="description"]')->attr('content');

            // You can extract more information based on your needs

            return [
                'title' => $title,
                'meta_description' => $metaDescription,
                // Add more extracted data as needed
            ];
        } catch (\Exception $e) {
            // Handle any exceptions during scraping
            return ['error' => $e->getMessage()];
        }
    }
}
