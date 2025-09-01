const fs = require('fs');
const path = require('path');

// Load company configurations
function loadCompanies() {
  try {
    const companiesPath = path.join(__dirname, 'companies.json');
    const companiesContent = fs.readFileSync(companiesPath, 'utf8');
    return JSON.parse(companiesContent);
  } catch (error) {
    console.error('❌ Error loading companies.json:', error.message);
    process.exit(1);
  }
}

// Generate HTML template from company config
function generateHtmlTemplate(company) {
  const seo = company.seo;

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <!-- Basic Meta Tags -->
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />

    <!-- Title and Description Tags -->
    <title>${seo.title}</title>
    <meta name="description" content="${seo.description}" />
    <meta name="keywords" content="${seo.keywords}" />
    <meta name="author" content="${company.name}" />

    <!-- Canonical Tag -->
    <link rel="canonical" href="${company.domain}" />

    <!-- Open Graph Tags -->
    <meta property="og:title" content="${seo.title}" />
    <meta property="og:description" content="${seo.description}" />
    <meta property="og:image" content="${seo.socialImage}" />
    <meta property="og:url" content="${company.domain}" />
    <meta property="og:type" content="website" />

    <!-- Twitter Card Tags -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="${seo.twitterHandle}" />
    <meta name="twitter:title" content="${seo.title}" />
    <meta name="twitter:description" content="${seo.description}" />
    <meta name="twitter:image" content="${seo.socialImage}" />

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
    <link rel="icon" type="image/x-icon" href="${seo.favicon}" />
  </head>
  <body class="dark-scrollbar">
    <app-root></app-root>
  </body>
</html>`;
}

// Update settings.ts with new company configuration
function updateSettings(company) {
  try {
    const settingsPath = path.join(__dirname, '..', 'src', 'settings.ts');
    let settingsContent = fs.readFileSync(settingsPath, 'utf8');

    // Comment out all BASE URLs and remove the api line
    const lines = settingsContent.split('\n');
    const updatedLines = lines.filter(line => {
      // Remove the api line that uses BASE before it's declared
      if (line.includes('export const api = `${BASE}/api/api`;')) {
        return false;
      }
      return true;
    }).map(line => {
      if (line.includes('export const BASE =')) {
        return `// ${line.replace(/^\/\/ /, '')}`;
      }
      return line;
    });

    // Find the first comment line that starts with "export const BASE"
    const firstBaseCommentIndex = updatedLines.findIndex(line => line.includes('// export const BASE ='));

    if (firstBaseCommentIndex !== -1) {
      // Insert the new BASE and api declarations at the beginning
      updatedLines.splice(firstBaseCommentIndex, 0,
        `export const BASE = '${company.baseUrl}';`,
        `export const api = \`\${BASE}/api/api\`;`,
        ''
      );
    }

    // Update COMPANY_ID - find the active one and replace it
    const finalContent = updatedLines.join('\n').replace(
      /^export const COMPANY_ID = \d+;$/m,
      `export const COMPANY_ID = ${company.id};`
    );

    fs.writeFileSync(settingsPath, finalContent, 'utf8');
    console.log(`✅ Updated settings.ts:`);
    console.log(`   BASE: ${company.baseUrl}`);
    console.log(`   COMPANY_ID: ${company.id}`);

  } catch (error) {
    console.error('❌ Error updating settings.ts:', error.message);
    process.exit(1);
  }
}

// Update index.html
function updateIndexHtml(company) {
  try {
    const template = generateHtmlTemplate(company);
    const indexPath = path.join(__dirname, '..', 'src', 'index.html');
    fs.writeFileSync(indexPath, template, 'utf8');

    console.log(`✅ Updated index.html for ${company.name}`);

  } catch (error) {
    console.error('❌ Error updating index.html:', error.message);
    process.exit(1);
  }
}

