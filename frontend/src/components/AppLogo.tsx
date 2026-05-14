import React from 'react';
import { Box, useTheme } from '@mui/material';
import { School } from '@mui/icons-material';

export const AppLogo: React.FC<{ size?: number }> = ({ size = 80 }) => {
  const theme = useTheme();
  
  return (
    <Box
      sx={{
        width: size,
        height: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '50%',
        background: 'linear-gradient(45deg, #1565C0, #64B5F6)',
        boxShadow: '0 4px 8px rgba(21, 101, 192, 0.3)',
        p: 2,
      }}
    >
      <School
        sx={{
          width: '100%',
          height: '100%',
          color: 'white',
        }}
      />
    </Box>
  );
}; 