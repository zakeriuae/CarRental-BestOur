

# CarRental — Mobile-First Car Rental Web App

## Overview
A mobile-first PWA-style car rental web app matching the Swapp-style reference UI. Built in two phases: **Phase 1** delivers full UI with mock data for both customer and admin sides. **Phase 2** connects Lovable Cloud (Supabase) backend, auth, and Stripe payments.

---

## Phase 1: Full UI with Mock Data

### Customer App Pages

#### 1. Home / Browse Page
- Top header with CarRental logo and hamburger menu
- Promo banner carousel (Ramadan deals, seasonal offers)
- Monthly / Daily toggle switch
- Quick category row: SUVs, Comfort+, Budget, Sports (with car silhouette icons)
- "Deals" horizontal scroll section with discount car cards showing "Was AED X" labels
- "Explore all cars" vertical list with filter icon
- Car cards showing: image, model/year/trim, spec chips (seats, transmission, fuel, highlights), price in AED with discount strikethrough
- Floating chat/support button

#### 2. Filters (Full-Screen Modal)
- Rental plan toggle (Monthly / Daily)
- "When do you need the car" (Today / Future date with date picker)
- Price category pills (Budget, Comfort+, Luxury)
- Body type pills (Sedan, SUVs, Hatchback, Coupe, Sports)
- Monthly/Daily price range slider with min/max inputs
- Make dropdown with search
- Fuel type pills (Petrol, Diesel, Electric, Hybrid)
- Transmission pills
- Sticky bottom bar: Reset + "Show N cars" button

#### 3. Car Detail & Contract Page
- Car image gallery
- Model name, year, trim
- Spec chips row
- "Select contract period" selector (1 month, 3 months, etc.) with total pricing
- Contract terms accordion: auto-renew policy, minimum period, return/cancellation rules
- Car features grid with "Show all X features" expand
- "Good to know before you drive" sections: rental fees, Salik/fines, fuel policy, cleaning charges, tyre repairs, parking fees
- "Zero deposit, zero hassle" value props
- "Included with your booking" grid: free cancellation, insurance, roadside help, car service, flexible car choice, doorstep delivery (AED fee)
- Sticky bottom bar: price summary + Continue button

#### 4. Booking Flow (Multi-Step)
- Step 1: Select dates (pickup & return)
- Step 2: Sign up / Login screen (email + phone)
- Step 3: Payment summary page (placeholder for Stripe)
- Step 4: Booking confirmation screen

#### 5. Support / FAQ Page
- FAQ categories with search: Accidents, Booking & Requirements, Pricing/Insurance/Fines
- Expandable question/answer sections
- "Show more categories" option

### Admin Panel

#### 6. Admin Layout
- Sidebar navigation with collapsible menu
- Desktop-optimized layout (responsive but not mobile-first)

#### 7. Fleet Management
- Car listing table with search/filter
- Add/edit car form: photos, specs, categories, features, availability
- Pricing rules: daily vs monthly, seasonal pricing, delivery fees

#### 8. Discounts & Promotions
- Campaign list (create/edit/delete)
- Coupon codes (fixed/percentage, usage limits, expiry dates)
- "Was AED" strike-through pricing configuration
- Eligibility rules (car type, plan, duration)

#### 9. Orders / Bookings Management
- Booking table with status filters (pending, confirmed, active, completed, cancelled)
- Booking detail view: contract period, payment status, delivery option, timestamps
- Extend/modify/cancel actions

#### 10. Users Management
- User list with search and filters
- User profile view: contact info, verification status, rental history, notes

#### 11. Reports Dashboard
- Revenue charts by period (daily/monthly)
- Most booked cars, utilization rate
- Discount performance metrics

---

## Phase 2: Backend Integration (Follow-Up)

- **Lovable Cloud (Supabase)**: Database for cars, bookings, users, promotions
- **Authentication**: Email/phone signup and login with user profiles
- **Stripe**: Online payment integration for booking deposits/payments
- **Storage**: Car image uploads via Supabase Storage
- **Admin roles**: Role-based access control for admin panel

---

## Design & Branding
- Closely match the Swapp/CarRental reference UI
- White background, dark teal (#0D3B3B) accents, green CTAs
- Clean card-based layout, pill-shaped filters
- Currency: AED throughout
- Mobile-first customer app, desktop-friendly admin panel

