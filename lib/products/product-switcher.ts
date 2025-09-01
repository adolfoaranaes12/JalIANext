import { aiFrontDeskConfig } from './ai-frontdesk';
import { ProductConfig } from './config';

// Add more product configurations here
export const products: Record<string, ProductConfig> = {
  'ai-frontdesk': aiFrontDeskConfig,
  // 'restaurant-ai': restaurantAIConfig,
  // 'retail-ai': retailAIConfig,
};

export function getProductConfig(productId: string): ProductConfig {
  return products[productId] || aiFrontDeskConfig;
}

export function getCurrentProductId(): string {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('product-id') || 'ai-frontdesk';
  }
  return process.env.NEXT_PUBLIC_PRODUCT_ID || 'ai-frontdesk';
}

export function setCurrentProductId(productId: string): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem('product-id', productId);
  }
}

export function getCurrentProduct(): ProductConfig {
  const productId = getCurrentProductId();
  return getProductConfig(productId);
}
