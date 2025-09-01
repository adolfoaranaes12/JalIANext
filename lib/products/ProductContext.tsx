"use client";
import { createContext, useContext, ReactNode } from 'react';
import { ProductConfig } from './config';

const ProductContext = createContext<ProductConfig | null>(null);

export function ProductProvider({ 
  children, 
  config 
}: { 
  children: ReactNode; 
  config: ProductConfig; 
}) {
  return (
    <ProductContext.Provider value={config}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProduct() {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProduct must be used within a ProductProvider');
  }
  return context;
}
