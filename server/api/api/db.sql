CREATE TABLE `categories` (
  `id` int NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `parent_id` int DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `featured` int NOT NULL,
  `description` text NOT NULL,
  `slug` varchar(400) NOT NULL
) ;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`id`, `name`, `image_url`, `parent_id`, `created_at`, `featured`, `description`, `slug`) VALUES
(22, 'Betway Premiership', 'https://store.tybo.co.za/api/api/upload/uploads/1749656706betWay.jpg', 0, '2025-06-09 16:17:55', 1, 'Home of the Champions. Shop official gear from South Africa’s top-flight clubs.\nFrom Kaizer Chiefs FC  to Sekhukhune United FC  we got the best.', 'betway-premiership-22'),
(23, 'Motsepe Championship', 'https://store.tybo.co.za/api/api/upload/uploads/1749493151Motsepe_Foundation_Championship_logo.jpg', 0, '2025-06-09 16:19:11', 1, 'Where Legends Rise. Authentic jerseys and supporter wear from South Africa’s rising stars.\n\n', 'motsepe-championship-23'),
(24, 'World’s Elite', 'https://store.tybo.co.za/api/api/upload/uploads/17496778861000467804.png', 0, '2025-06-09 16:20:02', 1, 'Global Greatness. Represent the world’s biggest football clubs, right here at home.\n\n', 'worlds-elite-24'),
(25, 'CAF Titans', 'https://store.tybo.co.za/api/api/upload/uploads/1749656505WhatsApp Image 2025-06-11 at 17.33.39_62965e88.jpg', 0, '2025-06-09 16:20:23', 1, 'African Powerhouses. Gear up with official apparel from Africa’s legendary teams — Wydad, Al Ahly, and more.', 'caf-titans-25'),
(26, 'Mayanda Streetwear', 'https://store.tybo.co.za/api/api/upload/uploads/1749656658streetwear.jpg', 0, '2025-06-09 16:20:42', 1, 'Supporter Style, Redefined. Original caps, jackets, tees, and exclusive designs from Mayanda Empire.', 'mayanda-streetwear-26');

-- --------------------------------------------------------

--
-- Table structure for table `companies`
--

CREATE TABLE `companies` (
  `id` int NOT NULL,
  `name` varchar(255) DEFAULT NULL,
  `logo` text NOT NULL,
  `description` text,
  `address` varchar(255) DEFAULT NULL,
  `latitude` decimal(10,6) DEFAULT NULL,
  `longitude` decimal(10,6) DEFAULT NULL,
  `address_url` varchar(300) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `owner_id` varchar(10) DEFAULT NULL,
  `metadata` text NOT NULL,
  `email` varchar(50) NOT NULL,
  `phone` varchar(20) NOT NULL,
  `twitter` varchar(300) NOT NULL,
  `facebook` varchar(300) NOT NULL,
  `instagram` varchar(300) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL,
  `tiktok` varchar(400) NOT NULL
) ;

--
-- Dumping data for table `companies`
--

