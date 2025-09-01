"use client";
import { useState } from 'react';
import { Box, Button, Menu, MenuItem, Typography } from '@mui/material';
import { useProduct } from '@/lib/products/ProductContext';
import { products, setCurrentProductId } from '@/lib/products/product-switcher';

export default function ProductSwitcher() {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const currentProduct = useProduct();
  
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  
  const handleClose = () => {
    setAnchorEl(null);
  };
  
  const handleProductSelect = (productId: string) => {
    setCurrentProductId(productId);
    window.location.reload(); // Reload to apply new product
    handleClose();
  };
  
  // Only show in development
  if (process.env.NODE_ENV === 'production') {
    return null;
  }
  
  return (
    <Box sx={{ position: 'fixed', top: 20, right: 20, zIndex: 9999 }}>
      <Button
        variant="outlined"
        size="small"
        onClick={handleClick}
        sx={{ 
          backgroundColor: 'rgba(0,0,0,0.8)', 
          color: 'white',
          borderColor: 'rgba(255,255,255,0.3)',
          '&:hover': {
            backgroundColor: 'rgba(0,0,0,0.9)',
            borderColor: 'rgba(255,255,255,0.5)',
          }
        }}
      >
        🎨 {currentProduct.name}
      </Button>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        PaperProps={{
          sx: {
            backgroundColor: 'rgba(0,0,0,0.9)',
            color: 'white',
            border: '1px solid rgba(255,255,255,0.2)',
          }
        }}
      >
        {Object.entries(products).map(([id, product]) => (
          <MenuItem 
            key={id} 
            onClick={() => handleProductSelect(id)}
            selected={id === currentProduct.id}
            sx={{
              '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' },
              '&.Mui-selected': { backgroundColor: 'rgba(255,255,255,0.2)' }
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box 
                sx={{ 
                  width: 12, 
                  height: 12, 
                  borderRadius: '50%', 
                  backgroundColor: product.colors.primary 
                }} 
              />
              <Typography variant="body2">{product.name}</Typography>
            </Box>
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
}
