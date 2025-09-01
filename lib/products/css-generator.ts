import { ProductConfig } from './config';

export function generateProductCSS(product: ProductConfig): string {
  return `
/* Product: ${product.name} */
:root {
  --product-primary-color: ${product.colors.primary};
  --product-secondary-color: ${product.colors.secondary};
  --product-accent-color: ${product.colors.accent};
  --product-success-color: ${product.colors.success};
  --product-warning-color: ${product.colors.warning};
  --product-error-color: ${product.colors.error};
}

/* Light theme overrides */
.light-theme {
  --product-primary-color: ${product.colors.primary};
  --product-secondary-color: ${product.colors.secondary};
  --product-accent-color: ${product.colors.accent};
  --product-success-color: ${product.colors.success};
  --product-warning-color: ${product.colors.warning};
  --product-error-color: ${product.colors.error};
}

/* Dark theme overrides */
.dark {
  --product-primary-color: ${adjustColorBrightness(product.colors.primary, 1.2)};
  --product-secondary-color: ${adjustColorBrightness(product.colors.secondary, 1.2)};
  --product-accent-color: ${adjustColorBrightness(product.colors.accent, 1.2)};
  --product-success-color: ${adjustColorBrightness(product.colors.success, 1.2)};
  --product-warning-color: ${adjustColorBrightness(product.colors.warning, 1.2)};
  --product-error-color: ${adjustColorBrightness(product.colors.error, 1.2)};
}

/* Product-specific utility classes */
.text-product-primary { color: var(--product-primary-color) !important; }
.text-product-secondary { color: var(--product-secondary-color) !important; }
.text-product-accent { color: var(--product-accent-color) !important; }
.text-product-success { color: var(--product-success-color) !important; }
.text-product-warning { color: var(--product-warning-color) !important; }
.text-product-error { color: var(--product-error-color) !important; }

.bg-product-primary { background-color: var(--product-primary-color) !important; }
.bg-product-secondary { background-color: var(--product-secondary-color) !important; }
.bg-product-accent { background-color: var(--product-accent-color) !important; }
.bg-product-success { background-color: var(--product-success-color) !important; }
.bg-product-warning { background-color: var(--product-warning-color) !important; }
.bg-product-error { background-color: var(--product-error-color) !important; }

.border-product-primary { border-color: var(--product-primary-color) !important; }
.border-product-secondary { border-color: var(--product-secondary-color) !important; }
.border-product-accent { border-color: var(--product-accent-color) !important; }
.border-product-success { border-color: var(--product-success-color) !important; }
.border-product-warning { border-color: var(--product-warning-color) !important; }
.border-product-error { border-color: var(--product-error-color) !important; }
`;
}

// Helper function to adjust color brightness for dark theme
function adjustColorBrightness(hex: string, factor: number): string {
  // Convert hex to RGB
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  
  // Adjust brightness
  const newR = Math.min(255, Math.round(r * factor));
  const newG = Math.min(255, Math.round(g * factor));
  const newB = Math.min(255, Math.round(b * factor));
  
  // Convert back to hex
  return `#${newR.toString(16).padStart(2, '0')}${newG.toString(16).padStart(2, '0')}${newB.toString(16).padStart(2, '0')}`;
}
