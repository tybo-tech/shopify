# 🚀 Multi-Tenant Company Management System - Step-by-Step Guide

## 📋 Table of Contents
1. [Quick Start](#quick-start)
2. [Understanding the System](#understanding-the-system)
3. [Daily Workflow](#daily-workflow)
4. [Adding New Companies](#adding-new-companies)
5. [Troubleshooting](#troubleshooting)
6. [Advanced Usage](#advanced-usage)


## 🏃‍♂️ Quick Start

### Step 1: Check Available Companies
```bash
npm run company:list
```
**What this does:** Shows all configured companies with their IDs, names, and domains.

### Step 2: Switch to Desired Company
```bash
# Example: Switch to company ID 2 (Mollo Klothing)
npm run company:switch 2
```
**What this does:** Updates `settings.ts` with the new COMPANY_ID and generates the correct index.html.

### Step 3: Build Your Project
```bash
npm run build
```
**What this does:** Builds your Angular project with the correct company metadata automatically applied.

---

## 🧠 Understanding the System

### How It Works
1. **Company Configuration**: Each company has metadata stored in `scripts/company-config.json`
2. **Active Company**: Set via `COMPANY_ID` in `src/settings.ts`
3. **Automatic Generation**: Scripts read the COMPANY_ID and generate the correct `index.html`
4. **Build Integration**: Happens automatically during build process

### File Structure
```
your-project/
├── src/
│   ├── index.html          # Auto-generated (don't edit manually)
│   └── settings.ts         # Contains active COMPANY_ID
├── scripts/
│   ├── update-index.js     # Main automation script
│   ├── company-config.json # Company configurations
│   └── README.md          # This guide
└── package.json           # Contains npm scripts
```

---

## 📅 Daily Workflow

### Scenario 1: Building for a Specific Company

**Step 1: Check Current Company**
```bash
npm run company:list
```
Look for the currently active company in your terminal output.

**Step 2: Switch if Needed**
```bash
# If you need to switch to company ID 5 (Scentaholics)
npm run company:switch 5
```

**Step 3: Verify the Switch**
```bash
# Check that settings.ts was updated
# You should see: export const COMPANY_ID = 5;
```

**Step 4: Build for Production**
```bash
npm run build:prod
```

### Scenario 2: Development with Different Companies

**For Development Server:**
```bash
# 1. Switch company
npm run company:switch 3

# 2. Start development server
npm start
```

**For Quick Testing:**
```bash
# Just update index.html without building
npm run update-index
```

---

## ➕ Adding New Companies

### Method 1: Using Configuration File (Recommended)

**Step 1: Open Configuration**
Edit `scripts/company-config.json`

**Step 2: Add New Company**
```json
{
  "companies": {
    "11": {
      "name": "Your New Company",
      "domain": "https://www.yournewcompany.com",
      "title": "Your New Company - Amazing Products",
      "description": "Your company description for SEO and social media sharing.",
      "twitterHandle": "@yournewcompany",
      "socialImage": "https://www.yournewcompany.com/og-image.jpg"
    }
  }
}
```

**Step 3: Test the New Company**
```bash
# List companies to verify it's added
npm run company:list

# Switch to the new company
npm run company:switch 11

# Build to test
npm run build
```

### Method 2: Using Script File

**Step 1: Open Script**
Edit `scripts/update-index.js`

**Step 2: Add to COMPANY_TEMPLATES**
Add a new entry with your company's HTML template.

---

## 🚨 Troubleshooting

### Problem: "No HTML template found for COMPANY_ID: X"

**Cause:** The company ID doesn't exist in the configuration.

**Solution:**
```bash
# 1. Check available companies
npm run company:list

# 2. Use an existing ID or add the missing company
npm run company:switch 1  # Use existing company
```

### Problem: "Active COMPANY_ID not found in settings.ts"

**Cause:** No uncommented COMPANY_ID line in settings.ts.

**Solution:**
```bash
# Check settings.ts file and ensure you have:
export const COMPANY_ID = 1;  # Uncommented line
```

### Problem: Build fails after switching companies

**Cause:** Possible syntax error in settings.ts.

**Solution:**
```bash
# 1. Check settings.ts for syntax errors
# 2. Manually fix if needed
# 3. Try switch again
npm run company:switch 1
```

### Problem: Wrong metadata appears on website

**Cause:** Index.html wasn't updated or build cache issue.

**Solution:**
```bash
# 1. Force update index.html
npm run update-index

# 2. Clean build
rm -rf dist/
npm run build
```

---

## 🔧 Advanced Usage

### Custom Build Commands

**Build with Specific Company (One Command):**
```bash
# Switch and build in one go
npm run company:switch 2 && npm run build:prod
```

**Deploy Different Companies:**
```bash
# Deploy Sethele Trading
npm run company:switch 1 && npm run build:prod
# Upload dist/ to setheletrading.com

# Deploy Mollo Klothing  
npm run company:switch 2 && npm run build:prod
# Upload dist/ to molloklothing.com
```

### Batch Operations

**Check All Company Configurations:**
```bash
# List all companies with details
npm run company:list
```

**Quick Company Testing:**
```bash
# Test multiple companies quickly
for id in 1 2 3 4 5; do
  echo "Testing Company $id"
  npm run company:switch $id
  npm run build
done
```

### Environment-Specific Workflows

**Development:**
```bash
npm run company:switch 1  # Use test company
npm start                 # Start dev server
```

**Staging:**
```bash
npm run company:switch 2  # Use staging company
npm run build            # Build for staging
```

**Production:**
```bash
npm run company:switch 3  # Use production company
npm run build:prod       # Build for production
```

---

## 📊 Available npm Scripts

| Command | Purpose | Example |
|---------|---------|---------|
| `npm run company:list` | Show all companies | Lists all configured companies |
| `npm run company:switch <id>` | Switch active company | `npm run company:switch 2` |
| `npm run update-index` | Update index.html only | Generates new index.html |
| `npm run build` | Build with auto-update | Full build with correct metadata |
| `npm run build:prod` | Production build | Optimized build with correct metadata |

---

## 🎯 Best Practices

### 1. **Always Verify Before Building**
```bash
# Check current company before important builds
npm run company:list
```

### 2. **Use Descriptive Commit Messages**
```bash
git commit -m "Switch to Mollo Klothing (Company ID: 2) for production build"
```

### 3. **Keep Configurations Updated**
- Update social images when they change
- Keep descriptions current for SEO
- Verify domain URLs are correct

### 4. **Test After Adding New Companies**
```bash
npm run company:switch <new_id>
npm run build
# Verify the output looks correct
```

### 5. **Backup Before Major Changes**
```bash
# Backup current configuration
cp scripts/company-config.json scripts/company-config.backup.json
```

---

## 🆘 Quick Reference

### Most Common Commands
```bash
# See all companies
npm run company:list

# Switch to company 1
npm run company:switch 1

# Build for production
npm run build:prod

# Just update index.html
npm run update-index
```

### File Locations
- **Company Data**: `scripts/company-config.json`
- **Active Company**: `src/settings.ts` (look for `COMPANY_ID`)
- **Generated HTML**: `src/index.html` (auto-generated)
- **Build Output**: `dist/` folder

---

## 🎉 Success!

You now have a fully automated system that:
- ✅ Eliminates manual copy-paste from README.md
- ✅ Automatically generates correct metadata for each company
- ✅ Integrates seamlessly with your build process
- ✅ Prevents deployment errors
- ✅ Scales easily as you add more companies

**No more manual HTML management - just change the COMPANY_ID and build! 🚀**
