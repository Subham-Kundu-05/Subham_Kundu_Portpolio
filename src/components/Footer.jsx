import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Link from '@mui/material/Link';
import Divider from '@mui/material/Divider';
import { personalData } from '../data/personal';
import SocialLinks from './SocialLinks';
import { scrollToElement } from '../utils/helpers';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      component="footer"
      sx={{
        mt: 'auto',
        backgroundColor: (theme) =>
          theme.palette.mode === 'dark' ? '#06080d' : '#f1f5f9',
        borderTop: '1px solid',
        borderColor: 'divider',
        py: { xs: 6, md: 8 },
      }}
    >
      <Container maxWidth="lg">
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', md: 'center' },
            gap: 3,
            mb: 4,
          }}
        >
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary', mb: 0.5 }}>
              {personalData.name}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 460 }}>
              {personalData.tagline}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: { xs: 'flex-start', md: 'flex-end' }, gap: 1.5 }}>
            <SocialLinks size="small" />
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              Built with React, Webpack & Material UI • Cloudflare Pages
            </Typography>
          </Box>
        </Box>

        <Divider sx={{ my: 3 }} />

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            © {currentYear} {personalData.name}. All rights reserved.
          </Typography>

          <Box sx={{ display: 'flex', gap: 3 }}>
            <Link
              component="button"
              onClick={() => scrollToElement('about')}
              underline="hover"
              sx={{ color: 'text.secondary', fontSize: '0.8rem', cursor: 'pointer' }}
            >
              About
            </Link>
            <Link
              component="button"
              onClick={() => scrollToElement('projects')}
              underline="hover"
              sx={{ color: 'text.secondary', fontSize: '0.8rem', cursor: 'pointer' }}
            >
              Projects
            </Link>
            <Link
              component="button"
              onClick={() => scrollToElement('research')}
              underline="hover"
              sx={{ color: 'text.secondary', fontSize: '0.8rem', cursor: 'pointer' }}
            >
              Research
            </Link>
            <Link
              component="button"
              onClick={() => scrollToElement('contact')}
              underline="hover"
              sx={{ color: 'text.secondary', fontSize: '0.8rem', cursor: 'pointer' }}
            >
              Contact
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
