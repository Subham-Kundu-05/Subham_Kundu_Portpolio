import React from 'react';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { ArrowLeft, Home as HomeIcon } from 'lucide-react';
import Seo from '../components/Seo';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <>
      <Seo title="404 - Page Not Found" description="The requested page could not be found." />

      <Container maxWidth="sm" sx={{ py: 14, textAlign: 'center' }}>
        <Box
          sx={{
            display: 'inline-block',
            p: 3,
            borderRadius: '24px',
            background: (theme) =>
              theme.palette.mode === 'dark' ? 'rgba(59, 130, 246, 0.1)' : 'rgba(37, 99, 235, 0.08)',
            mb: 3,
          }}
        >
          <Typography
            variant="h1"
            sx={{
              fontWeight: 800,
              fontSize: { xs: '4rem', sm: '6rem' },
              lineHeight: 1,
              background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            404
          </Typography>
        </Box>

        <Typography variant="h4" sx={{ fontWeight: 800, mb: 1.5, color: 'text.primary' }}>
          Page Not Found
        </Typography>

        <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4, lineHeight: 1.7 }}>
          The link you followed may be broken or the page may have been moved. You can return to the portfolio homepage below.
        </Typography>

        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/')}
          startIcon={<HomeIcon size={18} />}
          sx={{ borderRadius: '12px', fontWeight: 600, px: 3.5, py: 1.2 }}
        >
          Return to Homepage
        </Button>
      </Container>
    </>
  );
};

export default NotFound;
