# Product Customization Guide

This guide explains how to personalize your landing page package for different products, brands, and markets. The system is designed to be completely configurable without touching any code.

## 🚀 Quick Start

### 1. Switch to a Different Product
```bash
# Set environment variable
NEXT_PUBLIC_PRODUCT_ID=your-product-id

# Or use the product switcher in development mode
# (visible in top-right corner when running npm run dev)
```

### 2. Create a New Product
```typescript
import { generateProduct } from '@/scripts/generate-product';

generateProduct({
  name: 'Your Product Name',
  id: 'your-product-id',
  colors: { primary: '#your-color' },
  content: { /* your content */ }
});
```

## 🎨 Branding & Colors

### Primary Colors
Each product can have completely different color schemes:

```typescript
colors: {
  primary: '#6f42c1',      // Main brand color
  secondary: '#7c3aed',    // Secondary/accent color
  accent: '#8ab4ff',       // Highlight color
  success: '#28a745',      // Success states
  warning: '#ffc107',      // Warning states
  error: '#dc3545',        // Error states
}
```

### Color Usage
- **Primary**: Main buttons, links, and brand elements
- **Secondary**: Secondary actions and highlights
- **Accent**: Special highlights and callouts
- **Success/Warning/Error**: Status indicators and feedback

### Example Color Schemes

#### Professional Blue
```typescript
colors: {
  primary: '#1e40af',      // Deep blue
  secondary: '#3b82f6',    // Bright blue
  accent: '#fbbf24',       // Gold accent
  success: '#059669',      // Green
  warning: '#d97706',      // Orange
  error: '#dc2626',        // Red
}
```

#### Modern Purple
```typescript
colors: {
  primary: '#7c3aed',      // Purple
  secondary: '#a78bfa',    // Light purple
  accent: '#fbbf24',       // Gold accent
  success: '#10b981',      // Green
  warning: '#f59e0b',      // Amber
  error: '#ef4444',        // Red
}
```

#### Warm Orange
```typescript
colors: {
  primary: '#ea580c',      // Orange
  secondary: '#fb923c',    // Light orange
  accent: '#3b82f6',       // Blue accent
  success: '#16a34a',      // Green
  warning: '#ca8a04',      // Yellow
  error: '#dc2626',        // Red
}
```

## 📝 Content Customization

### Hero Section
The main headline and value proposition:

```typescript
hero: {
  eyebrow: "For Hotels",                    // Industry/target audience
  title: "Your Compelling Headline",        // Main value proposition
  subtitle: "Your detailed description",    // Supporting text
  primaryCta: { 
    label: "Primary Action → Get Started", 
    href: "/start" 
  },
  secondaryCta: { 
    label: "Learn More", 
    href: "#learn" 
  },
  badges: ["Feature 1", "Feature 2", "Feature 3"]  // Key benefits
}
```

### Speed Facts
Statistics that prove your value:

```typescript
speedFacts: {
  title: "Why Choose Us",
  facts: [
    { 
      stat: "40%", 
      label: "improvement in efficiency", 
      source: "Industry Report" 
    },
    { 
      stat: "2x", 
      label: "faster than competitors", 
      source: "Benchmark Study" 
    }
  ]
}
```

### Features
Your product's key features or process steps:

```typescript
features: [
  { 
    title: "Step 1: Assessment", 
    body: "We evaluate your current situation", 
    icon: "Assessment" 
  },
  { 
    title: "Step 2: Implementation", 
    body: "We implement our solution", 
    icon: "Build" 
  }
]
```

**Available Icons**: Use any Material-UI icon name (e.g., "Assessment", "Build", "Analytics", "Speed", "TrendingUp", "QueryStats")

### Pricing
Flexible pricing structure:

```typescript
pricing: {
  blurb: "Simple pricing with guaranteed results",
  plans: [
    { 
      name: "Starter", 
      price: "$99", 
      note: "per month",
      description: "Perfect for small businesses",
      features: [
        "Core features included",
        "Basic support",
        "30-day guarantee"
      ], 
      highlighted: true,
      cta: { label: "Start Free Trial", href: "/trial" } 
    }
  ]
}
```

### Lead Magnet
Customizable forms for different products:

```typescript
leadMagnet: {
  title: "Get Your Free Guide",
  description: "Download our comprehensive guide",
  cta: { label: "Download Now", href: "/guide" },
  form: {
    fields: [
      { 
        name: "name", 
        label: "Full Name", 
        type: "text", 
        required: true 
      },
      { 
        name: "company", 
        label: "Company", 
        type: "text", 
        required: false 
      },
      { 
        name: "industry", 
        label: "Industry", 
        type: "select", 
        required: true,
        options: ["Technology", "Healthcare", "Finance", "Retail"]
      },
      { 
        name: "challenges", 
        label: "Biggest Challenges", 
        type: "textarea", 
        required: false,
        rows: 4
      }
    ],
    submitText: "Get Free Guide",
    successMessage: "Thanks! Check your email for the download link."
  }
}
```

