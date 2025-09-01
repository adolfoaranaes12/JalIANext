# Product Abstraction System

This system allows you to create multiple products using the same component structure while only changing colors, content, and assets.

## How It Works

1. **Product Configuration**: Each product has a configuration file that defines colors, content, and assets
2. **Product Context**: React context provides product data throughout the application
3. **Dynamic Theming**: MUI themes are generated based on product colors
4. **Product Switching**: Easy switching between products via environment variables or UI

## Adding a New Product

### 1. Generate Product Configuration

Use the generator script:

```typescript
import { generateProduct } from '@/scripts/generate-product';

generateProduct({
  name: 'Restaurant AI',
  id: 'restaurant-ai',
  colors: {
    primary: '#1e40af',
    secondary: '#7c2d12',
    accent: '#fbbf24',
    success: '#059669',
    warning: '#d97706',
    error: '#dc2626',
  },
  content: {
    hero: {
      eyebrow: "For Restaurants",
      title: "Increase table bookings by 40% in 2 weeks",
      subtitle: "We automate your reservation system and optimize table utilization with AI-powered insights.",
      primaryCta: { label: "Get Free Consultation → Book Demo", href: "/demo" },
      secondaryCta: { label: "See how it works", href: "#how-it-works" },
      badges: ["2-week pilot", "40% increase", "ROI proven", "Free setup"]
    },
    // Add more content sections as needed
  }
});
```

### 2. Add Product Assets

Create a directory for your product assets:

```
public/images/restaurant-ai/
├── hero-dashboard.png
├── logo.png
└── other-assets.png
```

### 3. Set Environment Variable

```bash
# .env.local
NEXT_PUBLIC_PRODUCT_ID=restaurant-ai
```

## Using Product Data in Components

```typescript
import { useProduct } from '@/lib/products/ProductContext';

export default function MyComponent() {
  const product = useProduct();
  const { hero, colors } = product;
  
  return (
    <Box sx={{ color: colors.primary }}>
      <Typography variant="h1">{hero.title}</Typography>
    </Box>
  );
}
```

## Product Configuration Structure

```typescript
interface ProductConfig {
  id: string;                    // Unique product identifier
  name: string;                  // Display name
  description: string;           // Product description
  
  colors: {                      // Brand colors
    primary: string;
    secondary: string;
    accent: string;
    success: string;
    warning: string;
    error: string;
  };
  
  content: {                     // All text content
    hero: HeroContent;
    features: Feature[];
    pricing: PricingContent;
    // ... more content sections
  };
  
  assets: {                      // Product-specific assets
    heroImage: string;
    logo: string;
    favicon: string;
  };
  
  seo: {                         // SEO metadata
    title: string;
    description: string;
    keywords: string[];
  };
}
```

## Development Features

- **Product Switcher**: UI component to switch between products during development
- **Hot Reloading**: Product changes are reflected immediately
- **Type Safety**: Full TypeScript support for product configurations

## Production Deployment

For production, set the environment variable:

```bash
NEXT_PUBLIC_PRODUCT_ID=your-product-id
```

The product switcher is automatically hidden in production builds.

## Benefits

1. **Single Codebase**: Maintain one set of components for all products
2. **Easy Customization**: Change colors and content without touching components
3. **Consistent UX**: All products follow the same user experience patterns
4. **Scalable**: Add new products by creating configuration files
5. **Maintainable**: Update one component, affects all products
