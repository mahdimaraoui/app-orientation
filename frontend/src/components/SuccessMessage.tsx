import React from 'react';
import { Alert, AlertTitle, Box } from '@mui/material';

interface SuccessMessageProps {
  title?: string;
  message: string;
}

export const SuccessMessage: React.FC<SuccessMessageProps> = ({
  title = 'Succès',
  message,
}) => {
  return (
    <Box sx={{ mb: 2 }}>
      <Alert severity="success">
        <AlertTitle>{title}</AlertTitle>
        {message}
      </Alert>
    </Box>
  );
}; 