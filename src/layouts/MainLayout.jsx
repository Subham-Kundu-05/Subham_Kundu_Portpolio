import React from 'react';
import Box from '@mui/material/Box';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollToTop from '../components/ScrollToTop';
import { useScrollProgress } from '../hooks/useScrollProgress';

const MainLayout = ({ children }) => {
  const scrollProgress = useScrollProgress();

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        position: 'relative',
        backgroundColor: 'background.default',
        color: 'text.primary',
      }}
    >
      {/* Top Scroll Progress Indicator */}
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          zIndex: 2000,
          backgroundColor: 'transparent',
        }}
      >
        <Box
          sx={{
            height: '100%',
            width: `${scrollProgress}%`,
            background: 'linear-gradient(90deg, #3b82f6 0%, #8b5cf6 50%, #06b6d4 100%)',
            transition: 'width 0.1s ease-out',
          }}
        />
      </Box>

      {/* Navigation Bar */}
      <Navbar />

      {/* Main Content Area */}
      <Box component="main" sx={{ flexGrow: 1 }}>
        {children}
      </Box>

      {/* Footer */}
      <Footer />

      {/* Floating Scroll To Top */}
      <ScrollToTop />
    </Box>
  );
};

export default MainLayout;
