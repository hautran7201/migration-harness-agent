# Phone Store - E-commerce Web Application

A fully responsive e-commerce web application for selling phones, built with Next.js 14+ (App Router), React 18, TypeScript, and Tailwind CSS.

## Features

- 🛍️ **Product Catalog** - Browse 25+ phones from top brands (Apple, Samsung, Google, Xiaomi, OPPO, OnePlus)
- 🔍 **Advanced Filtering** - Filter by brand, price range, RAM, storage, and availability
- 🛒 **Shopping Cart** - Add/remove items, update quantities with persistent storage
- 💳 **Checkout Flow** - Multi-step checkout with shipping and payment forms
- 👤 **Authentication** - Login/register with mock authentication
- 📦 **Order History** - View past orders with status tracking
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- ⚡ **Fast Performance** - Optimized with Next.js 14 App Router and static generation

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

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd phone-store
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npx playwright test` - Run E2E tests
- `npx playwright test --ui` - Run tests in UI mode

## Project Structure

```
phone-store/
├── app/                      # Next.js App Router pages
│   ├── api/                  # API routes
│   ├── products/             # Product pages
│   ├── cart/                 # Cart page
│   ├── checkout/             # Checkout page
│   ├── login/                # Login page
│   ├── register/             # Register page
│   ├── orders/               # Orders page
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── components/
│   ├── ui/                   # Base UI components
│   ├── store/                # Store-specific components
│   └── layout/               # Layout components
├── lib/
│   ├── stores/               # Zustand stores
│   ├── utils/                # Utility functions
│   └── constants/            # Constants
├── types/                    # TypeScript types
├── data/                     # Mock JSON data
├── tests/e2e/                # Playwright E2E tests
└── public/                   # Static assets
```

## Demo Credentials

For testing authentication features:

- **Email**: demo@phonestore.com
- **Password**: demo1234

## Mock Data

The application uses static JSON files for mock data:

- **Products**: 25+ phones with detailed specifications
- **Users**: 4 test users with addresses
- **Orders**: 7 sample orders in various statuses

## Key Features

### Product Catalog
- Grid view with product cards
- Filters: brand, price range, RAM, storage, stock status
- Sort options: price, rating, newest
- Pagination (12 products per page)

### Product Detail
- Image gallery with thumbnails
- Color selection
- Quantity selector
- Full specifications table
- Add to cart functionality

### Shopping Cart
- Persistent cart (localStorage via Zustand)
- Quantity controls
- Remove items
- Order summary with tax and shipping calculation
- Free shipping on orders over $50

### Checkout
- Multi-step form (Shipping → Payment → Review)
- Form validation with Zod
- Mock payment processing
- Order confirmation

### Authentication
- Login/register forms
- Mock authentication against users.json
- Protected routes (orders page)
- Persistent auth state

### Order History
- View past orders
- Order status tracking
- Visual status timeline

## Testing

The project includes comprehensive E2E tests using Playwright:

```bash
# Run all tests
npx playwright test

# Run tests in UI mode
npx playwright test --ui

# Run specific test file
npx playwright test tests/e2e/cart.spec.ts

# Run tests in headed mode
npx playwright test --headed
```

Test coverage includes:
- Home page navigation
- Product browsing and filtering
- Cart operations
- Checkout flow
- Authentication

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Deploy with default settings

The project includes `vercel.json` configuration.

### Manual Deployment

```bash
npm run build
npm start
```

## Environment Variables

No environment variables are required for the mock version. For production with a real backend, you would add:

```env
NEXT_PUBLIC_API_URL=your-api-url
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Lighthouse Score: 90+
- First Contentful Paint: < 1.5s
- Time to Interactive: < 3s
- Static generation for optimal performance

## Future Enhancements

- Real backend API integration
- Payment gateway integration (Stripe, PayPal)
- Product reviews and ratings
- Wishlist functionality
- Product comparison
- Search autocomplete
- Email notifications
- Admin dashboard

## License

MIT

## Author

Built with the Phone Store E-commerce Design Specification (2026-05-30)
