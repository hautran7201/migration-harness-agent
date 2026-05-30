# Phone Store - E-commerce Web Application Design

## Overview

A fully responsive e-commerce web application for selling phones, built with Next.js 14+ (App Router) and React 18. Uses fully mocked data (static JSON files) with a component-first architecture approach. Designed with upgradability to React 19 in mind.

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 14.2+ | Framework (App Router) |
| React | 18.2.0 | UI Library |
| TypeScript | 5.0+ | Type Safety |
| Tailwind CSS | 3.4+ | Styling |
| Zustand | 4.4+ | State Management |
| Lucide React | Latest | Icons |
| React Hook Form | 7.0+ | Form Handling |
| Zod | 3.22+ | Validation |
| Playwright | 1.40+ | E2E Testing |

## Project Structure

```
phone-store/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   │   └── page.tsx
│   │   └── register/
│   │       └── page.tsx
│   ├── (store)/
│   │   ├── products/
│   │   │   ├── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── cart/
│   │   │   └── page.tsx
│   │   ├── checkout/
│   │   │   └── page.tsx
│   │   └── orders/
│   │       └── page.tsx
│   ├── api/
│   │   ├── products/
│   │   │   ├── route.ts
│   │   │   └── [id]/
│   │   │       └── route.ts
│   │   ├── orders/
│   │   │   └── route.ts
│   │   └── auth/
│   │       └── route.ts
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ui/
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Modal.tsx
│   │   ├── Badge.tsx
│   │   ├── Rating.tsx
│   │   └── Skeleton.tsx
│   ├── store/
│   │   ├── ProductCard.tsx
│   │   ├── ProductGrid.tsx
│   │   ├── ProductFilters.tsx
│   │   ├── HeroBanner.tsx
│   │   ├── CartItem.tsx
│   │   ├── CartSummary.tsx
│   │   ├── CheckoutForm.tsx
│   │   └── OrderSummary.tsx
│   └── layout/
│       ├── Header.tsx
│       ├── Footer.tsx
│       └── Breadcrumb.tsx
├── lib/
│   ├── stores/
│   │   ├── cart-store.ts
│   │   ├── auth-store.ts
│   │   └── product-store.ts
│   ├── utils/
│   │   └── cn.ts
│   └── constants/
│       └── index.ts
├── types/
│   ├── product.ts
│   ├── user.ts
│   └── order.ts
├── data/
│   ├── products.json
│   ├── users.json
│   └── orders.json
├── tests/
│   └── e2e/
│       ├── page-objects/
│       │   ├── HomePage.ts
│       │   ├── ProductsPage.ts
│       │   └── CartPage.ts
│       ├── home.spec.ts
│       ├── products.spec.ts
│       ├── cart.spec.ts
│       └── checkout.spec.ts
├── public/
│   └── images/
├── docs/
│   └── superpowers/
│       └── specs/
├── vercel.json
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
├── playwright.config.ts
├── package.json
└── README.md
```

## Architecture

### Component Architecture

The application follows a **component-first** approach:

1. **Base UI Components** (`components/ui/`) - Generic, reusable UI primitives
2. **Store Components** (`components/store/`) - Domain-specific business components
3. **Layout Components** (`components/layout/`) - Structural page elements

### Data Flow

- **State**: Zustand stores manage cart, auth, and product filter state
- **Mock Data**: Static JSON files sourced from `data/` directory
- **API Routes**: Next.js API routes simulate backend endpoints, reading from JSON files
- **Client Components**: App Router client components for interactive features
- **Server Components**: Static content and SEO-optimized sections

### Component Hierarchy

```
RootLayout
├── Header (Client)
│   ├── Navigation
│   ├── SearchBar
│   └── CartIcon (with badge count)
├── Main Content
│   ├── HomePage
│   │   ├── HeroBanner
│   │   ├── CategoryShowcase
│   │   └── ProductGrid
│   ├── ProductsPage
│   │   ├── ProductFilters (Client)
│   │   ├── SortOptions
│   │   └── ProductGrid
│   │       └── ProductCard[]
│   ├── ProductDetailPage
│   │   ├── ImageGallery
│   │   ├── ProductInfo
│   │   ├── Specifications
│   │   └── AddToCartButton (Client)
│   ├── CartPage (Client)
│   │   ├── CartItem[]
│   │   └── CartSummary
│   ├── CheckoutPage
│   │   └── CheckoutForm (Client)
│   └── OrdersPage
│       └── OrderSummary[]
└── Footer
```

## Component Library

### Design Tokens