// Get current active company from settings.ts
function getCurrentCompany() {
  try {
    const settingsPath = path.join(__dirname, '..', 'src', 'settings.ts');
    const settingsContent = fs.readFileSync(settingsPath, 'utf8');

    // Find active BASE URL and COMPANY_ID
    let activeBase = null;
    let activeCompanyId = null;

    const lines = settingsContent.split('\n');
    for (const line of lines) {
      const trimmedLine = line.trim();
      if (trimmedLine.includes('export const BASE =') && !trimmedLine.startsWith('//')) {
        const match = trimmedLine.match(/export const BASE = ['"](.+?)['"];?/);
        if (match) activeBase = match[1];
      }
      if (trimmedLine.includes('export const COMPANY_ID =') && !trimmedLine.startsWith('//')) {
        const match = trimmedLine.match(/export const COMPANY_ID = (\d+);?/);
        if (match) activeCompanyId = parseInt(match[1]);
      }
    }

    return { activeBase, activeCompanyId };

  } catch (error) {
    console.error('❌ Error reading current settings:', error.message);
    return { activeBase: null, activeCompanyId: null };
  }
}

// List all companies
function listCompanies() {
  const companies = loadCompanies();
  const { activeBase, activeCompanyId } = getCurrentCompany();

  console.log('\n🏢 Available Companies:');
  console.log('========================');

  Object.entries(companies.companies).forEach(([key, company]) => {
    const isActive = company.baseUrl === activeBase && company.id === activeCompanyId;
    const activeIndicator = isActive ? '🟢 ACTIVE' : '';

    console.log(`${key}: ${company.name} ${activeIndicator}`);
    console.log(`   🌐 API: ${company.baseUrl}`);
    console.log(`   📱 Domain: ${company.domain}`);
    console.log(`   🆔 ID: ${company.id}`);
    console.log(`   📝 ${company.seo.title}`);
    console.log('');
  });

  // Show local development option
  const localCompany = companies.local;
  const isLocalActive = localCompany.baseUrl === activeBase && localCompany.id === activeCompanyId;
  const localActiveIndicator = isLocalActive ? '🟢 ACTIVE' : '';

  console.log(`local: ${localCompany.name} ${localActiveIndicator}`);
  console.log(`   🌐 API: ${localCompany.baseUrl}`);
  console.log(`   📱 Domain: ${localCompany.domain}`);
  console.log(`   🆔 ID: ${localCompany.id}`);
  console.log('');
}

// Switch to a specific company
function switchToCompany(companyKey) {
  const companies = loadCompanies();

  let company = companies.companies[companyKey] || companies[companyKey];

  if (!company) {
    console.error(`❌ Company '${companyKey}' not found.`);
    console.log('\nAvailable companies:');
    Object.keys(companies.companies).forEach(key => {
      console.log(`  - ${key}`);
    });
    console.log('  - local');
    process.exit(1);
  }

  console.log(`🔄 Switching to: ${company.name}`);
  console.log(`🌐 API Endpoint: ${company.baseUrl}`);
  console.log(`🆔 Company ID: ${company.id}`);
  console.log('');

  // Update both settings.ts and index.html
  updateSettings(company);
  updateIndexHtml(company);

  console.log('');
  console.log(`🎉 Successfully switched to ${company.name}!`);
  console.log(`   Your app will now connect to: ${company.baseUrl}/api/api`);
  console.log(`   And use company data for ID: ${company.id}`);
}

// Update current company (re-generate index.html based on current settings)
function updateCurrent() {
  const companies = loadCompanies();
  const { activeBase, activeCompanyId } = getCurrentCompany();

  if (!activeBase || !activeCompanyId) {
    console.error('❌ Could not determine current company from settings.ts');
    process.exit(1);
  }

  // Find the company that matches current settings
  let currentCompany = null;

  Object.entries(companies.companies).forEach(([key, company]) => {
    if (company.baseUrl === activeBase && company.id === activeCompanyId) {
      currentCompany = company;
    }
  });

  if (!currentCompany && companies.local.baseUrl === activeBase && companies.local.id === activeCompanyId) {
    currentCompany = companies.local;
  }

  if (!currentCompany) {
    console.error(`❌ No company configuration found for:`);
    console.error(`   BASE: ${activeBase}`);
    console.error(`   COMPANY_ID: ${activeCompanyId}`);
    process.exit(1);
  }

  console.log(`🔧 Updating for current company: ${currentCompany.name}`);
  updateIndexHtml(currentCompany);
}

// Command line interface
const command = process.argv[2];
const companyKey = process.argv[3];

switch (command) {
  case 'switch':
    if (!companyKey) {
      console.error('❌ Please provide a company key: npm run company:switch scentaholics');
      console.log('\nAvailable companies:');
      listCompanies();
      process.exit(1);
    }
    switchToCompany(companyKey);
    break;

  case 'list':
    listCompanies();
    break;

  case 'current':
    const { activeBase, activeCompanyId } = getCurrentCompany();
    console.log(`🔍 Current Configuration:`);
    console.log(`   BASE: ${activeBase}`);
    console.log(`   COMPANY_ID: ${activeCompanyId}`);
    break;

  case 'update':
  default:
    updateCurrent();
    break;
}