INSERT INTO `companies` (`id`, `name`, `logo`, `description`, `address`, `latitude`, `longitude`, `address_url`, `created_at`, `owner_id`, `metadata`, `email`, `phone`, `twitter`, `facebook`, `instagram`, `tiktok`) VALUES
(10, 'Mayanda Empire', 'https://store.tybo.co.za/api/api/upload/uploads/1749491807Image.png', '', '199136 Ngubane walk street, \nInanda, Durban \nKwaZulu-Natal \n4310', -22.983426, 30.462617, 'https://maps.google.com/?cid=18397882146114513953', '2024-01-16 11:21:17', '', '{\"images\":[{\"url\":\"\",\"alt\":\"\"}],\"pages\":[{\"id\":\"shop\",\"name\":\"Shop\",\"sections\":[{\"pageId\":\"shop\",\"type\":\"all-products\",\"settings\":{\"Section Background\":{\"key\":\"Section Background\",\"value\":\"#ffffff\",\"type\":\"color\"},\"Heading\":{\"key\":\"Heading\",\"value\":\"Explore Our Signature Collection\",\"type\":\"textarea\"},\"Heading Color\":{\"key\":\"Heading Color\",\"value\":\"#000000\",\"type\":\"color\"},\"Intro Text\":{\"key\":\"Intro Text\",\"value\":\"Welcome to the heart of Mayanda Empire, where fashion meets individuality. Dive into our carefully curated selection of streetwear essentials. Mayanda Empire, Live\",\"type\":\"textarea\"},\"Intro Text Color\":{\"key\":\"Intro Text Color\",\"value\":\"#000000\",\"type\":\"color\"},\"Button Text\":{\"key\":\"Button Text\",\"value\":\"\",\"type\":\"text\"},\"Button Link\":{\"key\":\"Button Link\",\"value\":\"\\/home\\/shop\",\"type\":\"text\"}},\"isArray\":false,\"inputs\":[{\"type\":\"color\",\"name\":\"Section Background\"},{\"type\":\"textarea\",\"name\":\"Heading\"},{\"type\":\"color\",\"name\":\"Heading Color\"},{\"type\":\"textarea\",\"name\":\"Intro Text\"},{\"type\":\"color\",\"name\":\"Intro Text Color\"},{\"type\":\"text\",\"name\":\"Button Text\"},{\"type\":\"text\",\"name\":\"Button Link\"}],\"open\":true}],\"showOnNav\":\"Yes\",\"link\":\"\\/home\\/shop\"},{\"id\":\"about-us\",\"name\":\"About Us\",\"sections\":[{\"pageId\":\"about-us\",\"type\":\"center-hero\",\"settings\":{\"Section Background\":{\"key\":\"Section Background\",\"value\":\"#091220\",\"type\":\"color\"},\"Heading\":{\"key\":\"Heading\",\"value\":\"Mayanda Empire: Crafting Fashion, Creating Identity\\n\",\"type\":\"textarea\"},\"Heading Color\":{\"key\":\"Heading Color\",\"value\":\"#ffffff\",\"type\":\"color\"},\"Body Text\":{\"key\":\"Body Text\",\"value\":\"Welcome to Mayanda Empire, where fashion is not just clothing; it\'s an identity. Founded in 2022 by Katlego, Mayanda Empire has evolved into a haven for those who seek more than trends \\u2013 a place where style is an extension of self-expression.\",\"type\":\"textarea\"},\"Body Text Color\":{\"key\":\"Body Text Color\",\"value\":\"#ffffff\",\"type\":\"color\"},\"Image\":{\"key\":\"Image\",\"value\":\"https:\\/\\/molloklothing.co.za\\/api\\/api\\/upload\\/uploads\\/1707119852IMG-20240119-WA0003.jpg\",\"type\":\"image\"},\"Pc Image Width\":{\"key\":\"Pc Image Width\",\"value\":\"60%\",\"type\":\"text\"},\"Phone Image Width\":{\"key\":\"Phone Image Width\",\"value\":\"94%\",\"type\":\"text\"},\"Button Text\":{\"key\":\"Button Text\",\"value\":\"Shop our work\",\"type\":\"text\"},\"Button Link\":{\"key\":\"Button Link\",\"value\":\"\\/home\\/shop\",\"type\":\"text\"}},\"isArray\":false,\"inputs\":[{\"type\":\"color\",\"name\":\"Section Background\"},{\"type\":\"textarea\",\"name\":\"Heading\"},{\"type\":\"color\",\"name\":\"Heading Color\"},{\"type\":\"textarea\",\"name\":\"Body Text\"},{\"type\":\"color\",\"name\":\"Body Text Color\"},{\"type\":\"color\",\"name\":\"Body Text Color\"},{\"type\":\"image\",\"name\":\"Image\"},{\"type\":\"text\",\"name\":\"Pc Image Width\"},{\"type\":\"text\",\"name\":\"Phone Image Width\"},{\"type\":\"text\",\"name\":\"Button Text\"},{\"type\":\"text\",\"name\":\"Button Link\"}],\"open\":false},{\"pageId\":\"about-us\",\"type\":\"center-hero\",\"settings\":{\"Section Background\":{\"key\":\"Section Background\",\"value\":\"#08242b\",\"type\":\"color\"},\"Heading\":{\"key\":\"Heading\",\"value\":\"The journey \",\"type\":\"textarea\"},\"Heading Color\":{\"key\":\"Heading Color\",\"value\":\"#ffffff\",\"type\":\"color\"},\"Body Text\":{\"key\":\"Body Text\",\"value\":\"Our journey began with a vision to redefine streetwear, and today, we stand as a testament to the seamless fusion of comfort and individuality. At Mayanda Empire, every stitch, every design, and every collection tells a story of passion, dedication, and a commitment to making your wardrobe a canvas for your unique journey.\",\"type\":\"textarea\"},\"Body Text Color\":{\"key\":\"Body Text Color\",\"value\":\"#ffffff\",\"type\":\"color\"},\"Image\":{\"key\":\"Image\",\"value\":\"https:\\/\\/molloklothing.co.za\\/api\\/api\\/upload\\/uploads\\/1707119954IMG-20240119-WA0028.jpg\",\"type\":\"image\"},\"Pc Image Width\":{\"key\":\"Pc Image Width\",\"value\":\"30%\",\"type\":\"text\"},\"Phone Image Width\":{\"key\":\"Phone Image Width\",\"value\":\"90%\",\"type\":\"text\"},\"Button Text\":{\"key\":\"Button Text\",\"value\":\"Shop our products\",\"type\":\"text\"},\"Button Link\":{\"key\":\"Button Link\",\"value\":\"\\/shop\",\"type\":\"text\"}},\"isArray\":false,\"inputs\":[{\"type\":\"color\",\"name\":\"Section Background\"},{\"type\":\"textarea\",\"name\":\"Heading\"},{\"type\":\"color\",\"name\":\"Heading Color\"},{\"type\":\"textarea\",\"name\":\"Body Text\"},{\"type\":\"color\",\"name\":\"Body Text Color\"},{\"type\":\"color\",\"name\":\"Body Text Color\"},{\"type\":\"image\",\"name\":\"Image\"},{\"type\":\"text\",\"name\":\"Pc Image Width\"},{\"type\":\"text\",\"name\":\"Phone Image Width\"},{\"type\":\"text\",\"name\":\"Button Text\"},{\"type\":\"text\",\"name\":\"Button Link\"}],\"open\":false},{\"pageId\":\"about-us\",\"type\":\"gallery\",\"settings\":{\"Section Background\":{\"key\":\"Section Background\",\"value\":\"#060913\",\"type\":\"color\"},\"Heading\":{\"key\":\"Heading\",\"value\":\"Showcase\",\"type\":\"textarea\"},\"Heading Color\":{\"key\":\"Heading Color\",\"value\":\"#ededed\",\"type\":\"color\"},\"Intro Text\":{\"key\":\"Intro Text\",\"value\":\"Join us in celebrating the art of self-expression through fashion. Mayanda Empire is more than a brand; it\'s a lifestyle, a community, and an invitation to embrace the extraordinary in your everyday attire.\",\"type\":\"textarea\"},\"Intro Text Color\":{\"key\":\"Intro Text Color\",\"value\":\"#f2f2f2\",\"type\":\"color\"},\"Button Text\":{\"key\":\"Button Text\",\"value\":\"Visit the shop page\",\"type\":\"text\"},\"Button Link\":{\"key\":\"Button Link\",\"value\":\"\\/home\\/shop\",\"type\":\"text\"}},\"isArray\":true,\"inputs\":[{\"type\":\"color\",\"name\":\"Section Background\"},{\"type\":\"textarea\",\"name\":\"Heading\"},{\"type\":\"color\",\"name\":\"Heading Color\"},{\"type\":\"textarea\",\"name\":\"Intro Text\"},{\"type\":\"color\",\"name\":\"Intro Text Color\"},{\"type\":\"text\",\"name\":\"Button Text\"},{\"type\":\"text\",\"name\":\"Button Link\"}],\"open\":false}],\"showOnNav\":\"Yes\",\"link\":\"\\/home\\/about-us\"},{\"id\":\"contact-us\",\"name\":\"Contact Us\",\"sections\":[{\"pageId\":\"contact-us\",\"type\":\"feature-intro1\",\"settings\":{\"Section Background\":{\"key\":\"Section Background\",\"value\":\"#05121a\",\"type\":\"color\"},\"Heading\":{\"key\":\"Heading\",\"value\":\"Contact Us\",\"type\":\"textarea\"},\"Heading Color\":{\"key\":\"Heading Color\",\"value\":\"#ffffff\",\"type\":\"color\"},\"Body Text\":{\"key\":\"Body Text\",\"value\":\"Have questions or want to get in touch with Mayanda Empire Pty Ltd? We\'d love to hear from you! Reach out to us through the following contact information or use the form below to send us a message.\",\"type\":\"textarea\"},\"Body Text Color\":{\"key\":\"Body Text Color\",\"value\":\"#ffffff\",\"type\":\"color\"},\"Button Text\":{\"key\":\"Button Text\",\"value\":\"\",\"type\":\"text\"},\"Button Link\":{\"key\":\"Button Link\",\"value\":\"\",\"type\":\"text\"}},\"isArray\":false,\"inputs\":[{\"type\":\"color\",\"name\":\"Section Background\"},{\"type\":\"textarea\",\"name\":\"Heading\"},{\"type\":\"color\",\"name\":\"Heading Color\"},{\"type\":\"textarea\",\"name\":\"Body Text\"},{\"type\":\"color\",\"name\":\"Body Text Color\"},{\"type\":\"color\",\"name\":\"Body Text Color\"},{\"type\":\"text\",\"name\":\"Button Text\"},{\"type\":\"text\",\"name\":\"Button Link\"}],\"open\":true},{\"pageId\":\"contact-us\",\"type\":\"contact-form\",\"settings\":{\"Section Background\":{\"key\":\"Section Background\",\"value\":\"#0b0504\",\"type\":\"color\"},\"Heading\":{\"key\":\"Heading\",\"value\":\"Have questions or want to get in touch with Mayanda Empire Pty Ltd? We\'d love to hear from you! Reach out to us through the following contact information or use the form below to send us a message.\",\"type\":\"textarea\"},\"Heading Color\":{\"key\":\"Heading Color\",\"value\":\"black\",\"type\":\"color\"},\"Intro Text Color\":{\"key\":\"Intro Text Color\",\"value\":\"black\",\"type\":\"color\"}},\"isArray\":true,\"inputs\":[{\"type\":\"color\",\"name\":\"Section Background\"},{\"type\":\"textarea\",\"name\":\"Heading\"},{\"type\":\"color\",\"name\":\"Heading Color\"},{\"type\":\"color\",\"name\":\"Intro Text Color\"}],\"open\":false}],\"link\":\"\\/home\\/contact-us\",\"showOnNav\":\"Yes\"},{\"id\":\"show-case\",\"name\":\"Show case\",\"sections\":[{\"pageId\":\"show-case\",\"type\":\"gallery\",\"settings\":{\"Section Background\":{\"key\":\"Section Background\",\"value\":\"#ffffff\",\"type\":\"color\"},\"Heading\":{\"key\":\"Heading\",\"value\":\"Our Work\",\"type\":\"textarea\"},\"Heading Color\":{\"key\":\"Heading Color\",\"value\":\"black\",\"type\":\"color\"},\"Intro Text\":{\"key\":\"Intro Text\",\"value\":\"Take a visual journey through our diverse and inspiring photo collection.\",\"type\":\"textarea\"},\"Intro Text Color\":{\"key\":\"Intro Text Color\",\"value\":\"black\",\"type\":\"color\"},\"Button Text\":{\"key\":\"Button Text\",\"value\":\"\",\"type\":\"text\"},\"Button Link\":{\"key\":\"Button Link\",\"value\":\"\\/home\\/our-work\",\"type\":\"text\"}},\"isArray\":true,\"inputs\":[{\"type\":\"color\",\"name\":\"Section Background\"},{\"type\":\"textarea\",\"name\":\"Heading\"},{\"type\":\"color\",\"name\":\"Heading Color\"},{\"type\":\"textarea\",\"name\":\"Intro Text\"},{\"type\":\"color\",\"name\":\"Intro Text Color\"},{\"type\":\"text\",\"name\":\"Button Text\"},{\"type\":\"text\",\"name\":\"Button Link\"}],\"open\":false},{\"pageId\":\"show-case\",\"type\":\"feature-intro1\",\"settings\":{\"Section Background\":{\"key\":\"Section Background\",\"value\":\"#f2f2f2\",\"type\":\"color\"},\"Heading\":{\"key\":\"Heading\",\"value\":\"Start Customizing Your Outfit\\n\\n\",\"type\":\"textarea\"},\"Heading Color\":{\"key\":\"Heading Color\",\"value\":\"black\",\"type\":\"color\"},\"Body Text\":{\"key\":\"Body Text\",\"value\":\"Ready to create your unique Outfit? Click below to access our design tool and begin personalizing your shirt with your \",\"type\":\"textarea\"},\"Body Text Color\":{\"key\":\"Body Text Color\",\"value\":\"black\",\"type\":\"color\"},\"Button Text\":{\"key\":\"Button Text\",\"value\":\"Start now\",\"type\":\"text\"},\"Button Link\":{\"key\":\"Button Link\",\"value\":\"\\/home\\/shop\",\"type\":\"text\"}},\"isArray\":false,\"inputs\":[{\"type\":\"color\",\"name\":\"Section Background\"},{\"type\":\"textarea\",\"name\":\"Heading\"},{\"type\":\"color\",\"name\":\"Heading Color\"},{\"type\":\"textarea\",\"name\":\"Body Text\"},{\"type\":\"color\",\"name\":\"Body Text Color\"},{\"type\":\"text\",\"name\":\"Button Text\"},{\"type\":\"text\",\"name\":\"Button Link\"}],\"open\":true}],\"link\":\"\\/home\\/show-case\",\"showOnNav\":\"Yes\"},{\"id\":\"home\",\"name\":\"Home\",\"sections\":[{\"pageId\":\"home\",\"type\":\"hero-slider\",\"settings\":{\"slides\":{\"key\":\"slides\",\"value\":[{\"text\":\"Wear Your Passion.\",\"image\":\"https:\\/\\/store.tybo.co.za\\/api\\/api\\/upload\\/uploads\\/1749492341leah-hetteberg-IoJFOvbqF3c-unsplash.jpg\",\"subText\":\"Shop authentic jerseys from South Africa\\u2019s top clubs and show the world where your heart belongs.\",\"link\":\"\\/home\\/shop\",\"label\":\"Explore designs.\"},{\"text\":\"Supporters. Not Just Customers.\",\"image\":\"https:\\/\\/store.tybo.co.za\\/api\\/api\\/upload\\/uploads\\/1749492628mauro-lima-a0-eHqz4D_I-unsplash.jpg\",\"subText\":\"Join a movement that celebrates real fans, rewards loyalty, and uplifts local communities with every purchase.\",\"link\":\"\\/home\\/shop\",\"label\":\"Explore designs.\"},{\"text\":\"Game Day, Every Day.\",\"image\":\"https:\\/\\/store.tybo.co.za\\/api\\/api\\/upload\\/uploads\\/1749492669fotos-x737m9hjiUc-unsplash.jpg\",\"subText\":\"Bring the match-day experience home with official gear, bold streetwear, and exclusive supporter benefits.\",\"link\":\"\\/home\\/shop\",\"label\":\"Explore designs.\"}],\"type\":\"slides\"}},\"isArray\":true,\"inputs\":[{\"type\":\"slides\",\"name\":\"slides\"}],\"open\":false},{\"pageId\":\"home\",\"type\":\"featured-categories\",\"settings\":{\"Section Background\":{\"key\":\"Section Background\",\"value\":\"#ffffff\",\"type\":\"color\"},\"Heading\":{\"key\":\"Heading\",\"value\":\"Top categories \",\"type\":\"textarea\"},\"Heading Color\":{\"key\":\"Heading Color\",\"value\":\"#464646\",\"type\":\"color\"},\"Intro Text\":{\"key\":\"Intro Text\",\"value\":\"\",\"type\":\"textarea\"},\"Intro Text Color\":{\"key\":\"Intro Text Color\",\"value\":\"#363636\",\"type\":\"color\"},\"Button Text\":{\"key\":\"Button Text\",\"value\":\"View all categories\",\"type\":\"text\"},\"Button Link\":{\"key\":\"Button Link\",\"value\":\"\\/home\\/categories\",\"type\":\"text\"}},\"isArray\":false,\"inputs\":[{\"type\":\"color\",\"name\":\"Section Background\"},{\"type\":\"textarea\",\"name\":\"Heading\"},{\"type\":\"color\",\"name\":\"Heading Color\"},{\"type\":\"textarea\",\"name\":\"Intro Text\"},{\"type\":\"color\",\"name\":\"Intro Text Color\"},{\"type\":\"text\",\"name\":\"Button Text\"},{\"type\":\"text\",\"name\":\"Button Link\"}],\"open\":false},{\"pageId\":\"home\",\"type\":\"featured-products\",\"settings\":{\"Section Background\":{\"key\":\"Section Background\",\"value\":\"#fbfbfb\",\"type\":\"color\"},\"Heading\":{\"key\":\"Heading\",\"value\":\"Top Selling\",\"type\":\"textarea\"},\"Heading Color\":{\"key\":\"Heading Color\",\"value\":\"#353535\",\"type\":\"color\"},\"Intro Text\":{\"key\":\"Intro Text\",\"value\":\"Welcome to our diverse collection at Sethele Trading Pty Ltd. Our carefully curated assortment brings together the latest trends and timeless classics in fashion, safety clothing, corporate gifts, school uniforms, and sports apparel.\",\"type\":\"textarea\"},\"Intro Text Color\":{\"key\":\"Intro Text Color\",\"value\":\"#383838\",\"type\":\"color\"},\"Button Text\":{\"key\":\"Button Text\",\"value\":\"View all products\",\"type\":\"text\"},\"Button Link\":{\"key\":\"Button Link\",\"value\":\"\\/home\\/shop\",\"type\":\"text\"}},\"isArray\":false,\"inputs\":[{\"type\":\"color\",\"name\":\"Section Background\"},{\"type\":\"textarea\",\"name\":\"Heading\"},{\"type\":\"color\",\"name\":\"Heading Color\"},{\"type\":\"textarea\",\"name\":\"Intro Text\"},{\"type\":\"color\",\"name\":\"Intro Text Color\"},{\"type\":\"text\",\"name\":\"Button Text\"},{\"type\":\"text\",\"name\":\"Button Link\"}],\"open\":false},{\"pageId\":\"home\",\"type\":\"feature-intro1\",\"settings\":{\"Section Background\":{\"key\":\"Section Background\",\"value\":\"#ffffff\",\"type\":\"color\"},\"Heading\":{\"key\":\"Heading\",\"value\":\"Welcome to Mayanda Empire\",\"type\":\"textarea\"},\"Heading Color\":{\"key\":\"Heading Color\",\"value\":\"#1f1f1f\",\"type\":\"color\"},\"Body Text\":{\"key\":\"Body Text\",\"value\":\"We strives to provide trendsetting streetwear that merges comfort and style effortlessly. We aim to redefine your wardrobe with meticulously curated collections, reflecting the pulse of modern fashion.\",\"type\":\"textarea\"},\"Body Text Color\":{\"key\":\"Body Text Color\",\"value\":\"#272727\",\"type\":\"color\"},\"Button Text\":{\"key\":\"Button Text\",\"value\":\"\",\"type\":\"text\"},\"Button Link\":{\"key\":\"Button Link\",\"value\":\"\",\"type\":\"text\"}},\"isArray\":false,\"inputs\":[{\"type\":\"color\",\"name\":\"Section Background\"},{\"type\":\"textarea\",\"name\":\"Heading\"},{\"type\":\"color\",\"name\":\"Heading Color\"},{\"type\":\"textarea\",\"name\":\"Body Text\"},{\"type\":\"color\",\"name\":\"Body Text Color\"},{\"type\":\"color\",\"name\":\"Body Text Color\"},{\"type\":\"text\",\"name\":\"Button Text\"},{\"type\":\"text\",\"name\":\"Button Link\"}],\"open\":true}],\"link\":\"\\/\",\"showOnNav\":\"No\"},{\"id\":\"categories\",\"name\":\"Categories\",\"sections\":[{\"pageId\":\"categories\",\"type\":\"all-categories\",\"settings\":{\"Section Background\":{\"key\":\"Section Background\",\"value\":\"#091f20\",\"type\":\"color\"},\"Heading\":{\"key\":\"Heading\",\"value\":\"Dive into Style: Explore Our Categories\",\"type\":\"textarea\"},\"Heading Color\":{\"key\":\"Heading Color\",\"value\":\"#ffffff\",\"type\":\"color\"},\"Intro Text\":{\"key\":\"Intro Text\",\"value\":\"Whether you\'re drawn to the laid-back charm of hoodies, the versatility of tracksuits, or the timeless appeal of shirts and hats, our collections speak the language of contemporary style.\",\"type\":\"textarea\"},\"Intro Text Color\":{\"key\":\"Intro Text Color\",\"value\":\"#eaeaf0\",\"type\":\"color\"},\"Button Text\":{\"key\":\"Button Text\",\"value\":\"\",\"type\":\"text\"},\"Button Link\":{\"key\":\"Button Link\",\"value\":\"\\/home\\/shop\\/{id}\",\"type\":\"text\"}},\"isArray\":false,\"inputs\":[{\"type\":\"color\",\"name\":\"Section Background\"},{\"type\":\"textarea\",\"name\":\"Heading\"},{\"type\":\"color\",\"name\":\"Heading Color\"},{\"type\":\"textarea\",\"name\":\"Intro Text\"},{\"type\":\"color\",\"name\":\"Intro Text Color\"},{\"type\":\"text\",\"name\":\"Button Text\"},{\"type\":\"text\",\"name\":\"Button Link\"}],\"open\":true}],\"link\":\"\\/home\\/categories\",\"showOnNav\":\"Yes\"},{\"id\":\"account\",\"name\":\"Account\",\"sections\":[],\"link\":\"\\/login\",\"showOnNav\":\"Yes\"}],\"deliveryFees\":[{\"min\":0,\"max\":5,\"value\":100},{\"min\":6,\"max\":15,\"value\":150},{\"min\":16,\"max\":35,\"value\":250}],\"varations\":[{\"name\":\"Choose color\",\"type\":\"Color\",\"options\":[],\"value\":\"Red\"},{\"name\":\"Choose size\",\"type\":\"Size\",\"options\":[],\"value\":\"S\"},{\"name\":\"Choose logo\",\"type\":\"Logo\",\"options\":[],\"value\":\"Classic\"},{\"name\":\"Choose logo position\",\"type\":\"Logo position\",\"options\":[],\"value\":\"C\"},{\"name\":\"Choose logo size\",\"type\":\"Logo size\",\"options\":[],\"value\":\"M\"}],\"logos\":[],\"deliveryFeesTypes\":[{\"id\":\"60u6221x8\",\"name\":\"Paxi 3 - 5 business day\",\"price\":100},{\"id\":\"vvv1ogwie\",\"name\":\"Paxi 7 - 9 business day\",\"price\":60},{\"id\":\"gtlbk7iz2\",\"name\":\"Self collect\",\"price\":0}],\"useWeight\":\"No\",\"noReplyEmail\":\"no-reply@mayandaempire.co.za\",\"webUrl\":\"https:\\/\\/mayandaempire.co.za\",\"enablePayfast\":false,\"enableYoco\":true,\"enableCashTransfer\":true,\"yocoPaymentKeyLive\":\"xxxxx\",\"yocoPaymentKeySandBox\":\"xxxxxxxx\",\"cashTransferBank\":\"Capitec\",\"cashTransferAccount\":\"00000000\",\"cashTransferBranch\":\"470010\",\"cashTransferAccountType\":\"Savings\",\"cashTransferAccountName\":\"Mayanda Empire\",\"enableDemoMode\":false,\"enableProcessingTime\":true,\"processingTime\":\"Your order will be processed upon verification of the payment. Please allow 7 Days for processing and confirmation.\",\"orderPrefix\":\"ORD-\",\"logoSizePc\":100,\"logoSizeMobile\":59}', 'info@mayandaempire.co.za', '+27 72 830 2870', 'https://twitter.com/mayandaempire', '', 'https://twitter.com/mayandaempire', 'https://twitter.com/mayandaempire'),
(11, 'McDonald’s ', 'https://api.instanteats.co.za/api/upload/uploads/17054328946DB95537-6A03-40EC-B8ED-2A41ED6DD2AF.jpeg', '', 'Thavhan', -22.983426, 30.462617, 'https://maps.google.com/?cid=18397882146114513953', '2024-01-16 11:21:52', '', '', '', '', '', '', '', ''),
(12, 'BURGER KING ', 'https://api.instanteats.co.za/api/upload/uploads/1705432923861A9507-017D-4EF3-9D1F-3AF993CFB16C.jpeg', '', 'Thavhan', -22.983426, 30.462617, 'https://maps.google.com/?cid=18397882146114513953', '2024-01-16 11:22:30', '', '', '', '', '', '', '', ''),
(13, 'KFC', 'https://api.instanteats.co.za/api/upload/uploads/1705432962E4991D70-0C14-48B4-AB86-7A1127B402EC.jpeg', '', 'Thavhani ', -22.983426, 30.462617, 'https://maps.google.com/?cid=18397882146114513953', '2024-01-16 11:22:57', '', '', '', '', '', '', '', ''),
(14, 'ROMANS PIZZA', 'https://api.instanteats.co.za/api/upload/uploads/17054329916355C631-1D72-49D8-9C40-AEF0BDDE5278.jpeg', '', 'Thavhan', -22.983426, 30.462617, 'https://maps.google.com/?cid=18397882146114513953', '2024-01-16 11:23:32', '', '', '', '', '', '', '', ''),
(15, 'NANDO’S', 'https://api.instanteats.co.za/api/upload/uploads/17054330310B822E6E-B560-40BE-BC4A-3E8139ECDC35.jpeg', '', 'Thavha', -22.983426, 30.462617, 'https://maps.google.com/?cid=18397882146114513953', '2024-01-16 11:24:27', '', '', '', '', '', '', '', ''),
(16, 'SPUR ', 'https://api.instanteats.co.za/api/upload/uploads/1705433087D50315B2-917C-4794-AA7B-0F552490FF64.jpeg', '', 'Thavhani', -22.983426, 30.462617, 'https://maps.google.com/?cid=18397882146114513953', '2024-01-16 11:25:02', '', '', '', '', '', '', '', ''),
(18, 'WIMPY ', 'https://api.instanteats.co.za/api/upload/uploads/1705434302A087194C-8507-4826-B547-D62AB2D2A3BB.jpeg', '', 'Thavhani', -22.983426, 30.462617, 'https://maps.google.com/?cid=18397882146114513953', '2024-01-16 11:45:21', '', '', '', '', '', '', '', ''),
(20, 'Galitos', 'https://api.instanteats.co.za/api/upload/uploads/1705435384CF60D3B1-A6C9-4DFD-97A9-779C3CB332A4.jpeg', '', 'Thohoyandou calte', -22.977694, 30.456399, 'https://maps.google.com/?cid=11190805546971585235', '2024-01-16 12:03:34', '', '', '', '', '', '', '', ''),
(21, 'MOCHACHOS', 'https://api.instanteats.co.za/api/upload/uploads/17054354242301BF37-DFC6-43B3-B5C8-AB0FD7D42CD3.png', '', 'Thohoyandou ', -22.986119, 30.462641, 'https://maps.google.com/?cid=10691440279373488042', '2024-01-16 12:04:54', '', '', '', '', '', '', '', ''),
(22, 'ROOTS GRILL', 'https://api.instanteats.co.za/api/upload/uploads/1705435504A03CE0DA-AD45-4BF9-8F9C-1193E157883F.jpeg', '', 'Thavh', -22.983426, 30.462617, 'https://maps.google.com/?cid=18397882146114513953', '2024-01-16 12:05:45', '', '', '', '', '', '', '', ''),
(23, 'FISHAWAYS', 'https://api.instanteats.co.za/api/upload/uploads/1705435559C69DD3C0-F63E-431B-94CA-EAAA51A45EA6.jpeg', '', 'Thavha', -22.983426, 30.462617, 'https://maps.google.com/?cid=18397882146114513953', '2024-01-16 12:06:44', '', '', '', '', '', '', '', ''),
(24, 'STEERS', 'https://api.instanteats.co.za/api/upload/uploads/17054356129A25C785-AAFE-4F08-A8BF-A0BA599F13B1.jpeg', '', 'Thavhani', -22.983426, 30.462617, 'https://maps.google.com/?cid=18397882146114513953', '2024-01-16 12:07:08', '', '', '', '', '', '', '', ''),
(25, 'KOTA TOO', 'https://api.instanteats.co.za/api/upload/uploads/1705435666B766C0C8-E557-4638-8A8D-B64905816231.jpeg', '', 'Phangami ', -22.971925, 30.488821, 'https://maps.google.com/?cid=13354480179330734016', '2024-01-16 12:08:13', '', '', '', '', '', '', '', ''),
(26, 'Test', 'https://api.instanteats.co.za/api/upload/uploads/17061058153d-realistic-check-mark-illustration-vector.jpg', '', 'four', -26.018864, 28.006422, 'https://maps.google.com/?cid=11858618954409645194', '2024-01-24 06:17:05', '', '', '', '', '', '', '', '');

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` int NOT NULL,
  `customer_id` int DEFAULT NULL,
  `company_id` int DEFAULT NULL,
  `status` varchar(50) DEFAULT NULL,
  `total_price` decimal(10,2) DEFAULT NULL,
  `order_date` varchar(100) DEFAULT NULL,
  `payment_method` varchar(50) DEFAULT NULL,
  `payment_status` varchar(50) DEFAULT NULL,
  `payment_date_time` varchar(100) DEFAULT NULL,
  `payment_confirmed_by` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `slug` varchar(200) NOT NULL,
  `items` text NOT NULL,
  `metadata` text NOT NULL,
  `order_no` varchar(100) NOT NULL
) ;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`id`, `customer_id`, `company_id`, `status`, `total_price`, `order_date`, `payment_method`, `payment_status`, `payment_date_time`, `payment_confirmed_by`, `created_at`, `slug`, `items`, `metadata`, `order_no`) VALUES
(41, 0, 8, 'order placed', 1600.00, '', 'tranfer', '', '', '', '2025-06-09 20:03:47', '', '[{\"productId\":169,\"options\":[],\"productWeight\":0,\"productImage\":\"https:\\/\\/store.tybo.co.za\\/api\\/api\\/upload\\/uploads\\/1749495076IMG_0696.webp\",\"productPrice\":\"1500.00\",\"productName\":\"ADIDAS REAL MADRID HOME JERSEY 23\\/24\",\"subWeight\":0,\"quantity\":1,\"total\":1500}]', '{\"customer\":{\"id\":0,\"username\":\"Ndumiso\",\"email\":\"mrnnmthembu@gmail.com\",\"metadata\":{\"companyName\":\"\",\"companySlug\":\"\"},\"password\":\"\",\"role\":\"\",\"phone_number\":\"0842529742\",\"address_line_1\":\"101\",\"address_line_2\":\"The W\",\"city\":\"Fourways\",\"dob\":\"\",\"address\":\"2019\",\"latitude\":0,\"longitude\":0,\"url\":\"\",\"created_at\":\"\"},\"items_total\":1500,\"deliveryId\":\"60u6221x8\",\"delivery\":{\"id\":\"60u6221x8\",\"name\":\"Paxi 3 - 5 business day\",\"price\":100},\"deliveryFee\":100,\"deliveryMethod\":\"Paxi 3 - 5 business day\"}', 'ORD-41');

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int NOT NULL,
  `campany_id` int DEFAULT NULL,
  `category_id` int DEFAULT NULL,
  `name` varchar(255) DEFAULT NULL,
  `description` text,
  `price` decimal(10,2) DEFAULT NULL,
  `availability` tinyint(1) DEFAULT NULL,
  `image_url` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `metadata` text NOT NULL,
  `featured` int NOT NULL,
  `on_sale` int NOT NULL,
  `quantity` int NOT NULL,
  `slug` varchar(400) CHARACTER SET latin1 COLLATE latin1_swedish_ci DEFAULT NULL
) ;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `campany_id`, `category_id`, `name`, `description`, `price`, `availability`, `image_url`, `created_at`, `metadata`, `featured`, `on_sale`, `quantity`, `slug`) VALUES
(170, 8, 22, 'KAIZER CHIEFS AWAY JERSEY 24/25', 'This season’s boldest look — black with gold accents. Show your pride for Amakhosi with the official third kit.', 1199.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/1749496974FYUt1k8WsIqLBr0.jpg', '2025-06-09 16:46:08', '{\"options\":[{\"name\":\"Color\",\"type\":\"Color\",\"options\":[]},{\"name\":\"Size\",\"type\":\"Size\",\"options\":[]},{\"name\":\"Size\",\"type\":\"Size\",\"options\":[]}],\"weight\":0,\"type\":\"Simple product\",\"images\":[],\"categories\":[{\"id\":22,\"name\":\"DStv Premiership Teams\",\"slug\":\"dstv-premiership-teams\"}]}', 1, 0, 0, 'kaizer-chiefs-away-jersey-2425-170'),
(178, 8, 22, 'Mamelodi Sundowns FC  2024/25 home jersey ', 'Kabo yellow .\nPuma x M.Sundows give you the trendiest jersey ', 1199.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17495892261000466727.webp', '2025-06-10 21:03:42', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 0, 0, 0, 'mamelodi-sundowns-fc-202425-home-jersey-178'),
(179, 8, 22, 'Mamelodi Sundowns FC  2024/25 away jersey ', 'Kabo yellow .\nPuma x M.Sundows give you the trendiest jersey ', 1199.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17495894531000466729.webp', '2025-06-10 21:04:27', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 0, 0, 0, 'mamelodi-sundowns-fc-202425-away-jersey-179'),
(180, 8, 22, 'Mamelodi Sundowns FC  2024/25 3rd kit jersey ', 'Kabo yellow .\nPuma x M.Sundows give you the trendiest jersey ', 1199.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17495894871000466730.webp', '2025-06-10 21:05:01', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 0, 0, 0, 'mamelodi-sundowns-fc-202425-3rd-kit-jersey-180'),
(181, 8, 22, 'Kaizer chiefs FC  2024/25 home kit jersey ', 'Amakhosi Ajabulile.\nKappa x Kaizer Chiefs FC  combine to give us a piece of art for all khosi nation lovers. \nStay in the game.', 1199.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17495895111000467132.jpg', '2025-06-10 21:06:50', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 0, 0, 0, 'kaizer-chiefs-fc-202425-home-kit-jersey-181'),
(182, 8, 24, 'Arsenal FC home jersey 2025/26', 'The Gunners traditional way prevails. \nThe latest fit on the London streets mate!', 1399.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17495896361000466731.jpg', '2025-06-10 21:09:22', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'arsenal-fc-home-jersey-202526-182'),
(183, 8, 24, 'AC Milan  FC home jersey 2025/26', 'Authenticity kept simple. \nThe latest fit from the Italian powerhouse ', 1399.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17495897741000467133.png', '2025-06-10 21:11:05', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'ac-milan-fc-home-jersey-202526-183'),
(184, 8, 23, 'Black Leopards FC  2024/25 Home Replica ', 'Classic apparel for a Classic team', 699.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17495909231000467148.jpg', '2025-06-10 21:29:50', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 0, 0, 0, 'black-leopards-fc-202425-home-replica-184'),
(185, 8, 23, 'Black Leopards FC  2024/25 Away Replica ', 'Classic apparel for a Classic team', 699.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17495910051000467147.jpg', '2025-06-10 21:30:21', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 0, 0, 0, 'black-leopards-fc-202425-away-replica-185'),
(186, 8, 22, 'Supersport United FC  2024/25 home replica', 'Matsatsantsa a Pitori and their trademark blue kit', 699.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17495910331000467145.jpg', '2025-06-10 21:31:42', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 0, 0, 0, 'supersport-united-fc-202425-home-replica-186'),
(187, 8, 22, 'Supersport United FC  2024/25 away replica', 'Matsatsantsa a Pitori and their new red feared kit ', 699.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17495911091000467146.jpg', '2025-06-10 21:32:24', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 0, 0, 0, 'supersport-united-fc-202425-away-replica-187'),
(188, 8, 22, 'Cape Town  City FC  2024/25 home replica ', 'The citizens and their classic blue  .\nShort sleeve ', 699.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17495911531000467141.jpg', '2025-06-10 21:34:11', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 0, 0, 0, 'cape-town-city-fc-202425-home-replica-188'),
(189, 8, 22, 'Cape Town  City FC  2024/25 away replica ', 'The purple ones \nShort sleeve ', 699.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17495912591000467142.jpg', '2025-06-10 21:34:46', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 0, 0, 0, 'cape-town-city-fc-202425-away-replica-189'),
(190, 8, 22, 'AmaZulu FC  2024/25 Home Replica ', 'Heeebeeee usuthu!!!\nThe classic green and white stripes of the proud Amazulu nation.\nShort sleeve ', 699.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17495912941000467143.jpg', '2025-06-10 21:36:28', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 0, 0, 0, 'amazulu-fc-202425-home-replica-190'),
(191, 8, 22, 'AmaZulu FC  2024/25 Away Replica ', 'Heeebeeee usuthu!!!\nWhite with some green colors. \nShort sleeve ', 699.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17495913951000467144.jpg', '2025-06-10 21:37:25', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 0, 0, 0, 'amazulu-fc-202425-away-replica-191'),
(192, 8, 25, 'Espérance Sportive de Tunis 2025/26 away jersey ', 'The kings of Tunisia \nShort sleeve ', 1499.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17495914671000466789.jpg', '2025-06-10 21:40:50', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'esprance-sportive-de-tunis-202526-away-jersey-192'),
(193, 8, 25, 'Espérance Sportive de Tunis 2025/26 home jersey ', 'The kings of Tunisia \nShort sleeve ', 1499.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17495916611000466790.jpg', '2025-06-10 21:41:17', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'esprance-sportive-de-tunis-202526-home-jersey-193'),
(194, 8, 25, 'Al ahly 2025/26 home jersey ', 'The kings of Egypt \nShort sleeve ', 1499.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17495916871000466792.jpg', '2025-06-10 21:41:58', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'al-ahly-202526-home-jersey-194'),
(195, 8, 25, 'Wydad Casablanca FC 2025/26 home jersey ', 'The kings of Morocco \nShort sleeve ', 1499.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17495917331000466788.jpg', '2025-06-10 21:43:00', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'wydad-casablanca-fc-202526-home-jersey-195'),
(196, 8, 24, 'Bayern Munich 2025/26 away jersey ', 'Kings of the Bundesliga \nShort sleeve ', 1599.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17495917961000466736.webp', '2025-06-10 21:44:41', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'bayern-munich-202526-away-jersey-196'),
(197, 8, 24, 'Manchester City FC  2025/26 Home Jersey ', 'Kings of the England \nShort sleeve ', 2199.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17495918911000467134.png', '2025-06-10 21:45:57', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'manchester-city-fc-202526-home-jersey-197'),
(198, 8, 22, 'TS Galaxy FC 2024/25 Home Replica ', 'Exclusive \nShort sleeve ', 699.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17495919901000002754.jpg', '2025-06-10 21:47:25', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'ts-galaxy-fc-202425-home-replica-198'),
(199, 8, 23, 'Baroka FC C 2024/25 Home Replica ', 'Exclusive \nShort sleeve ', 699.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17495920861000002640.jpg', '2025-06-10 21:48:32', '{\"options\":[],\"weight\":0,\"type\":\"simple\",\"images\":[]}', 1, 0, 50, 'baroka-fc-c-202425-home-replica-199'),
(200, 8, 22, 'Marumo Gallants FC 2024/25 Home Replica ', 'Exclusive \nShort sleeve ', 699.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17495921301000002639.jpg', '2025-06-10 21:49:24', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'marumo-gallants-fc-202425-home-replica-200'),
(201, 8, 22, 'Stellenbosch FC 2024/25 Home Authentic Jersey ', 'Get the exclusive Deal between Le Coq x Stellenbosch FC  jersey \nShort sleeve ', 1199.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17496109261000467153.jpg', '2025-06-11 03:04:14', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'stellenbosch-fc-202425-home-authentic-jersey-201'),
(202, 8, 22, 'Stellenbosch FC 2024/25 Away Authentic Jersey ', 'Get the exclusive Deal between Le Coq x Stellenbosch FC  jersey \nShort sleeve ', 1199.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17496110711000467154.jpg', '2025-06-11 03:04:43', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'stellenbosch-fc-202425-away-authentic-jersey-202'),
(203, 8, 22, 'Durban City FC  2024/25 Home Replica ', 'Get the exclusive merchandise from Lotto x Durban City FC \nShort sleeve ', 699.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17496111021000467167.jpg', '2025-06-11 03:06:14', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'durban-city-fc-202425-home-replica-203'),
(204, 8, 24, 'Chelsea FC  2025/26 Home Jersey ', 'Short sleeve \nNike x Chelsea blue army supporters jersey ', 1499.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17496144381000467182.jpg', '2025-06-11 04:01:53', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'chelsea-fc-202526-home-jersey-204'),
(206, 8, 22, 'Magesi FC  2024/25 Home Replica ', 'Short sleeve jersey of Magesi FC \nThe unique design highlights the beauty of the brand\n', 699.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17496551531000467433.jpg', '2025-06-11 15:20:38', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'magesi-fc-202425-home-replica-206'),
(207, 8, 22, 'Magesi FC  2024/25 Away Replica ', 'Short sleeve jersey of Magesi FC \nThe unique design highlights the beauty of the brand\n', 699.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17496552461000467434.jpg', '2025-06-11 15:20:56', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'magesi-fc-202425-away-replica-207'),
(208, 8, 24, 'Juventus FC new 2025/26 Home Jersey ', 'Short sleeve jersey of Juventus FC \nCan never go wrong with the famous zebra colors with a touch of Pink \n', 1799.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17496552631000467417.jpg', '2025-06-11 15:22:24', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'juventus-fc-new-202526-home-jersey-208'),
(209, 8, 24, 'Internazionale  FC new 2025/26 Home Jersey ', 'Short sleeve jersey of Inter\nFor the brave!\n', 1799.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17496553551000467407.jpg', '2025-06-11 15:23:29', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'internazionale-fc-new-202526-home-jersey-209'),
(210, 8, 24, 'Fiorentina FC new 2025/26 Home Jersey ', 'The new silky purple  effect. \nShort sleeve \n', 1799.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17496554261000467410.jpg', '2025-06-11 15:24:46', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'fiorentina-fc-new-202526-home-jersey-210'),
(211, 8, 24, 'Tottenham Hotspurs FC new 2025/26 Home Jersey ', 'The newly crowned Europa kings!\nShort sleeve \n', 1799.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17496555041000467409.jpg', '2025-06-11 15:26:18', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'tottenham-hotspurs-fc-new-202526-home-jersey-211'),
(212, 8, 24, 'Westham United FC new 2025/26 Home Jersey ', 'Classic kit\nShort sleeve \n', 1799.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17496555901000467411.jpg', '2025-06-11 15:27:07', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'westham-united-fc-new-202526-home-jersey-212'),
(213, 8, 24, 'Atletico de Madrid FC new 2025/26 Away Jersey ', 'Classic kit\nShort sleeve \n', 1799.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17496556371000467402.jpg', '2025-06-11 15:27:55', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'atletico-de-madrid-fc-new-202526-away-jersey-213'),
(214, 8, 24, 'Atletico de Madrid FC new 2025/26 Home Jersey ', 'Classic kit\nShort sleeve \n', 1799.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17496556861000467401.jpg', '2025-06-11 15:28:26', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'atletico-de-madrid-fc-new-202526-home-jersey-214'),
(216, 8, 24, 'Marseille FC new 2025/26 Away  Jersey ', 'Classic kit\nShort sleeve \n', 1799.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17496557251000467415.jpg', '2025-06-11 15:29:28', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'marseille-fc-new-202526-away-jersey-216'),
(217, 8, 24, 'Marseille FC new 2025/26 Home  Jersey ', 'Classic kit\nShort sleeve \n', 1799.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17496557881000467416.jpg', '2025-06-11 15:29:57', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'marseille-fc-new-202526-home-jersey-217'),
(218, 8, 24, 'Borrusia Dortmund FC new 2025/26 Home  Jersey ', 'Classic kit\nShort sleeve \n', 1799.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17496558371000467181.jpg', '2025-06-11 15:31:00', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'borrusia-dortmund-fc-new-202526-home-jersey-218'),
(219, 8, 23, 'University of Pretoria FC (TUKS) 2024/25 Home Replica ', 'The students are back with this amazing classic kit.\nShort sleeve ', 699.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17496638571000467579.jpg', '2025-06-11 17:45:30', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'university-of-pretoria-fc-tuks-202425-home-replica-219'),
(220, 8, 23, 'University of Pretoria FC (TUKS) 2024/25 Away Replica ', 'The students are back with this amazing classic kit.\nShort sleeve ', 699.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17496639441000467584.jpg', '2025-06-11 17:45:53', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'university-of-pretoria-fc-tuks-202425-away-replica-220'),
(221, 8, 24, 'Paris Saint-German FC 2025/26 Home Jersey ', 'New crowned kings of Europe \nVintage design with a new school touch as they should .\nShort sleeve ', 1999.00, 0, 'https://store.tybo.co.za/api/api/upload/uploads/17496774871000467798.jpg', '2025-06-11 21:33:59', '{\"options\":[],\"weight\":0,\"type\":\"simple\"}', 1, 0, 50, 'paris-saint-german-fc-202526-home-jersey-221');

-- --------------------------------------------------------

--
-- Table structure for table `tokens`
--

CREATE TABLE `tokens` (
  `id` int NOT NULL,
  `user_id` varchar(300) DEFAULT NULL,
  `token` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ;

--
-- Dumping data for table `tokens`
--

INSERT INTO `tokens` (`id`, `user_id`, `token`, `created_at`) VALUES
(1, 'mathyess808@gmail.com', 'qxLA1drBD95cIBmBP2AMxtNBpCzXyUyJ27Ts/Rjvmx4=', '2024-01-30 00:49:10'),
(2, 'ndum@ndu.com', 'uv415luzjnqWjgChKJ5vk1szHRg0G9z8S/zNbOwFObs=', '2024-01-30 02:49:40'),
(3, 'mrnnmthembu@gmail.com', '0OlbhgmbpzFzC/d7758b7imeAQY7cqxtLaUPTBWyp5Y=', '2024-04-28 13:24:15'),
(4, 'mrnnmthembu@gmail.com', 'hKiRERnUNkILRA9bDsiCEDusWcajg1AgEdBAIsPqV+g=', '2024-04-28 14:10:10'),
(5, 'mrnnmthembu@gmail.com', 'zpX5tNs+tUOzNjgubdX97IZPsQDMR9phV7dCBMbQpew=', '2024-04-29 00:15:08'),
(6, 'mrnnmthembu@gmail.com', 'ZK1xBscDsD1dGf6x1L6Yb01o4ielaE6tcxzemh+vzC8=', '2024-04-29 00:34:50'),
(7, 'mrnnmthembu@gmail.com', '+EagdGljx2UtXT6Y4vJ1i6MX9L6+ONUcK2CkaDWl06Q=', '2024-04-29 00:38:04'),
(8, 'mrnnmthembu@gmail.com', 'DWbAfzp9BRXdLF6njQbq+GvAVPElYBDaP9zscWsrE0c=', '2024-04-29 01:20:18'),
(9, 'mrnnmthembu@gmail.com', 'bMDlyOOCKrj3mr4i1OnsYWu/qucxazWmjXQvXLhsO/M=', '2024-04-29 01:20:50'),
(10, 'mrnnmthembu@gmail.com', 'INxCYjjFsEDORnMRiIO1GLjL03CZCmaz+79oCzLeodg=', '2024-04-29 01:21:16'),
(11, 'mrnnmthembu@gmail.com', 'bLfhX9W2YvgalP9gieejymyo/GmO7LW8Bdhh+MfkRac=', '2024-04-29 09:36:51'),
(12, 'info@molloklothing.co.za', 'D8Dg+dDKtoKJ6xwrA3FpauMApzaeRcOZ/B5EDNlrz/Q=', '2024-04-29 14:56:40'),
(13, 'info@molloklothing.co.za', 'aJFKCAaHp2yRGO1wPh6Hem+V6ucmqiXWUIuAo2flTiY=', '2024-04-29 14:57:13'),
(14, 'mrnnmthembu@gmail.com', 'ZO/hbhQMoqhkSVXrEzIBKbppUcSJ+IudS5qurq2oOSM=', '2024-04-29 23:27:04'),
(15, 'info@molloklothing.co.za', 'SZS2wc35vIL0Rpfz+iUzOtnz4kHUG/2bv7tOC3ib1Vs=', '2024-04-30 00:48:40'),
(16, 'info@molloklothing.co.za', 'dYZaFM9G3ECIq7pjnAuGhAGezGxGSIRBbnrxxvuAak0=', '2024-04-30 00:49:00'),
(17, 'info@molloklothing.co.za', 'yWhr8ZpjvmAUGWFuhym3DSC+0FfoogXiZv0JpoyaDOk=', '2024-04-30 00:51:38'),
(18, 'john.doe@example.com', 'in8Fi86cqbvom/Psy6n9sHZcjZe9JMRKR1NxQZ6prEc=', '2024-04-30 00:58:43'),
(19, 'john.doe@example.com', 'wkKSr4IgHlRU7GbMeW69B9IzA5dfk0edDXaXKofgi2Y=', '2024-04-30 00:59:01'),
(20, 'info@molloklothing.co.za', 'v9TP6l31DcFjoZ++FndNmapS3/Nc2PP4wmX89bOrzzE=', '2024-04-30 01:03:09'),
(21, 'info@molloklothing.co.za', 'UzBE9cGmIV0Zmmm/o2br1Hiy4VAJE4+z7lSx49PFmag=', '2024-04-30 01:06:01'),
(22, 'info@molloklothing.co.za', 'MEuJR0tYcAqz1N+1PWDfSUexMrIa5rqCGZ+T8by9Y6w=', '2024-04-30 01:09:01'),
(23, 'info@molloklothing.co.za', '82e8WxI7nFrwWdYvkpq5yZQNYPEdFNM0DqYnq/NUchA=', '2024-04-30 01:09:48'),
(24, 'mnisi@ndu-systems.net', 'rD0UF8K5C/2og9pGN7nc5wDoKjwafSmyvq+kuEYWKQk=', '2024-04-30 01:10:30'),
(25, 'mnisi@ndu-systems.net', '80N8IC1674YAwTfloTxjBbRml30jtTsz5/mFYyTcakI=', '2024-04-30 01:12:45'),
(26, 'mrnnmthembu@gmail.com', 'z0J08Z+c8f0NoqZlVq/zfPFV+K5VJ6Sz84muZp3MVDQ=', '2024-04-30 01:14:03'),
(27, 'info@molloklothing.co.za', 'wVcOHyky6fS+HV7/x5eMrndd5yz8dEdRH6J4x/3SxPs=', '2024-04-30 01:15:02'),
(28, 'mrnnmthembu@gmail.com', 'giYnTZslvE1lpXxVtx4SBxbZhk9d0KDMFZlEizHmuhE=', '2024-04-30 01:18:53'),
(29, 'mrnnmthembu@gmail.com', 'XSqH2fOBz1FfWs/81nA9a4Hi+u454+AGurwMb6Eb5M8=', '2024-04-30 12:10:10'),
(30, 'mrnnmthembu@gmail.com', 'MvtEoOtq84SaHVN82rGblHjyrZ5NF9euKKQropCTw+I=', '2024-05-01 12:43:27'),
(31, 'info@molloklothing.co.za', 'eULnQBtCoqEIGqt/vLt5iwx6wBxU8j+2MLHt0SWnNNI=', '2024-05-01 12:55:46'),
(32, 'info@molloklothing.co.za', 'Lxg6NMqbNyxRUVzSzDksmivbsDFvYIEzdder4fvDotQ=', '2024-05-01 12:56:56'),
(33, 'info@molloklothing.co.za', 'zsswfOWfN4eJ9hul5So3yIX/kU+4b2hbbpp5z4V4WX4=', '2024-05-01 12:57:24'),
(34, 'info@molloklothing.co.za', '/zLiDY1Hz0O+Pu13HTTKCjSJJazt16zdHdoiIe04LPg=', '2024-05-01 12:58:42'),
(35, 'mrnnmthembu@gmail.com', 'bcUlFbwMSWYHgSRkQ/NaWmOENcO+MCmhiDEt0W2T19g=', '2024-05-01 13:07:49'),
(36, 'info@molloklothing.co.za', 'cPeZYD5/tvb4GG0v8Qe2B6VD9UHseU9rAiP3MAOYpcM=', '2024-05-01 13:09:13'),
(37, 'info@molloklothing.co.za', 'ax5MBiBhYR4wUEzzS9ZJiOvG1uUeOgkzPB80ziCMhiQ=', '2024-05-01 13:11:05'),
(38, 'mrnnmthembu@gmail.com', 'PZPzLAiw9oiQr/Xa0UNH80dfxQmAT/E+oyepuYapq0U=', '2024-05-01 13:15:19'),
(39, 'mrnnmthembu@gmail.com2', 'yWTAOOiRBPSwEjLKaZ+ofJKrmcWhsOLeEZddvsXM4i8=', '2024-05-01 13:16:09'),
(40, 'info@molloklothing.co.za', 'mYRTcNWmptAV2g/qX+er4dQuIU2k2NaCyUl7QJGZ3mQ=', '2024-05-01 13:23:20'),
(41, 'info@molloklothing.co.za', '6zqx2Kt01XRtX+XLiWtRmZAXQ0T4CViAC48TS8MenjQ=', '2024-05-01 23:51:05'),
(42, 'koenakhomapi@gmail.com', 'fttuW6dYtgJykPHX+lWV4O+81BqgBytYMocN9FNYeGA=', '2024-05-06 05:48:15'),
(43, 'mrnnmthembu@gmail.com', 'oKasGYWqAzRSQMnn0g6Hj+lM2zUdTx5fD/6Fm6mLEBw=', '2024-05-06 07:39:16'),
(44, 'info@molloklothing.co.za', 'sYQyN05jPBYHK73X0QvWQlGSnLC3JR1ibgEd2RHB7Js=', '2024-05-06 07:39:54'),
(45, 'info@molloklothing.co.za', 'xZvD74AN3WVuxiclDbYe6bHl6o/z7gfPgaEk6m1tVI8=', '2024-05-06 08:09:25'),
(46, 'bmasternoah@gmail.com', 'j7/ni91EgMQgu4EjXbw/W9ur3rrzHgIRCHExMPbzvEI=', '2024-05-14 15:40:50'),
(47, 'egouws18@gmail.com', '0YvlO5eyZsT8JGdlP1FAIF1IK/xTYJI9j7lkePn0duk=', '2024-05-20 01:20:59'),
(48, 'dinongolga@gmail.com', 'vJrdnZy166pjCIhEO6P95wbtL3OARCkeR1dn3iipJ1A=', '2024-05-24 03:56:53'),
(49, 'info@molloklothing.co.za', '7q9IR9e7FbyowVI7Hye/jUb95XJ6khYEJTeh7KwXA2o=', '2024-07-03 10:46:34'),
(50, 'thabz1996@gmail.com', 'bTCTxrjZZQ1JblDOQhf48xIqcorTZk5qQ0hSpzr7RMw=', '2024-07-28 14:33:22'),
(51, 'powertisetso@gmail.com', 'voMUr7pAMgRBT+6dLA7TByRNmgohmsuO20PfTmaWYmg=', '2024-10-31 13:01:07'),
(52, 'info@molloklothing.co.za', 'QwsmYsxHEEzFaBbWRKTov/hHOiUcD+THYc1/vFVOdik=', '2025-01-16 05:53:37'),
(53, 'info@molloklothing.co.za', 'xNAVPT3e8EQbh10lVc3oZvvVgABrd9M5or43zcyXcBk=', '2025-01-16 05:54:17'),
(54, 'info@molloklothing.co.za', 'GNUQDqBNS/0bfZDXJxC/dkkfXAV0NCkmNHm5ehYwo+o=', '2025-02-18 22:14:56');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int NOT NULL,
  `username` varchar(255) DEFAULT NULL,
  `email` varchar(255) DEFAULT NULL,
  `password` varchar(255) DEFAULT NULL,
  `role` varchar(50) DEFAULT NULL,
  `phone_number` varchar(20) DEFAULT NULL,
  `address_line_1` varchar(255) DEFAULT NULL,
  `address_line_2` varchar(255) DEFAULT NULL,
  `city` varchar(100) DEFAULT NULL,
  `dob` varchar(50) DEFAULT NULL,
  `address` varchar(255) DEFAULT NULL,
  `latitude` decimal(10,6) DEFAULT NULL,
  `longitude` decimal(10,6) DEFAULT NULL,
  `url` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `username`, `email`, `password`, `role`, `phone_number`, `address_line_1`, `address_line_2`, `city`, `dob`, `address`, `latitude`, `longitude`, `url`, `created_at`) VALUES
(15, 'Ndumiso', 'mrnnmthembu@gmail.com', '$2y$10$FZLZWggkBBai//xBLH93E.Xu5/OeYaUELhcMSIYa7vqG8ZFloZSn6', 'customer', '085254256', 'Unit 6561 Deinfern Estate', '54 Williman Nicole drive', 'Fourways', '', '3000', 0.000000, 0.000000, '', '2024-01-16 07:43:07'),
(41, 'Admin', 'info@molloklothing.co.za', '$2y$10$hCrodtsnh4H.DbBfEw1QBuBaNd5eZK5SEc.FGEWqaKf4qzDpKM/5O', 'admin', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2024-04-30 00:48:40'),
(42, 'John Doe', 'john.doe@example.com', '$2y$10$Hf0EUu3FTHLRC/Kb44r2UuXi0lw0A1nX0TgNPV1gJL./v9Wyge7nu', 'customer', '0842529472', 'G26, 270 Marshall St, City and Suburban, Johannesburg, 2094', 'CBD', 'Mabongeng', NULL, '2191', NULL, NULL, NULL, '2024-04-30 00:58:43'),
(43, 'Ndu 2', 'mrnnmthembu@gmail.com2', '$2y$10$WvAXgOOPdLVTwBUCdemY1eKHMfP99N7KEphjcAt6q1VsB/47BgzZS', 'customer', '432423525', 'dsadsa', 'sadsad', 'dsad', NULL, '32432', NULL, NULL, NULL, '2024-05-01 13:16:09'),
(44, 'Kwena', 'koenakhomapi@gmail.com', '$2y$10$6lzfkndgnQ8dc33VGnUqn.OnoDJSdrA8X.BWR/oDJA0hA/QHaxVhu', 'customer', '0672935483', '40083 Vlakfontein Lengeta 0864', 'Box 344 juno', 'Polokwane', NULL, '700', NULL, NULL, NULL, '2024-05-06 05:48:15'),
(45, 'Tebogo MAGORO ', 'bmasternoah@gmail.com', '$2y$10$J54926u6Kx5iRdRNwWvVZux9iLBjrNAC8OJgKC43Fgr38BnWgrO3S', 'customer', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2024-05-14 15:40:50'),
(46, 'Emmie', 'egouws18@gmail.com', '$2y$10$fBtuQCm/ShfCa1pCAQ7QduxEYkeDjzy8Y7VhmtF/up.T0qaQ1qMVG', 'customer', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2024-05-20 01:20:58'),
(47, 'Dinong Olga ', 'dinongolga@gmail.com', '$2y$10$N0puYcgpQ30lQBFFSmqorOFMDqg6m.6v1vw3vdXOTXgp79aRq5RRy', 'customer', '071 135 3490 ', 'Hwibi Ga Matlala ', 'Stand number 20118', 'Polokwane ', NULL, '700', NULL, NULL, NULL, '2024-05-24 03:56:53'),
(48, 'Tshegofatso Emmanuel Tampane ', 'thabz1996@gmail.com', '$2y$10$O9mC4eUeVjh92jjF3gNOmOLJKBKsccYWMCAwRst7sW13TaOXV7us.', 'customer', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2024-07-28 14:33:22'),
(49, 'Power Rathokolo', 'powertisetso@gmail.com', '$2y$10$ft6mUK5QsmBI.5/Fg9i9WuUpt2kj.ZHazAK41nh4cu0IYsPS1OTYa', 'customer', '0810568372', 'House 30005 khulustam', '388 Boratapelo ', 'Polokwane', NULL, '700', NULL, NULL, NULL, '2024-10-31 13:01:07');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `companies`
--
ALTER TABLE `companies`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `tokens`
--
ALTER TABLE `tokens`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=27;

--
-- AUTO_INCREMENT for table `companies`
--
ALTER TABLE `companies`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=27;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=42;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=222;

--
-- AUTO_INCREMENT for table `tokens`
--
ALTER TABLE `tokens`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=55;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=50;
COMMIT;

