"use client";
import { ThemeProvider } from '@mui/material/styles';
import { ReactNode } from 'react';
import { useProduct } from '@/lib/products/ProductContext';
import { createProductTheme } from './dynamic-theme';

interface ProductThemeProviderProps {
  children: ReactNode;
}

export default function ProductThemeProvider({ children }: ProductThemeProviderProps) {
  const product = useProduct();
  const theme = createProductTheme(product);

  return (
    <ThemeProvider theme={theme}>
      {children}
    </ThemeProvider>
  );
}
