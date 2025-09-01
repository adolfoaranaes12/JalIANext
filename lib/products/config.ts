export interface ProductConfig {
  id: string;
  name: string;
  description: string;
  
  // Branding
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    success: string;
    warning: string;
    error: string;
  };
  
  // Content
  content: {
    hero: {
      eyebrow: string;
      title: string;
      subtitle: string;
      primaryCta: { label: string; href: string };
      secondaryCta: { label: string; href: string };
      badges: string[];
    };
    speedFacts: {
      title: string;
      facts: Array<{
        stat: string;
        label: string;
        source: string;
      }>;
    };
    baselineVsFast: {
      title: string;
      baseline: { responseTime: string; bookings: string; revenue: string };
      fast: { responseTime: string; bookings: string; revenue: string };
      delta: { bookings: string; revenue: string };
    };
    features: Array<{
      title: string;
      body: string;
      icon: string;
    }>;
    stats: Array<{
      value: string;
      label: string;
    }>;
    testimonials: Array<{
      quote: string;
      author: string;
      role: string;
    }>;
    offer: {
      title: string;
      description: string;
      cta: { label: string; href: string };
    };
    pricing: {
      blurb: string;
      plans: Array<{
        name: string;
        price: string;
        note?: string;
        description?: string;
        features: string[];
        highlighted: boolean;
        cta: { label: string; href: string };
      }>;
    };
    faq: Array<{
      q: string;
      a: string;
    }>;
    // Lead magnet configuration
    leadMagnet: {
      title: string;
      description: string;
      cta: { label: string; href: string };
      form: {
        fields: Array<{
          name: string;
          label: string;
          type: string;
          required: boolean;
          placeholder?: string;
          options?: string[]; // For select fields
          rows?: number; // For textarea fields
        }>;
        submitText: string;
        successMessage: string;
      };
    };
  };
  
  // Assets
  assets: {
    heroImage: string;
    logo: string;
    favicon: string;
  };
  
  // SEO
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
}
