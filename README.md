# Avex 🛍️

A modern, high-end e-commerce mobile application inspired by AliExpress, built with **React Native**, **Expo SDK 58**, **Expo Router**, and **TypeScript**.

---

## ✨ Features

- **Interactive Onboarding Carousel**: Smooth swipeable & auto-sliding lifestyle fashion collage with reactive pagination dot indicators.
- **Home Dashboard**:
  - Header with user greeting, unread notification alerts, and dynamic shopping bag badge count.
  - Search bar with instant filtering and adjustment slider toggle.
  - Special promotion banner with gradient styling.
  - Horizontal scrolling category pills with thumbnail imagery and starting prices.
  - 2-column popular product grid with wishlist heart toggles.
- **Product Details Screen**:
  - Hero product view with floating horizontal preview switcher.
  - Interactive quantity stepper (`- 01 +`).
  - Size chips (`S`, `M`, `L`, `XL`) and color swatch selectors.
  - Expandable product description (*"Learn More"*).
  - Sticky bottom action bar with bordered price container and *"+ Add to cart"* button.
- **Full Auth Flow**:
  - **Sign In** screen with email, password toggle, "Remember me", and social logins (Google, Apple, Phone).
  - **Create Account** screen with terms agreement and fast validation.
- **Shopping Cart & Checkout**:
  - Multi-item management with live quantity updates, size/color variant tags, and order summary.
- **Catalog & Search**:
  - Explore catalog by category tabs with instant filtering.
- **Profile & Order Tracking**:
  - Order status tracking (*Unpaid*, *To Ship*, *Shipped*, *To Review*), member levels, and account switching.

---

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Development Server

```bash
npx expo start
```

- **Physical Android Phone**: Install **Expo Go** from Google Play, then scan the terminal QR code.
- **Web Browser**: Press <kbd>w</kbd> or run `npx expo start --web`.
- **Android Emulator**: Press <kbd>a</kbd> (requires Android Studio / SDK installed).

### 3. Verification

```bash
npx tsc --noEmit   # Type check
npm run lint       # ESLint check
```
