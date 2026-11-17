# 📱 Avex UI Redesign & Improvement Checklist

This checklist tracks the screen-by-screen UI design and workflow polish across all app phases to ensure a premium, consistent user experience matching brand aesthetics.

---

## 🛒 Phase 1: Checkout & Delivery Pipeline (4 Screens)
- [x] **`src/app/checkout.tsx`** – **Order Checkout** *(COMPLETED)*
  - Grouped payment cards with authentic logos (Mastercard overlapping circles, PayPal, Apple Pay, Vodacom M-Pesa, Avex Wallet, Cash on Delivery).
  - Clean masked card details and circular radio/check indicators (`● ✓` / `○`).
  - Centered `+ Add Payment Method` pill button.
  - Price breakdown summary & Avex logistics trip route details.
- [ ] **`src/app/address/index.tsx`** – **Shipping Address Book**
  - Radio selector for default delivery destination.
  - Quick action buttons (Edit, Delete, Set as Default).
  - Empty state with illustration and "+ Add New Address" CTA.
- [ ] **`src/app/address/add.tsx`** – **Add / Edit Delivery Address**
  - Form fields: Recipient name, mobile number, region/district picker.
  - Street / landmark detail inputs and "Set as Default" switch.
- [x] **`src/app/order-success.tsx`** – **Order Confirmation / Payment Success** *(COMPLETED)*
  - Dimmed backdrop with layered white bottom sheet.
  - Concentric dark circular checkmark badge with celebratory sparkle particles.
  - "Order Successful!" heading & delivery subtitle.
  - Full-width dark pill "Go Home" CTA and "Track your order" secondary button.

---

## 📦 Phase 2: Post-Purchase Fulfillment (3 Screens)
- [ ] **`src/app/orders/index.tsx`** – **My Orders List**
  - 5 segmented filter tabs: All, Processing, Shipped, Delivered, Cancelled.
  - Live item count pills, dynamic status badges, and action buttons ("Buy Again", "Track Order").
- [ ] **`src/app/orders/[id].tsx`** – **Order Details Receipt**
  - Status banner, courier info, delivery address card.
  - Purchased items summary, financial payment breakdown, and cancel / reorder actions.
- [ ] **`src/app/orders/track.tsx`** – **Live Courier Delivery Tracking**
  - Interactive transit map preview (Mwenge Hub → Bagamoyo Rd → Doorstep).
  - Courier rider profile card (rider photo, name, rating, direct call/message button).
  - Vertical step-by-step delivery progress timeline with timestamps.

---

## 💎 Phase 3: Customer Assets & Retention (4 Screens)
- [ ] **`src/app/wishlist.tsx`** – **My Wishlist**
  - Saved favorites grid/list with animated heart removal.
  - Quick "Add to Cart" and batch "Move All to Cart" buttons.
- [ ] **`src/app/wallet.tsx`** – **Avex Digital Wallet**
  - Virtual debit card with embossed chip graphic and live balance (TSh 45,000).
  - Quick top-up amount presets (TSh 10,000, 25,000, 50,000, 100,000) via M-Pesa / Card.
  - Recent transaction history log with credit/debit indicators.
- [ ] **`src/app/coupons.tsx`** – **Coupons & Promo Vouchers**
  - Voucher claim promo input.
  - Perforated ticket cards with side notches and tap-to-copy code.
  - Filter tabs: Available, Used, Expired.
- [ ] **`src/app/membership.tsx`** – **VIP / Gold Membership**
  - Black-and-gold premium membership card with crown emblem.
  - Progress bar towards Platinum tier.
  - Daily check-in reward button (+10 points) and VIP perks grid.

---

## ⭐ Phase 4: Social Proof & Alerts (3 Screens)
- [ ] **`src/app/reviews/[productId].tsx`** – **Customer Reviews & Ratings**
  - 4.8 aggregate rating card with 5-star distribution breakdown bars.
  - Filter chips (All, With Photos, 5 Stars, etc.), reviewer photo gallery, and helpful upvote buttons.
- [ ] **`src/app/reviews/write.tsx`** – **Write a Review**
  - Interactive 5-star rating selector with dynamic sentiment labels.
  - Quick compliment tags, detailed text review input, photo uploader (camera / gallery).
  - Recommendation toggle and +50 VIP reward points incentive.
- [ ] **`src/app/notifications.tsx`** – **Notifications Center**
  - Category tabs: All, Orders, Promos, Wallet.
  - Unread badge counters, left orange status strips, relative timestamps, and "Mark all as read" button.

---

## 🛍️ Bonus Core Screens (Available for Polish)
- [ ] **`src/app/cart.tsx`** – **My Cart List** *(Shown in mockup Screen 1)*
  - Cart item cards with quantity controls, promo code confirmation pill, price summary, and bottom checkout action button.
- [ ] **`src/app/product/[id].tsx`** – **Product Details**
