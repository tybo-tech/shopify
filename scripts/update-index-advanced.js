const fs = require('fs');
const path = require('path');

const COMPANY_CONFIGS = {
  1: {
    name: "Sethele Trading Pty Ltd",
    domain: "https://www.setheletrading.com",
    title: "Sethele Trading Pty Ltd: Your Destination for Personalized Excellence",
    description: "Explore personalized school uniforms, safety clothing, corporate gifts, and sports apparel at Sethele Trading Pty Ltd. Elevate your style, safety, and success with our curated collections.",
    twitterHandle: "@YourTwitterHandle",
    socialImage: "https://store.tybo.co.za/api/api/upload/uploads/17068461691701598728.webp"
  },
  2: {
    name: "Mollo Klothing",
    domain: "https://www.molloklothing.com",
    title: "Mollo Klothing - Your Streetwear Destination",
    description: "Explore Mollo Klothing's unique streetwear collections, featuring hoodies, tracksuits, shirts, hats, and more. Elevate your style with comfort and individuality.",
    twitterHandle: "@MolloKlothing",
    socialImage: "https://molloklothing.co.za/og-image.jpg"
  },
  3: {
    name: "Tybo Solution",
    domain: "https://www.tybofashion.com",
    title: "Tybo Solution - Discover Unique Fashion in South Africa",
    description: "Discover unique styles on Tybo Solution, connecting you with talented fashion designers. Explore ready-to-wear masterpieces and personalized designs tailored just for you.",
    twitterHandle: "@tybofashion",
    socialImage: "https://tybofashion.co.za/og-image.jpg"
  },
  4: {
    name: "Eye in the Sky",
    domain: "https://www.eyeinthesky.com",
    title: "Eye in the Sky - CCTV and Automation Specialists",
    description: "Eye in the Sky specializes in CCTV sales, installation, and automation solutions. Discover high-quality security and automation products tailored to your needs.",
    twitterHandle: "@eyeinthesky",
    socialImage: "https://eyeinthesky.com/og-image.jpg"
  },
  5: {
    name: "Scentaholics",
    domain: "https://www.scentaholics.com",
    title: "Scentaholics - Your Luxury Perfume Destination",
    description: "Discover luxury perfumes at affordable rates and elevate your fragrance experience with Scentaholics. Explore our unique collection and learn about perfume trends and application techniques.",
    twitterHandle: "@Scentaholics",
    socialImage: "https://scentaholics.com/og-image.jpg"
  },
  6: {
    name: "Niche Trading",
    domain: "https://www.nichetrading.com",
    title: "Niche Trading: Premium Outdoor Furniture & Custom Branding",
    description: "Discover luxury foldable wooden chairs, branded seating, and premium outdoor furniture. Perfect for events, poolside relaxation, and business promotions.",
    twitterHandle: "@YourTwitterHandle",
    socialImage: "URL_TO_YOUR_SOCIAL_MEDIA_SHARE_IMAGE"
  },
  7: {
    name: "Custom Threads Co.",
    domain: "https://www.customthreadsco.com",
    title: "Custom Threads Co. | Premium Printed T-Shirts & Apparel",
    description: "Custom Threads Co. offers high-quality, custom-printed t-shirts and trendy apparel. Create your unique style or shop our curated collections. Fast nationwide delivery!",
    twitterHandle: "@CustomThreadsCo",
    socialImage: "https://www.customthreadsco.com/images/social-share.jpg"
  },
  8: {
    name: "Mayanda Empire",
    domain: "https://www.mayandaempire.co.za",
    title: "Mayanda Empire | Authentic South African Football Merchandise",
    description: "Mayanda Empire is South Africa's movement for authentic football merchandise, connecting supporters to their clubs with official gear, community impact, and match-day experiences. Shop jerseys, apparel, and streetwear that empower real fans.",
    twitterHandle: "@MayandaEmpire",
    socialImage: "https://www.mayandaempire.co.za/images/social-share.jpg"
  },
  10: {
    name: "Scentaholics",
    domain: "https://www.scentaholics.com",
    title: "Scentaholics - Your Luxury Perfume Destination",
    description: "Discover luxury perfumes at affordable rates and elevate your fragrance experience with Scentaholics. Explore our unique collection and learn about perfume trends and application techniques.",
    twitterHandle: "@Scentaholics",
    socialImage: "https://scentaholics.com/og-image.jpg"
  }
};

