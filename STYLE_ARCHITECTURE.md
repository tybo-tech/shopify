# 🎨 Shopify Admin Style Architecture Documentation

## Overview

This document outlines the complete style architecture for the Shopify Admin Angular application. The system follows a modular, scalable approach using SCSS with CSS custom properties (variables) for theming and design tokens.

## 📁 File Structure

```
src/
├── styles.scss                      # Main entry point & global styles
├── assets/styles/
│   ├── _common.scss                 # Common utilities & helpers
│   ├── _layout.scss                 # Layout system & grid utilities
│   ├── _forms.scss                  # Form elements & buttons
│   ├── _keyframes.scss              # Animations & transitions
│   ├── _scrollers.scss              # Custom scrollbar styling
│   └── _overlay.scss                # Modal & overlay components
└── app/
    └── **/*.component.scss          # Component-specific styles
```

## 🎯 Design Tokens

### Color Palette

```scss
:root {
  // Brand Colors
  --primary: #a78141;              // Golden Brown (Primary CTA)
  --info: #4d73f2;                 // Blue (Information)
  --info-white: #d7e1fc;          // Light Blue (Info backgrounds)
  
  // Neutral Colors
  --white: #fff;                   // Pure White
  --black: #000000;                // Pure Black
  --black-light: #181818;          // Dark Gray
  --cloud: #f5f5f5;                // Light Gray (Backgrounds)
  --grey: #9b9b9b;                 // Medium Gray (Text)
  --grey-light: #dfdede;           // Light Gray (Borders)
  --accent: #030747;               // Dark Navy (Accent)
  
  // System Colors
  --default-body-bg-color: #ffffff;
  --default-font-family: "Poppins", sans-serif;
}

// Application Background
body {
  background: #f2f3f7 !important;  // Light blue-gray
}
```

### Typography System

```scss
// Font Families
--default-font-family: "Poppins", sans-serif;
body { font-family: "Outfit", sans-serif; }

// Font Weights
h1 { font-weight: 800; }          // Extra Bold for headings
.text-sm { font-size: 0.7rem; }   // Small text
label { font-size: 0.75rem; }     // Form labels
button { font-size: 0.7rem; }     // Button text

// Text Utilities
.text-center { text-align: center; }
.text-left { text-align: left; }
.text-small, .text-sm { font-size: 0.7rem; }
.text-info { color: var(--info); }
.text-danger { color: red; }
.text-secondary { color: #6c757d !important; }
.capitalize { text-transform: capitalize; }
```

### Shadow System

```scss
// Box Shadows
--box-shadow: rgba(100, 100, 111, 0.2) 0px 7px 29px 0px;     // Primary shadow
--box-shadow-x: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.03);      // Subtle shadow
--box-shadow-y: 0.125rem 0 0.25rem rgba(0, 0, 0, 0.03);      // Horizontal shadow

// Usage Examples
.card { box-shadow: var(--box-shadow); }
.button:hover { box-shadow: var(--box-shadow); }
.admin-header { box-shadow: var(--box-shadow-x); }
```

### Border System

```scss
--border: 1px solid rgb(222, 222, 222);  // Standard border

// Usage
input, select, textarea { border: var(--border); }
.card { border: var(--border); }
```

## 🏗️ Layout System

### Grid System

```scss
// Responsive Grid Classes
.grid-1 { display: grid; grid-template-columns: 100%; }
.grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); }
.grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); }
.grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); }

// All grids collapse to single column on mobile
@media only screen and (max-width: 600px) {
  .grid-2, .grid-3, .grid-4 {
    grid-template-columns: 100%;
  }
}
```

### Flexbox System

```scss
// Flex Utilities
.d-flex { display: flex; align-items: center; }
.d-flex-between { display: flex; align-items: center; justify-content: space-between; }
.d-flex-center { display: flex; align-items: center; justify-content: center; }
.space-between { justify-content: space-between; }

// Alignment
.align-start { align-items: flex-start !important; }
.align-center { align-items: center !important; }

// Gaps
.gap-sm { gap: 0.5rem; }
.gap-1 { gap: 1rem; }
.gap-2 { gap: 2rem; }
.gap-5 { gap: 5rem; }
```

### Admin Layout

