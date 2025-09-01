import fs from 'fs';
import path from 'path';

interface ProductTemplate {
  name: string;
  id: string;
  colors: Record<string, string>;
  content: Record<string, any>;
}

function generateProduct(product: ProductTemplate) {
  const configContent = `import { ProductConfig } from '../lib/products/config';

export const ${product.id}Config: ProductConfig = {
  id: '${product.id}',
  name: '${product.name}',
  description: '${product.content.hero?.subtitle || 'Product description'}',
  
  colors: {
    primary: '${product.colors.primary}',
    secondary: '${product.colors.secondary}',
    accent: '${product.colors.accent}',
    success: '${product.colors.success}',
    warning: '${product.colors.warning}',
    error: '${product.colors.error}',
  },
  
  content: {
    hero: {
      eyebrow: product.content.hero?.eyebrow || "For Your Industry",
      title: product.content.hero?.title || "Your Value Proposition",
      subtitle: product.content.hero?.subtitle || "Your product description and benefits.",
      primaryCta: product.content.hero?.primaryCta || { label: "Get Started", href: "/start" },
      secondaryCta: product.content.hero?.secondaryCta || { label: "Learn More", href: "#learn" },
      badges: product.content.hero?.badges || ["Feature 1", "Feature 2", "Feature 3"]
    },
    speedFacts: {
      title: "Why Choose Us",
      facts: [
        { stat: "40%", label: "improvement in efficiency", source: "Industry Report" },
        { stat: "2x", label: "faster than competitors", source: "Benchmark Study" },
        { stat: "95%", label: "customer satisfaction", source: "Customer Survey" }
      ]
    },
    baselineVsFast: {
      title: "Before vs After",
      baseline: { responseTime: "24 hours", bookings: "10", revenue: "$1,000" },
      fast: { responseTime: "2 hours", bookings: "25", revenue: "$2,500" },
      delta: { bookings: "+15", revenue: "+$1,500" }
    },
    features: [
      { title: "Step 1: Assessment", body: "We evaluate your current situation and identify opportunities.", icon: "Assessment" },
      { title: "Step 2: Implementation", body: "We implement our solution with your team.", icon: "Implementation" },
      { title: "Step 3: Results", body: "We measure and prove the results with data.", icon: "Analytics" }
    ],
    stats: [
      { value: "≤2h", label: "Response time" },
      { value: "+15", label: "Improvement" },
      { value: "+$1,500", label: "Revenue lift" },
      { value: "100%", label: "ROI proven" }
    ],
    testimonials: [
      { quote: "This solution transformed our business and exceeded our expectations.", author: "CEO, Company Name", role: "Industry, Size" }
    ],
    offer: {
      title: "Risk-free trial—see results or you don't pay",
      description: "We're confident you'll see results, but we only succeed when you do.",
      cta: { label: "Start Free Trial", href: "/trial" }
    },
    pricing: {
      blurb: "Simple pricing with guaranteed results.",
      plans: [
        { 
          name: "Starter", 
          price: "$99", 
          note: "per month",
          features: [
            "Core features included",
            "Basic support",
            "30-day money-back guarantee"
          ], 
          highlighted: true,
          cta: { label: "Start Free Trial", href: "/trial" } 
        }
      ]
    },
    faq: [
      { q: "What if I don't see results?", a: "We offer a money-back guarantee if you're not satisfied with the results." },
      { q: "How long does implementation take?", a: "Most customers see results within 30 days of implementation." },
      { q: "What support do you provide?", a: "We provide comprehensive support throughout your journey with us." }
    ],
    leadMagnet: {
      title: "Get Your Free Guide",
      description: "Download our comprehensive guide and start improving today.",
      cta: { label: "Download Now", href: "/guide" },
      form: {
        fields: [
          { name: "name", label: "Full Name", type: "text", required: true, placeholder: "Enter your full name" },
          { name: "email", label: "Email", type: "email", required: true, placeholder: "Enter your email" },
          { name: "company", label: "Company", type: "text", required: false, placeholder: "Your company name" }
        ],
        submitText: "Get Free Guide",
        successMessage: "Thanks! Check your email for the download link."
      }
    }
  },
  
  assets: {
    heroImage: "/images/${product.id}/hero-dashboard.png",
    logo: "/images/${product.id}/logo.png",
    favicon: "/favicon.ico",
  },
  
  seo: {
    title: "${product.name} - ${product.content.hero?.subtitle || 'Product'}",
    description: "${product.content.hero?.subtitle || 'Product description'}",
    keywords: ["product", "AI", "automation"]
  }
};
`;

  // Write product config file
  const configPath = path.join(__dirname, `../lib/products/${product.id}.ts`);
  fs.writeFileSync(configPath, configContent);
  
  // Update product switcher
  const switcherPath = path.join(__dirname, '../lib/products/product-switcher.ts');
  let switcherContent = fs.readFileSync(switcherPath, 'utf8');
  
  // Add import
  const importLine = `import { ${product.id}Config } from './${product.id}';`;
  if (!switcherContent.includes(importLine)) {
    switcherContent = switcherContent.replace(
      'import { aiFrontDeskConfig } from \'./ai-frontdesk\';',
      `import { aiFrontDeskConfig } from './ai-frontdesk';\nimport { ${product.id}Config } from './${product.id}';`
    );
  }
  
  // Add to products object
  if (!switcherContent.includes(`'${product.id}': ${product.id}Config`)) {
    switcherContent = switcherContent.replace(
      "'ai-frontdesk': aiFrontDeskConfig,",
      `'ai-frontdesk': aiFrontDeskConfig,\n  '${product.id}': ${product.id}Config,`
    );
  }
  
  fs.writeFileSync(switcherPath, switcherContent);
  
  // Create asset directories
  const assetDir = path.join(__dirname, `../public/images/${product.id}`);
  if (!fs.existsSync(assetDir)) {
    fs.mkdirSync(assetDir, { recursive: true });
  }
  
  console.log(`✅ Generated product: ${product.name}`);
  console.log(`📁 Config file: lib/products/${product.id}.ts`);
  console.log(`📁 Asset directory: public/images/${product.id}/`);
  console.log(`🔄 Product switcher updated`);
  console.log(`\nNext steps:`);
  console.log(`1. Add your product images to public/images/${product.id}/`);
  console.log(`2. Customize the content in lib/products/${product.id}.ts`);
  console.log(`3. Set NEXT_PUBLIC_PRODUCT_ID=${product.id} in your environment`);
}

// Example usage
const exampleProduct: ProductTemplate = {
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
};

// Uncomment to generate the example product
// generateProduct(exampleProduct);

export { generateProduct };
export type { ProductTemplate };