function generateHtmlTemplate(config) {
  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <!-- Basic Meta Tags -->
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <!-- Title and Description Tags -->
    <title>${config.title}</title>
    <meta name="description" content="${config.description}" />

    <!-- Canonical Tag -->
    <link rel="canonical" href="${config.domain}" />

    <!-- Open Graph Tags -->
    <meta property="og:title" content="${config.title}" />
    <meta property="og:description" content="${config.description}" />
    <meta property="og:image" content="${config.socialImage}" />
    <meta property="og:url" content="${config.domain}" />
    <meta property="og:type" content="website" />

    <!-- Twitter Card Tags -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="${config.twitterHandle}" />
    <meta name="twitter:title" content="${config.title}" />
    <meta name="twitter:description" content="${config.description}" />
    <meta name="twitter:image" content="${config.socialImage}" />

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
</html>`;
}

function getCompanyIdFromSettings() {
  try {
    const settingsPath = path.join(__dirname, '..', 'src', 'settings.ts');
    const settingsContent = fs.readFileSync(settingsPath, 'utf8');

    const lines = settingsContent.split('\n');
    for (const line of lines) {
      const trimmedLine = line.trim();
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

function switchCompany(newCompanyId) {
  try {
    const settingsPath = path.join(__dirname, '..', 'src', 'settings.ts');
    let settingsContent = fs.readFileSync(settingsPath, 'utf8');

    // Comment out all COMPANY_ID lines and add the new one
    const lines = settingsContent.split('\n');
    const updatedLines = lines.map(line => {
      if (line.includes('COMPANY_ID =')) {
        return line.startsWith('//') ? line : `// ${line}`;
      }
      return line;
    });

    // Add the new active company ID
    const insertIndex = updatedLines.findIndex(line => line.includes('COMPANY_ID ='));
    if (insertIndex !== -1) {
      updatedLines.splice(insertIndex, 0, `export const COMPANY_ID = ${newCompanyId};`);
    }

    fs.writeFileSync(settingsPath, updatedLines.join('\n'), 'utf8');
    console.log(`🔄 Switched to COMPANY_ID: ${newCompanyId}`);

  } catch (error) {
    console.error('Error switching company:', error.message);
    process.exit(1);
  }
}

function updateIndexHtml() {
  try {
    const companyId = getCompanyIdFromSettings();
    console.log(`🔧 Detected COMPANY_ID: ${companyId}`);

    const config = COMPANY_CONFIGS[companyId];

    if (!config) {
      console.error(`❌ No configuration found for COMPANY_ID: ${companyId}`);
      console.log('Available company IDs:', Object.keys(COMPANY_CONFIGS).join(', '));
      console.log('💡 You can add a new company configuration in scripts/update-index-advanced.js');
      process.exit(1);
    }

    const template = generateHtmlTemplate(config);

    const indexPath = path.join(__dirname, '..', 'src', 'index.html');
    fs.writeFileSync(indexPath, template, 'utf8');

    console.log(`✅ Successfully updated index.html for company ID: ${companyId}`);
    console.log(`🏢 Company: ${config.name}`);
    console.log(`🌐 Domain: ${config.domain}`);

  } catch (error) {
    console.error('❌ Error updating index.html:', error.message);
    process.exit(1);
  }
}

function listCompanies() {
  console.log('\n🏢 Available Companies:');
  console.log('========================');

  Object.entries(COMPANY_CONFIGS).forEach(([id, config]) => {
    console.log(`${id}: ${config.name}`);
    console.log(`   📍 ${config.domain}`);
    console.log(`   📝 ${config.title}`);
    console.log('');
  });
}

// Command line interface
const command = process.argv[2];
const companyId = process.argv[3];

switch (command) {
  case 'switch':
    if (!companyId) {
      console.error('❌ Please provide a company ID: node scripts/update-index-advanced.js switch <company_id>');
      process.exit(1);
    }
    switchCompany(parseInt(companyId));
    updateIndexHtml();
    break;

  case 'list':
    listCompanies();
    break;

  case 'update':
  default:
    updateIndexHtml();
    break;
}
