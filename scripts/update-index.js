const fs = require('fs');
const path = require('path');

// Company ID to HTML template mapping
const COMPANY_TEMPLATES = {
  1: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <!-- Basic Meta Tags -->
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <!-- Title and Description Tags -->
    <title>Sethele Trading Pty Ltd: Your Destination for Personalized Excellence</title>

    <!-- Canonical Tag -->
    <link rel="canonical" href="https://www.setheletrading.com" />

    <!-- Open Graph Tags -->
    <meta property="og:title" content="Sethele Trading Pty Ltd: Your Destination for Personalized Excellence">
    <meta property="og:description" content="Explore personalized school uniforms, safety clothing, corporate gifts, and sports apparel at Sethele Trading Pty Ltd. Elevate your style, safety, and success with our curated collections.">
    <meta property="og:image" content="URL_TO_YOUR_SOCIAL_MEDIA_SHARE_IMAGE">
    <meta property="og:url" content="https://www.setheletrading.com">

    <!-- Twitter Card Tags -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:site" content="@YourTwitterHandle">
    <meta name="twitter:title" content="Sethele Trading Pty Ltd: Your Destination for Personalized Excellence">
    <meta name="twitter:description" content="Explore personalized school uniforms, safety clothing, corporate gifts, and sports apparel at Sethele Trading Pty Ltd. Elevate your style, safety, and success with our curated collections.">
    <meta name="twitter:image" content="https://store.tybo.co.za/api/api/upload/uploads/17068461691701598728.webp">

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap"
      rel="stylesheet"
    />
    <base href="/" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" type="image/x-icon" href="favicon.ico" />
  </head>
  <body class="dark-scrollbar">
    <app-root></app-root>
  </body>
</html>`,

  2: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <!-- Basic Meta Tags -->
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <!-- Title and Description Tags -->
    <title>Mollo Klothing - Your Streetwear Destination</title>
    <meta
      name="description"
      content="Explore Mollo Klothing's unique streetwear collections, featuring hoodies, tracksuits, shirts, hats, and more. Elevate your style with comfort and individuality."
    />
    <!-- Canonical Tag -->
    <link rel="canonical" href="https://www.molloklothing.com" />

    <meta
      property="og:image"
      content="https://molloklothing.co.za/og-image.jpg"
    />
    <meta property="og:url" content="https://molloklothing.co.za/page-url" />
    <meta property="og:type" content="website" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@MolloKlothing" />
    <meta
      name="twitter:title"
      content="Mollo Klothing - Your Streetwear Destination"
    />
    <meta
      name="twitter:description"
      content="Explore Mollo Klothing's unique streetwear collections, featuring hoodies, tracksuits, shirts, hats, and more. Elevate your style with comfort and individuality."
    />
    <meta
      name="twitter:image"
      content="https://molloklothing.co.za/twitter-card-image.jpg"
    />

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap"
      rel="stylesheet"
    />
    <base href="/" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" type="image/x-icon" href="favicon.ico" />
  </head>
  <body class="dark-scrollbar">
    <app-root></app-root>
  </body>
</html>`,

  3: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <!-- Basic Meta Tags -->
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <!-- Title and Description Tags -->
    <title>Tybo Solution - Discover Unique Fashion in South Africa</title>
    <meta name="description" content="Discover unique styles on Tybo Solution, connecting you with talented fashion designers. Explore ready-to-wear masterpieces and personalized designs tailored just for you.">
    <meta name="keywords" content="Tybo Solution, fashion, designers, ready-to-wear, custom designs, unique styles">
    <meta name="author" content="Tybo Solutions Team">
    <!-- Canonical Tag -->
    <link rel="canonical" href="https://www.tybofashion.com" />

    <meta
      property="og:image"
      content="https://tybofashion.co.za/og-image.jpg"
    />
    <meta property="og:url" content="https://tybofashion.co.za/page-url" />
    <meta property="og:type" content="website" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@tybofashion" />
    <meta
      name="twitter:title"
      content="Tybo Fashion"
    />

    <meta
      name="twitter:image"
      content="https://tybofashion.co.za/twitter-card-image.jpg"
    />

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap"
      rel="stylesheet"
    />
    <base href="/" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" type="image/x-icon" href="favicon.ico" />
  </head>
  <body class="dark-scrollbar">
    <app-root></app-root>
  </body>
</html>`,

  4: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8" />
    <!-- Basic Meta Tags -->
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <!-- Title and Description Tags -->
    <title>Eye in the Sky - CCTV and Automation Specialists</title>
    <meta name="description" content="Eye in the Sky specializes in CCTV sales, installation, and automation solutions. Discover high-quality security and automation products tailored to your needs." />
    <meta name="keywords" content="Eye in the Sky, CCTV, automation specialists, security systems, installation, smart home technology" />
    <meta name="author" content="Eye in the Sky Team" />
    <!-- Canonical Tag -->
    <link rel="canonical" href="https://www.eyeinthesky.com" />

    <meta property="og:image" content="https://eyeinthesky.com/og-image.jpg" />
    <meta property="og:url" content="https://eyeinthesky.com/page-url" />
    <meta property="og:type" content="website" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@eyeinthesky" />
    <meta name="twitter:title" content="Eye in the Sky - CCTV and Automation Specialists" />
    <meta name="twitter:image" content="https://eyeinthesky.com/twitter-card-image.jpg" />

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap"
      rel="stylesheet"
    />
    <base href="/" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" type="image/x-icon" href="favicon.ico" />
</head>
<body class="dark-scrollbar">
    <app-root></app-root>
</body>
</html>`,

  5: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <!-- Basic Meta Tags -->
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <!-- Title and Description Tags -->
    <title>Scentaholics - Your Luxury Perfume Destination</title>
    <meta
      name="description"
      content="Discover luxury perfumes at affordable rates and elevate your fragrance experience with Scentaholics. Explore our unique collection and learn about perfume trends and application techniques."
    />

    <!-- Canonical Tag -->
    <link rel="canonical" href="https://www.scentaholics.com" />

    <!-- Open Graph Tags -->
    <meta property="og:image" content="https://scentaholics.com/og-image.jpg" />
    <meta property="og:url" content="https://scentaholics.com/page-url" />
    <meta property="og:type" content="website" />

    <!-- Twitter Card Tags -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@Scentaholics" />
    <meta
      name="twitter:title"
      content="Scentaholics - Your Luxury Perfume Destination"
    />
    <meta
      name="twitter:description"
      content="Discover luxury perfumes at affordable rates and elevate your fragrance experience with Scentaholics. Explore our unique collection and learn about perfume trends and application techniques."
    />
    <meta
      name="twitter:image"
      content="https://scentaholics.com/twitter-card-image.jpg"
    />

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap"
      rel="stylesheet"
    />

    <base href="/" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" type="image/x-icon" href="favicon.ico" />
  </head>
  <body class="dark-scrollbar">
    <app-root></app-root>
  </body>
</html>`,

  6: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <!-- Basic Meta Tags -->
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <!-- Title and Description Tags -->
    <title>Niche Trading: Premium Outdoor Furniture & Custom Branding</title>

    <!-- Canonical Tag -->
    <link rel="canonical" href="https://www.nichetrading.com" />

    <!-- Open Graph Tags -->
    <meta property="og:title" content="Niche Trading: Premium Outdoor Furniture & Custom Branding">
    <meta property="og:description" content="Discover luxury foldable wooden chairs, branded seating, and premium outdoor furniture. Perfect for events, poolside relaxation, and business promotions.">
    <meta property="og:image" content="URL_TO_YOUR_SOCIAL_MEDIA_SHARE_IMAGE">
    <meta property="og:url" content="https://www.nichetrading.com">

    <!-- Twitter Card Tags -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:site" content="@YourTwitterHandle">
    <meta name="twitter:title" content="Niche Trading: Premium Outdoor Furniture & Custom Branding">
    <meta name="twitter:description" content="Discover luxury foldable wooden chairs, branded seating, and premium outdoor furniture. Perfect for events, poolside relaxation, and business promotions.">
    <meta name="twitter:image" content="https://YOUR_IMAGE_URL_HERE">

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap"
      rel="stylesheet"
    />

    <base href="/" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" type="image/x-icon" href="favicon.ico" />
  </head>
  <body class="dark-scrollbar">
    <app-root></app-root>
  </body>
</html>`,

  7: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <!-- Basic Meta Tags -->
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <!-- Title and Description Tags -->
    <title>Custom Threads Co. | Premium Printed T-Shirts & Apparel</title>
    <meta name="description" content="Custom Threads Co. offers high-quality, custom-printed t-shirts and trendy apparel. Create your unique style or shop our curated collections. Fast nationwide delivery!">

    <!-- Canonical Tag -->
    <link rel="canonical" href="https://www.customthreadsco.com" />

    <!-- Open Graph Tags -->
    <meta property="og:title" content="Custom Threads Co. | Premium Printed T-Shirts & Apparel">
    <meta property="og:description" content="Design your own custom t-shirts or shop our trendy collections. High-quality printing and fast nationwide delivery. Express yourself with Custom Threads Co.!">
    <meta property="og:image" content="https://www.customthreadsco.com/images/social-share.jpg">
    <meta property="og:url" content="https://www.customthreadsco.com">
    <meta property="og:type" content="website">

    <!-- Twitter Card Tags -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:site" content="@CustomThreadsCo">
    <meta name="twitter:title" content="Custom Threads Co. | Premium Printed T-Shirts & Apparel">
    <meta name="twitter:description" content="Design your own custom t-shirts or shop our trendy collections. High-quality printing and fast nationwide delivery. Express yourself with Custom Threads Co.!">
    <meta name="twitter:image" content="https://www.customthreadsco.com/images/social-share.jpg">

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap"
      rel="stylesheet"
    />

    <!-- Base URL -->
    <base href="/" />

    <!-- Favicon -->
    <link rel="icon" type="image/x-icon" href="favicon.ico" />
  </head>
  <body class="dark-scrollbar">
    <app-root></app-root>
  </body>
</html>`,

  8: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <!-- Basic Meta Tags -->
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <!-- Title and Description Tags -->
    <title>Mayanda Empire | Authentic South African Football Merchandise</title>
    <meta name="description" content="Mayanda Empire is South Africa's movement for authentic football merchandise, connecting supporters to their clubs with official gear, community impact, and match-day experiences. Shop jerseys, apparel, and streetwear that empower real fans.">

    <!-- Canonical Tag -->
    <link rel="canonical" href="https://www.mayandaempire.co.za" />

    <!-- Open Graph Tags -->
    <meta property="og:title" content="Mayanda Empire | Authentic South African Football Merchandise" />
    <meta property="og:description" content="Proudly black-owned, Mayanda Empire offers genuine football jerseys and supporter gear for South Africa's top clubs. Every sale uplifts local communities and celebrates real football passion." />
    <meta property="og:image" content="https://www.mayandaempire.co.za/images/social-share.jpg" />
    <meta property="og:url" content="https://www.mayandaempire.co.za" />
    <meta property="og:type" content="website" />

    <!-- Twitter Card Tags -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@MayandaEmpire" />
    <meta name="twitter:title" content="Mayanda Empire | Authentic South African Football Merchandise" />
    <meta name="twitter:description" content="Connecting real fans with authentic football gear, exclusive supporter rewards, and a movement that gives back. Join Mayanda Empire and feel the match-day spirit every day." />
    <meta name="twitter:image" content="https://www.mayandaempire.co.za/images/social-share.jpg" />

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap"
      rel="stylesheet"
    />

    <!-- Base URL -->
    <base href="/" />

    <!-- Favicon -->
    <link rel="icon" type="image/x-icon" href="favicon.ico" />
  </head>
  <body class="dark-scrollbar">
    <app-root></app-root>
  </body>
</html>`,

  // Default template for any missing company IDs
  10: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <!-- Basic Meta Tags -->
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <!-- Title and Description Tags -->
    <title>Scentaholics - Your Luxury Perfume Destination</title>
    <meta
      name="description"
      content="Discover luxury perfumes at affordable rates and elevate your fragrance experience with Scentaholics. Explore our unique collection and learn about perfume trends and application techniques."
    />

    <!-- Canonical Tag -->
    <link rel="canonical" href="https://www.scentaholics.com" />

    <!-- Open Graph Tags -->
    <meta property="og:image" content="https://scentaholics.com/og-image.jpg" />
    <meta property="og:url" content="https://scentaholics.com/page-url" />
    <meta property="og:type" content="website" />

    <!-- Twitter Card Tags -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@Scentaholics" />
    <meta
      name="twitter:title"
      content="Scentaholics - Your Luxury Perfume Destination"
    />
    <meta
      name="twitter:description"
      content="Discover luxury perfumes at affordable rates and elevate your fragrance experience with Scentaholics. Explore our unique collection and learn about perfume trends and application techniques."
    />
    <meta
      name="twitter:image"
      content="https://scentaholics.com/twitter-card-image.jpg"
    />

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Outfit:wght@100..900&display=swap"
      rel="stylesheet"
    />

    <base href="/" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="icon" type="image/x-icon" href="favicon.ico" />
  </head>
  <body class="dark-scrollbar">
    <app-root></app-root>
  </body>
</html>`
};

function getCompanyIdFromSettings() {
  try {
    // Read the settings.ts file (go up one directory from scripts folder)
    const settingsPath = path.join(__dirname, '..', 'src', 'settings.ts');
    const settingsContent = fs.readFileSync(settingsPath, 'utf8');

    // Split into lines and find the active (non-commented) COMPANY_ID line
    const lines = settingsContent.split('\n');
    for (const line of lines) {
      const trimmedLine = line.trim();
      // Look for uncommented lines with COMPANY_ID
      if (trimmedLine.includes('export const COMPANY_ID =') && !trimmedLine.startsWith('//')) {
        const match = trimmedLine.match(/export const COMPANY_ID = (\d+);?/);
        if (match) {
          return parseInt(match[1]);
        }
      }
    }

    throw new Error('Active COMPANY_ID not found in settings.ts');
  } catch (error) {
    console.error('Error reading COMPANY_ID from settings.ts:', error.message);
    process.exit(1);
  }
}

function updateIndexHtml() {
  try {
    const companyId = getCompanyIdFromSettings();
    console.log(`🔧 Detected COMPANY_ID: ${companyId}`);

    const template = COMPANY_TEMPLATES[companyId];

    if (!template) {
      console.error(`❌ No HTML template found for COMPANY_ID: ${companyId}`);
      console.log('Available company IDs:', Object.keys(COMPANY_TEMPLATES).join(', '));
      process.exit(1);
    }

    // Write the template to index.html (go up one directory from scripts folder)
    const indexPath = path.join(__dirname, '..', 'src', 'index.html');
    fs.writeFileSync(indexPath, template, 'utf8');

    console.log(`✅ Successfully updated index.html for company ID: ${companyId}`);

    // Extract company name from title for confirmation
    const titleMatch = template.match(/<title>(.*?)<\/title>/);
    const companyName = titleMatch ? titleMatch[1] : 'Unknown Company';
    console.log(`🏢 Company: ${companyName}`);

  } catch (error) {
    console.error('❌ Error updating index.html:', error.message);
    process.exit(1);
  }
}

// Run the script
updateIndexHtml();
