import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';

const LoadingScreen = () => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'background.default',
        color: 'text.primary',
        gap: 2,
      }}
    >
      <Box
        sx={{
          width: 56,
          height: 56,
          borderRadius: '16px',
          background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 25px rgba(59, 130, 246, 0.4)',
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 800, color: '#ffffff' }}>
          SK
        </Typography>
      </Box>
      <CircularProgress size={28} sx={{ color: 'primary.main', mt: 1 }} />
    </Box>
  );
};

export default LoadingScreen;