```scss
.layout {
  display: grid;
  grid-template-columns: 250px auto;  // Sidebar + Main content
  
  @media only screen and (max-width: 600px) {
    grid-template-columns: 100%;     // Stack on mobile
  }

  main {
    padding: 0 1.5rem 1.5rem;        // No top padding (sticky header)
    overflow: hidden;
    position: relative;
  }
  
  .main {
    max-height: 94vh;
    overflow: auto;                   // Scrollable content area
    padding-bottom: 2rem !important;
  }
}
```

### Spacing System

```scss
// Margins
.m-0 { margin: 0 !important; }
.mt-1 { margin-top: 1rem; }
.mt-2 { margin-top: 2rem; }
.mt-4 { margin-top: 4rem; }
.mb-1 { margin-bottom: 1rem; }
.mb-2 { margin-bottom: 2rem; }
.mb-3 { margin-bottom: 3rem; }
.mb-4 { margin-bottom: 4rem; }

// Padding
.p-0 { padding: 0 !important; }
.p-1 { padding: 1rem; }

// Width utilities
.w-30 { width: 30% !important; }
.w-50 { width: 50% !important; }
.w-100 { width: 100% !important; }
.w-fit { width: fit-content !important; }
.w-600 { max-width: 600px !important; }

// Height utilities
.h-100 { height: 100% !important; }
```

## 🎛️ Component System

### Buttons

```scss
// Base Button Style
button, .btn, .button {
  background-color: var(--primary);      // Golden primary
  color: var(--white);
  padding: 18px 36px !important;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  text-align: center;
  display: block;
  font-weight: 600;
  font-size: 0.7rem;
  width: 100%;
}

// Button Variants
button.dark, .button.dark {
  background: var(--cloud);
  color: var(--black);
}

button.secondary, .button.secondary {
  background: rgb(233, 233, 233);
  color: rgb(0, 0, 0);
}

button:disabled, .button:disabled {
  background-color: #a0a0a0;
  cursor: not-allowed;
}

// Icon Button
.btn-squar-icon {
  padding: 0;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: black;
  color: white;
  font-size: 1.5rem;
}
```

### Forms

```scss
// Form Container
.form {
  padding: 20px;
  border-radius: 5px;
}

.form-card {
  background: var(--white);
  max-width: 400px;
  
  input, select {
    margin-bottom: 1rem;
  }
  
  button {
    margin-top: 2rem;
  }
}

// Form Elements
label {
  display: block;
  margin-bottom: 5px;
  color: var(--grey);
  font-size: 0.75rem;
}

input, .input, textarea, select {
  width: 100%;
  padding: 8px;
  box-sizing: border-box;
  margin-bottom: 8px;
  border: var(--border);
  background: var(--cloud);
  border-radius: 6px;
  color: var(--black);
}

textarea {
  min-height: 8rem;
  font-family: inherit;
}
```

### Cards

```scss
// Basic Card
.card-soft {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  box-shadow: 0 1px 2px rgba(2, 6, 23, .06);
}

// Rail Card (Sidebar)
.rail-card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  padding: 12px;
  box-shadow: 0 1px 2px rgba(2, 6, 23, .06);
}

// Grey Card
.grey-card {
  background: var(--grey-light);
  padding: 1rem;
  border-radius: 8px;
  box-shadow: var(--box-shadow);
  color: var(--black);
  font-size: 0.8rem;
  font-weight: 500;
  text-align: center;
}
```

## 🎭 Animation System

### Keyframes

```scss
// Fade Animations
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

.fade-in {
  animation: fadeIn .4s ease-in-out forwards .1s;
  opacity: 0;
}

// Slide Animations
@keyframes slideFromLeft {
  from { transform: translateX(-5%); opacity: 0; }
  to { transform: translateX(0); opacity: 1; }
}

.slide-from-left {
  animation: slideFromLeft 1s ease-in-out forwards;
  opacity: 0;
}

// Scale Animation
@keyframes scaleIn {
  from { transform: scale(0); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}

.scale-in {
  animation: scaleIn 1s ease-in-out forwards;
  opacity: 0;
}
```

## 📱 Responsive System

### Breakpoints