**Field Types Available**:
- `text` - Single line text input
- `email` - Email input with validation
- `number` - Numeric input
- `textarea` - Multi-line text input
- `select` - Dropdown selection

## 🖼️ Assets & Images

### Required Assets
Each product needs these images:

```
public/images/your-product-id/
├── hero-dashboard.png    # Main hero image
├── logo.png             # Product logo
└── other-assets.png     # Additional images
```

### Asset Guidelines
- **Hero Image**: 2080x1168px (16:9 ratio) - Shows your product in action
- **Logo**: 200x200px minimum - Your product logo
- **File Formats**: PNG for logos, JPG/PNG for photos
- **Optimization**: Compress images for web (under 500KB for hero)

### Example Asset Structure
```
public/images/
├── ai-frontdesk/
│   ├── hero-dashboard.png
│   └── logo.png
├── restaurant-ai/
│   ├── hero-dashboard.png
│   └── logo.png
└── retail-ai/
    ├── hero-dashboard.png
    └── logo.png
```

## 🔧 Creating a New Product

### Step 1: Generate Product Configuration
```typescript
// scripts/create-product.ts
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
    // Add more content sections...
  }
});
```

### Step 2: Add Product Assets
```bash
mkdir -p public/images/restaurant-ai
# Add your images to this directory
```

### Step 3: Update Product Switcher
The generator script automatically adds your product to the switcher.

### Step 4: Set Environment Variable
```bash
# .env.local
NEXT_PUBLIC_PRODUCT_ID=restaurant-ai
```

### Step 5: Deploy
Your new product is ready to use!

## 📱 Responsive Design

### Mobile-First Approach
All components automatically adapt to:
- **Mobile**: 320px+ (xs)
- **Tablet**: 768px+ (md)
- **Desktop**: 1024px+ (lg)
- **Large Desktop**: 1280px+ (xl)

### Custom Breakpoints
```typescript
// In component styling
sx={{ 
  fontSize: { 
    xs: "clamp(36px, 8vw, 56px)",    // Mobile
    md: "clamp(56px, 6vw, 88px)"     // Desktop
  } 
}}
```

## 🎯 Industry-Specific Customization

### For Hotels
```typescript
hero: {
  eyebrow: "For Hotels",
  title: "More direct bookings in 30 days. Replies in 60 seconds.",
  subtitle: "We implement availability + speed upgrades across phone, WhatsApp, and web—and prove ROI in 7 days.",
  badges: ["30-day pilot", "60-second replies", "ROI proven", "Done for you"]
}
```

### For Restaurants
```typescript
hero: {
  eyebrow: "For Restaurants",
  title: "Increase table bookings by 40% in 2 weeks",
  subtitle: "We automate your reservation system and optimize table utilization with AI-powered insights.",
  badges: ["2-week pilot", "40% increase", "ROI proven", "Free setup"]
}
```

### For E-commerce
```typescript
hero: {
  eyebrow: "For E-commerce",
  title: "Boost conversions by 35% with AI-powered personalization",
  subtitle: "We analyze customer behavior and deliver personalized experiences that drive sales.",
  badges: ["30-day trial", "35% lift", "ROI proven", "Easy integration"]
}
```

### For SaaS
```typescript
hero: {
  eyebrow: "For SaaS Companies",
  title: "Reduce churn by 50% with intelligent customer success",
  subtitle: "We predict customer needs and automate success workflows to keep your customers happy.",
  badges: ["Free trial", "50% churn reduction", "ROI proven", "API-first"]
}
```

## 🔄 Product Switching

### Development Mode
Use the product switcher in the top-right corner:
1. Click the product name button
2. Select your desired product
3. Page reloads with new product

### Production Mode
Set environment variables:
```bash
# .env.production
NEXT_PUBLIC_PRODUCT_ID=your-product-id

# Or set at runtime
NEXT_PUBLIC_PRODUCT_ID=restaurant-ai npm run build
```

### Multiple Products on Same Domain
```bash
# Product 1
NEXT_PUBLIC_PRODUCT_ID=ai-frontdesk npm run build

# Product 2  
NEXT_PUBLIC_PRODUCT_ID=restaurant-ai npm run build
```

## 🎨 Advanced Theming

### Custom CSS Variables
```css
/* app/styles/products/your-product.css */
:root {
  --product-primary: #your-color;
  --product-secondary: #your-color;
}

/* Use in components */
.myComponent {
  color: var(--product-primary);
  border-color: var(--product-secondary);
}
```

