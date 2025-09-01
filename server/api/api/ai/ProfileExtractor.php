<?php

class ProfileExtractor
{
    private string $profileText;

    public function __construct($file_path)
    {
        // Read the content from the file
        $this->profileText = file_get_contents($file_path);
    }

    public function extract($section, $pattern, $attempt)
    {
        preg_match($pattern, $this->profileText, $matches);
        $value = isset($matches[1]) ? trim($matches[1]) : '';

        // If it is the header, modify the value accordingly
        if ($this->isHeader($section)) {
            return $this->generateWelcomeMessage($value, $attempt);
        }
        return $value;
    }

    private function isHeader($section)
    {
        return $section === 'Header';
    }
    private function generateWelcomeMessage($value, $attempt)
    {
        $welcomeMessages = [
            "Welcome to $value!",
            "Discover a new online experience with $value!",
            "Step into a world of possibilities, $value!",
            "Greetings from our digital space, $value!",
            "Explore, Create, Innovate - Welcome, $value!",
            "Your journey begins here. Welcome, $value!",
            "Join us on a digital adventure, $value!",
            "A warm welcome to our online home, $value!",
            "Unlock the doors to endless possibilities, $value!",
            "Hello, and welcome to a new online era, $value!"
        ];

        // If attempt is 1, randomize the message; otherwise, return the specific message
        return ($attempt === 1) ? $this->getRandomWelcomeMessage($welcomeMessages) : $welcomeMessages[$attempt - 1];
    }

    private function getRandomWelcomeMessage($welcomeMessages)
    {
        // Shuffle the array and return the first message
        shuffle($welcomeMessages);
        return $welcomeMessages[0];
    }
}