```scss
// Primary Breakpoint System
@media only screen and (max-width: 600px) {
  // Mobile styles
}

@media only screen and (max-width: 768px) {
  // Tablet styles  
}

@media only screen and (max-width: 800px) {
  // Large mobile styles
}

@media only screen and (max-width: 1024px) {
  // Small desktop styles
}
```

### Responsive Utilities

```scss
// Visibility Controls
.phone-only {
  display: none !important;
  @media only screen and (max-width: 800px) {
    display: flex !important;
  }
}

.pc-only {
  display: block !important;
  @media only screen and (max-width: 800px) {
    display: none !important;
  }
}

// Mobile Navigation
#side-nav {
  @media only screen and (max-width: 800px) {
    display: none;
  }
}

.visible {
  display: flex !important;
  @media only screen and (max-width: 800px) {
    animation: slideFromLeft 1s ease-in-out forwards;
  }
}
```

## 🧩 Utility Classes

### Display & Positioning

```scss
.d-block { display: block; width: 100%; }
.fixed { position: fixed; left: 0; top: 0; z-index: 200; }
.relative { position: relative; }
.absolute { position: absolute; }
.pointer { cursor: pointer; }
```

### Scrollbars

```scss
::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background-color: #2a2a2a;
  border-radius: 0;
  box-shadow: inset 0 0 2px rgba(0, 0, 0, 0.1);
}

::-webkit-scrollbar-thumb {
  background-color: #000000;
  border-radius: 0;
  transition: background-color 0.3s ease, box-shadow 0.3s ease;
}

::-webkit-scrollbar-thumb:hover {
  background-color: #3d012b;
  box-shadow: 0 0 4px rgba(0, 0, 0, 0.2);
}
```

## 🎪 Overlay System

```scss
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  display: flex;
  justify-content: center;
  align-items: center;
  
  .overlay__content {
    background-color: white;
    padding: 20px;
    border-radius: 5px;
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.5);
    
    .overlay-title {
      font-size: 1.5rem;
      margin-bottom: 24px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      
      .bi-x {
        cursor: pointer;
      }
    }
  }
}
```

## 🚀 Best Practices

### CSS Variable Usage

```scss
// ✅ Good - Use CSS variables for consistency
background: var(--primary);
color: var(--white);
border: var(--border);
box-shadow: var(--box-shadow);

// ❌ Avoid - Hardcoded values
background: #a78141;
color: #ffffff;
border: 1px solid #ddd;
```

### Component Architecture

```scss
// ✅ Good - Component-scoped styles with design token integration
.admin-header {
  background: var(--white);           // Use design tokens
  padding: 1.5rem 2rem;              // Consistent spacing
  box-shadow: var(--box-shadow-x);   // Shared shadow system
  
  @media only screen and (max-width: 600px) {
    padding: 1rem 1.5rem;            // Responsive adjustments
  }
}

// ✅ Good - BEM-like naming for clarity
.admin-header__title {
  color: var(--black);
  font-weight: 800;
}

.admin-header__actions {
  display: flex;
  gap: 0.75rem;
}
```

### Responsive Design

```scss
// ✅ Good - Mobile-first approach with consistent breakpoints
.component {
  padding: 1rem;
  
  @media only screen and (max-width: 600px) {
    padding: 0.5rem;
  }
}
```

## 📋 Component Integration Checklist

When creating new components, ensure:

- [ ] Uses CSS variables for colors (`var(--primary)`, `var(--white)`, etc.)
- [ ] Follows responsive breakpoint system (600px, 768px, 800px)
- [ ] Uses consistent spacing utilities (`.gap-1`, `.mb-2`, etc.)
- [ ] Implements proper box shadow system (`var(--box-shadow)`)
- [ ] Uses design token font sizes (`0.7rem`, `0.75rem`)
- [ ] Follows button styling patterns for CTAs
- [ ] Includes mobile-responsive considerations
- [ ] Uses semantic class naming conventions

## 🎯 Style Guide Summary

This architecture provides:

- **Consistency**: All components use the same design tokens
- **Scalability**: Modular SCSS files for easy maintenance  
- **Responsiveness**: Mobile-first design with consistent breakpoints
- **Accessibility**: Proper contrast ratios and focus states
- **Performance**: Optimized CSS with minimal redundancy
- **Maintainability**: Clear file organization and naming conventions

---

*Last updated: September 1, 2025*
*Version: 1.0.0*