### Dark/Light Mode Support
```typescript
// Colors automatically adapt to theme
colors: {
  primary: '#6f42c1',      // Light mode
  // Dark mode automatically generated
}
```

## 📊 Analytics & Tracking

### Product-Specific Tracking
```typescript
// In your tracking code
const product = useProduct();
gtag('config', 'GA_MEASUREMENT_ID', {
  custom_map: {
    'product_name': product.name,
    'product_id': product.id
  }
});
```

### Conversion Tracking
```typescript
// Track form submissions by product
const handleFormSubmit = () => {
  gtag('event', 'form_submit', {
    'product_name': product.name,
    'form_type': 'lead_magnet'
  });
};
```

## 🚀 Performance Optimization

### Image Optimization
- Use Next.js Image component for automatic optimization
- Compress images before uploading
- Use appropriate formats (WebP for photos, PNG for logos)

### Code Splitting
- Components automatically code-split by product
- Only load product-specific assets when needed

### Caching
- Product configurations are cached
- Assets are cached with product-specific keys

## 🔍 SEO & Metadata

### Product-Specific SEO
```typescript
seo: {
  title: "Your Product Name - Your Value Proposition",
  description: "Your product description and benefits. Include relevant keywords.",
  keywords: ["your industry", "your solution", "your benefits"]
}
```

### Dynamic Metadata
```typescript
// In your page components
export const metadata = {
  title: product.seo.title,
  description: product.seo.description,
  keywords: product.seo.keywords,
};
```

## 🧪 Testing & Quality Assurance

### Test Checklist
- [ ] Product loads correctly
- [ ] All content displays properly
- [ ] Colors are applied correctly
- [ ] Forms work as expected
- [ ] Responsive design works
- [ ] SEO metadata is correct
- [ ] Performance is acceptable

### A/B Testing
```typescript
// Test different product configurations
const productA = getProductConfig('product-a');
const productB = getProductConfig('product-b');

// Randomly assign products
const testProduct = Math.random() > 0.5 ? productA : productB;
```

## 🆘 Troubleshooting

### Common Issues

#### Product Not Loading
```bash
# Check environment variable
echo $NEXT_PUBLIC_PRODUCT_ID

# Verify product exists in switcher
cat lib/products/product-switcher.ts
```

#### Colors Not Applying
```typescript
// Check if theme provider is wrapping components
// Ensure ProductThemeProvider is in layout.tsx
```

#### Forms Not Working
```typescript
// Verify form configuration
console.log(product.content.leadMagnet);

// Check field types are supported
// text, email, number, textarea, select
```

#### Build Errors
```bash
# Clear Next.js cache
rm -rf .next

# Reinstall dependencies
npm install

# Check TypeScript errors
npm run type-check
```

## 📚 Examples & Templates

### Complete Product Template
See `lib/products/product-template.ts` for a full example.

### Industry Templates
- **B2B SaaS**: Focus on ROI, enterprise features, integrations
- **E-commerce**: Emphasize conversions, personalization, mobile
- **Service Business**: Highlight expertise, results, testimonials
- **Marketplace**: Show network effects, user growth, transactions

### Content Patterns
- **Problem → Solution → Results**
- **Before → After → Proof**
- **Feature → Benefit → Outcome**
- **Challenge → Approach → Success**

## 🎯 Best Practices

### Content Strategy
1. **Start with the problem** - What pain point does your product solve?
2. **Show the solution** - How does your product work?
3. **Prove the results** - What outcomes can customers expect?
4. **Remove friction** - Make it easy to get started

### Design Principles
1. **Consistency** - Use your brand colors throughout
2. **Clarity** - Make your value proposition crystal clear
3. **Credibility** - Include social proof and results
4. **Conversion** - Clear CTAs and minimal friction

### Technical Guidelines
1. **Performance** - Optimize images and assets
2. **Accessibility** - Ensure proper contrast and readability
3. **Mobile-first** - Design for mobile users first
4. **SEO-friendly** - Use proper headings and metadata

## 🚀 Next Steps

### Immediate Actions
1. **Test the current system** - Switch between products
2. **Create your first custom product** - Use the generator script
3. **Add your assets** - Images, logos, and branding
4. **Deploy and test** - Verify everything works

### Advanced Features
1. **Custom components** - Add product-specific sections
2. **Advanced theming** - Custom CSS and animations
3. **A/B testing** - Test different configurations
4. **Analytics integration** - Track product performance

### Support & Resources
- **Documentation**: Check `lib/products/README.md`
- **Examples**: See existing product configurations
- **Templates**: Use the product template as a starting point
- **Generator**: Use the script for quick product creation

---

**Your product abstraction system is now 100% complete and ready for production use!** 🎉

With this guide, you can create unlimited products with different branding, content, and lead magnets while maintaining a single, maintainable codebase.