- **Colors**:
  - Primary: Indigo-600 (#4F46E5)
  - Secondary: Slate-600 (#475569)
  - Success: Emerald-500 (#10B981)
  - Warning: Amber-500 (#F59E0B)
  - Error: Red-500 (#EF4444)
  - Dark/Background: Neutral scale (Tailwind defaults)

- **Typography**: Inter (system font stack fallback)

- **Spacing**: Tailwind default scale (4px base unit)

- **Border Radius**: `rounded-lg` (8px) default, `rounded-full` for pills

- **Shadows**: Tailwind shadow scale (shadow-sm, shadow-md, shadow-lg)

### UI Component Specifications

#### Button
- Variants: `primary` | `secondary` | `outline` | `ghost` | `danger`
- Sizes: `sm` | `md` | `lg`
- States: Default, hover, active, disabled, loading
- Contains accessibility attributes (aria-label, role)

#### Card
- Props: children, className, onClick (optional)
- Variants: Default (outlined), elevated (shadow), interactive (hover effects)

#### Input
- Variants: Default, error, search
- Sizes: `sm` | `md` | `lg`
- Error state with validation message support

#### Modal
- Overlay with backdrop blur
- Close on overlay click, Escape key
- Focus trap for accessibility
- Sizes: `sm` | `md` | `lg` | `full`

#### Badge
- Variants: `default` | `success` | `warning` | `error` | `sale`
- Size: `sm` | `md`

#### Rating
- Star display (filled, half, empty)
- Numerical rating display

#### Skeleton
- Loading placeholder animation
- Variants: `text` | `card` | `image` | `circle`

## Data Models

### Product
```typescript
interface Product {
  id: string;
  name: string;
  brand: string;
  slug: string;
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  description: string;
  images: string[];
  specifications: {
    display: string;
    processor: string;
    ram: string;
    storage: string;
    camera: string;
    battery: string;
    os: string;
    weight: string;
  };
  rating: number;
  reviewCount: number;
  inStock: boolean;
  stockCount: number;
  colors: string[];
  featured: boolean;
  categoryId: string;
  createdAt: string;
}

interface ProductFilters {
  brand: string[];
  priceRange: [number, number] | null;
  ram: string[];
  storage: string[];
  inStock: boolean | null;
  sortBy: 'price-asc' | 'price-desc' | 'rating' | 'newest';
  search: string;
}
```

### User
```typescript
interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  avatar?: string;
  addresses: Address[];
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
```

### Cart & Order
```typescript
interface CartItem {
  id: string;
  productId: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
  color?: string;
}

interface CartState {
  items: CartItem[];
  isOpen: boolean; // mobile cart drawer
}

interface Order {
  id: string;
  userId: string;
  items: OrderItem[];
  shippingAddress: Address;
  paymentMethod: string;
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
  estimatedDelivery: string;
}

type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
```

## Pages & Features

### Home Page (/)
- Hero banner with featured phone promotions
- Category sections (Latest, Best Sellers, Top Rated)
- 8-12 products displayed with horizontal scrolling per section
- Call-to-action buttons leading to products page

### Products Page (/products)
- Product grid (responsive: 2 cols mobile, 3 cols tablet, 4 cols desktop)
- Filter sidebar (collapsible on mobile):
  - Brand checkboxes (Apple, Samsung, Xiaomi, OPPO, Google)
  - Price range slider
  - RAM options (4GB, 6GB, 8GB, 12GB, 16GB+)
  - Storage options (64GB, 128GB, 256GB, 512GB, 1TB)
  - In Stock toggle
- Sort dropdown (Price Low-High, Price High-Low, Top Rated, Newest)
- Search bar in header with results dropdown
- Pagination (12 products per page)

### Product Detail (/products/[id])
- Image gallery with thumbnail selector
- Product name, brand badge, rating display
- Price display with original price strikethrough if on sale
- Color selection swatches
- Quantity selector
- Add to Cart button (CTA)
- Full specifications table
- Description/features section
- Related products section

### Cart (/cart)
- Cart items list with product image, name, color, quantity controls, price
- Remove item button with confirmation
- Cart summary (subtotal, estimated tax, shipping, total)
- Proceed to Checkout button
- Empty cart state with "Continue Shopping" link

### Checkout (/checkout)
- Multi-step form (Shipping → Payment → Review)
- Shipping Information: name, email, phone, address, city, postal code
- Payment Method: mock credit card form (card number, expiry, CVV)
- Order Review: items summary, shipping details, payment method
- Place Order button with mock success processing
- Order confirmation page after placement

### Orders (/orders) [Route: /orders]
- Order history table/list
- Each order shows: ID, date, items, total, status badge
- Status tracking visual (pending → confirmed → processing → shipped → delivered)
- Reorder button for past orders

### Authentication

#### Login (/login)
- Email and password form
- "Remember me" checkbox
- Mock validation against `users.json`
- "Don't have an account? Register" link
- Demo credentials hint

#### Register (/register)
- Name, email, phone, password, confirm password fields
- Validation with Zod
- Success redirect to home page

## State Management (Zustand)

### Cart Store
```typescript
interface CartStore {
  items: CartItem[];
  addItem: (product: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getItemCount: () => number;
  getSubtotal: () => number;
}
```

### Auth Store
```typescript
interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (data: RegisterData) => Promise<boolean>;
}
```

### Product Store
```typescript
interface ProductStore {
  products: Product[];
  filteredProducts: Product[];
  activeFilters: ProductFilters;
  isLoading: boolean;
  fetchProducts: () => Promise<void>;
  setFilters: (filters: Partial<ProductFilters>) => void;
  resetFilters: () => void;
  setSortBy: (sort: SortOption) => void;
  setSearch: (query: string) => void;
}
```

## Mock Data

### Products (25-30 phones)
Brands: Apple (iPhone 15 Pro Max, iPhone 15, iPhone 14, etc.)
Samsung (Galaxy S24 Ultra, S24, S23, Z Fold 5, Z Flip 5, A54)
Xiaomi (14 Pro, Redmi Note 13 Pro, etc.)
OPPO (Find X7, Reno 11 Pro, etc.)
Google (Pixel 8 Pro, Pixel 8)
Plus tablets and accessories (~5 items)

### Users (3-5 mock accounts)
Test users with different addresses for order testing.

### Orders (5-10 historical orders)
Orders in various statuses for order history page.

## Mock API Endpoints

### GET /api/products
- Query params: brand, minPrice, maxPrice, ram, storage, inStock, sort, search, page, limit
- Returns: { products: Product[], total: number, page: number, totalPages: number }

### GET /api/products/[id]
- Returns: Product object (404 if not found)

### GET /api/products/search
- Query: q
- Returns: Product[] matching search

### POST /api/orders
- Body: { items, shippingAddress, paymentMethod }
- Returns: { success: true, order: Order }

### GET /api/orders
- Returns: Order[] for current user

### POST /api/auth/login
- Body: { email, password }
- Returns: { success: true, user: User }

### POST /api/auth/register
- Body: { name, email, password }
- Returns: { success: true, user: User }

## Testing Strategy

### E2E Tests (Playwright)

Test files cover:
1. **Homepage** - Loads products, navigation works, responsive layout
2. **Product Listing** - Filters, sort, search, pagination
3. **Product Detail** - Image viewing, add to cart
4. **Cart** - Add/remove items, quantity updates, persistence
5. **Checkout Flow** - User journey from cart to order placement
6. **Authentication** - Login, register, logout flows

### Page Object Model
Reusable page objects for each major page:
- `HomePage` - Actions and assertions for home page
- `ProductsPage` - Filter, sort, search interactions
- `CartPage` - Cart management interactions
- `CheckoutPage` - Form filling and order placement

## Performance & SEO

- Use Next.js Image component for optimized images
- Metadata API for SEO on each page
- Static product detail pages where possible
- Client components only for interactive sections
- Loading skeletons for async content

## Error Handling

- 404 pages for missing products/routes
- Error boundaries for client components
- API routes return proper status codes
- Empty states for no results (filters, search, empty cart, no orders)

## Upgrade Path to React 19

- No usage of deprecated lifecycle methods
- Avoid direct `ReactDOM.render()` usage
- Use functional components throughout
- React Hook Form is compatible with React 19
- Zustand is SSR-compatible and works with React 19
- Tailwind CSS is framework-agnostic
- Keep `react` and `react-dom` version constraints as `^18.2.0 || ^19.0.0`

## Deployment

- Hosted on Vercel (vercel.json configuration)
- `next.config.js` for build configuration
- Environment variables as needed for staging/production
- Static export fallback ready

## Implementation Order (Phased)

### Phase 1: Foundation
- Project scaffolding (Next.js, Tailwind, TypeScript)
- Base UI components (Button, Card, Input, Badge, etc.)
- Layout components (Header, Footer)
- TypeScript types and interfaces
- Zustand stores setup

### Phase 2: Mock Data & API
- JSON mock data files (products, users, orders)
- API routes for products, auth, orders
- Product store with search/filter logic

### Phase 3: Store Pages
- Home page with hero and featured products
- Products listing with filters, sort, pagination
- Product detail page with specs and gallery

### Phase 4: Cart & Checkout
- Cart page with quantity management
- Checkout multi-step form
- Order confirmation

### Phase 5: Auth & Orders
- Login and register pages
- Order history page
- Auth store and protected routes

### Phase 6: Polish & Testing
- E2E tests for all critical paths
- Loading states and skeletons
- Error states and empty states
- Responsive design polish

### Phase 7: Deployment
- Vercel configuration
- Build and deploy testing
- Performance optimization
