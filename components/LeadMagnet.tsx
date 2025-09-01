"use client";
import { useState } from 'react';
import { Box, Button, TextField, Typography, Paper, Stack, Alert } from '@mui/material';
import { useProduct } from '@/lib/products/ProductContext';

export default function LeadMagnet() {
  const product = useProduct();
  const { leadMagnet } = product.content;
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Handle different field types
  const renderField = (field: any) => {
    switch (field.type) {
      case 'textarea':
        return (
          <TextField
            key={field.name}
            name={field.name}
            label={field.label}
            multiline
            rows={4}
            required={field.required}
            placeholder={field.placeholder}
            value={formData[field.name] || ''}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
            fullWidth
            variant="outlined"
          />
        );
      case 'select':
        return (
          <TextField
            key={field.name}
            name={field.name}
            label={field.label}
            select
            required={field.required}
            value={formData[field.name] || ''}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
            fullWidth
            variant="outlined"
          >
            {field.options?.map((option: string) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </TextField>
        );
      default:
        return (
          <TextField
            key={field.name}
            name={field.name}
            label={field.label}
            type={field.type}
            required={field.required}
            placeholder={field.placeholder}
            value={formData[field.name] || ''}
            onChange={(e) => handleInputChange(field.name, e.target.value)}
            fullWidth
            variant="outlined"
          />
        );
    }
  };

  const handleInputChange = (fieldName: string, value: string) => {
    setFormData(prev => ({ ...prev, [fieldName]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      // Here you would typically send the data to your API
      // For now, we'll simulate a successful submission
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setIsSubmitted(true);
      setFormData({});
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <Paper sx={{ p: 4, textAlign: 'center', backgroundColor: 'success.light', color: 'success.contrastText' }}>
        <Typography variant="h6" gutterBottom>
          🎉 Thank you!
        </Typography>
        <Typography>
          {leadMagnet.form.successMessage}
        </Typography>
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 4, maxWidth: 600, mx: 'auto' }}>
      <Stack spacing={3}>
        <Box textAlign="center">
          <Typography variant="h4" component="h2" gutterBottom>
            {leadMagnet.title}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {leadMagnet.description}
          </Typography>
        </Box>

        {error && (
          <Alert severity="error" onClose={() => setError(null)}>
            {error}
          </Alert>
        )}

        <form onSubmit={handleSubmit}>
          <Stack spacing={3}>
            {leadMagnet.form.fields.map((field) => renderField(field))}
            
            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={isSubmitting}
              sx={{ 
                py: 1.5,
                fontSize: "1.1rem",
                fontWeight: "bold",
                backgroundColor: product.colors.primary,
                '&:hover': {
                  backgroundColor: product.colors.secondary,
                }
              }}
            >
              {isSubmitting ? 'Submitting...' : leadMagnet.form.submitText}
            </Button>
          </Stack>
        </form>

        <Box textAlign="center">
          <Button
            href={leadMagnet.cta.href}
            variant="outlined"
            size="large"
            sx={{ 
              borderColor: product.colors.primary,
              color: product.colors.primary,
              '&:hover': {
                borderColor: product.colors.secondary,
                color: product.colors.secondary,
              }
            }}
          >
            {leadMagnet.cta.label}
          </Button>
        </Box>
      </Stack>
    </Paper>
  );
}
