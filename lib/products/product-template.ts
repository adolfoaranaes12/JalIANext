import { ProductConfig } from './config';

// This is a complete template for creating new products
export const productTemplate: ProductConfig = {
  id: 'your-product-id',
  name: 'Your Product Name',
  description: 'Your product description and value proposition',
  
  colors: {
    primary: '#3b82f6',      // Blue
    secondary: '#8b5cf6',     // Purple
    accent: '#f59e0b',        // Amber
    success: '#10b981',       // Green
    warning: '#f59e0b',       // Amber
    error: '#ef4444',         // Red
  },
  
  content: {
    hero: {
      eyebrow: "For Your Industry",
      title: "Your Compelling Headline",
      subtitle: "Your value proposition and what makes you different. This should be clear and compelling.",
      primaryCta: { label: "Primary Action → Get Started", href: "/start" },
      secondaryCta: { label: "Learn More", href: "#learn" },
      badges: ["Feature 1", "Feature 2", "Feature 3", "Feature 4"]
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
      { 
        title: "Step 1: Assessment", 
        body: "We evaluate your current situation and identify opportunities for improvement.", 
        icon: "Assessment" 
      },
      { 
        title: "Step 2: Implementation", 
        body: "We implement our solution with your team, ensuring smooth integration.", 
        icon: "Build" 
      },
      { 
        title: "Step 3: Results", 
        body: "We measure and prove the results with data and analytics.", 
        icon: "Analytics" 
      }
    ],
    
    stats: [
      { value: "≤2h", label: "Response time" },
      { value: "+15", label: "Improvement" },
      { value: "+$1,500", label: "Revenue lift" },
      { value: "100%", label: "ROI proven" }
    ],
    
    testimonials: [
      { 
        quote: "This solution transformed our business and exceeded our expectations. The results speak for themselves.", 
        author: "CEO, Company Name", 
        role: "Industry, Company Size" 
      }
    ],
    
    offer: {
      title: "Risk-free trial—see results or you don't pay",
      description: "We're confident you'll see results, but we only succeed when you do. No risk, all reward.",
      cta: { label: "Start Free Trial", href: "/trial" }
    },
    
    pricing: {
      blurb: "Simple, transparent pricing with guaranteed results.",
      plans: [
        { 
          name: "Starter", 
          price: "$99", 
          note: "per month",
          features: [
            "Core features included",
            "Basic support and training",
            "30-day money-back guarantee",
            "Access to knowledge base"
          ], 
          highlighted: true,
          cta: { label: "Start Free Trial", href: "/trial" } 
        }
      ]
    },
    
    faq: [
      { 
        q: "What if I don't see results?", 
        a: "We offer a money-back guarantee if you're not satisfied with the results. Your success is our success." 
      },
      { 
        q: "How long does implementation take?", 
        a: "Most customers see results within 30 days of implementation. We work quickly to get you up and running." 
      },
      { 
        q: "What support do you provide?", 
        a: "We provide comprehensive support throughout your journey with us, including training, documentation, and ongoing assistance." 
      },
      { 
        q: "Can I cancel anytime?", 
        a: "Yes, you can cancel your subscription at any time. No long-term contracts or hidden fees." 
      }
    ],
    
    leadMagnet: {
      title: "Get Your Free Guide",
      description: "Download our comprehensive guide and start improving your business today. No strings attached.",
      cta: { label: "Download Now", href: "/guide" },
      form: {
        fields: [
          { name: "name", label: "Full Name", type: "text", required: true, placeholder: "Enter your full name" },
          { name: "email", label: "Email", type: "email", required: true, placeholder: "Enter your email" },
          { name: "company", label: "Company", type: "text", required: false, placeholder: "Your company name" },
          { name: "role", label: "Job Title", type: "text", required: false, placeholder: "Your role or position" }
        ],
        submitText: "Get Free Guide",
        successMessage: "Thanks! Check your email for the download link. We'll also send you some additional resources to help you get started."
      }
    }
  },
  
  assets: {
    heroImage: "/images/your-product-id/hero-dashboard.png",
    logo: "/images/your-product-id/logo.png",
    favicon: "/favicon.ico",
  },
  
  seo: {
    title: "Your Product Name - Your Value Proposition",
    description: "Your product description and benefits. This should be compelling and include relevant keywords.",
    keywords: ["your industry", "your solution", "your benefits", "your keywords"]
  }
};

// Usage example:
// 1. Copy this template
// 2. Replace all placeholder values with your actual content
// 3. Update colors to match your brand
// 4. Customize content for your specific product
// 5. Add your assets to the public/images/your-product-id/ directory
// 6. Use the generateProduct script to create the final config file
