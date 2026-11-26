import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import { motion } from 'framer-motion';

const SectionHeading = ({
  badge,
  title,
  highlight,
  subtitle,
  align = 'left',
  sx = {}
}) => {
  const isCentered = align === 'center';

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5 }}
      sx={{
        mb: { xs: 4, md: 6 },
        textAlign: isCentered ? 'center' : 'left',
        ...sx,
      }}
    >
      {badge && (
        <Chip
          label={badge}
          size="small"
          sx={{
            mb: 1.5,
            fontWeight: 600,
            fontSize: '0.75rem',
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            backgroundColor: (theme) =>
              theme.palette.mode === 'dark'
                ? 'rgba(59, 130, 246, 0.12)'
                : 'rgba(37, 99, 235, 0.08)',
            color: 'primary.main',
            border: '1px solid',
            borderColor: (theme) =>
              theme.palette.mode === 'dark'
                ? 'rgba(59, 130, 246, 0.25)'
                : 'rgba(37, 99, 235, 0.2)',
          }}
        />
      )}

      <Typography
        variant="h3"
        component="h2"
        sx={{
          fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.5rem' },
          fontWeight: 800,
          color: 'text.primary',
          lineHeight: 1.2,
          mb: subtitle ? 1.5 : 0,
        }}
      >
        {title}{' '}
        {highlight && (
          <Box
            component="span"
            sx={{
              background: (theme) =>
                theme.palette.mode === 'dark'
                  ? 'linear-gradient(135deg, #3b82f6 0%, #a855f7 100%)'
                  : 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              display: 'inline',
            }}
          >
            {highlight}
          </Box>
        )}
      </Typography>

      {subtitle && (
        <Typography
          variant="body1"
          sx={{
            color: 'text.secondary',
            maxWidth: isCentered ? 720 : 640,
            mx: isCentered ? 'auto' : 0,
            fontSize: { xs: '0.95rem', md: '1.05rem' },
            lineHeight: 1.65,
          }}
        >
          {subtitle}
        </Typography>
      )}
    </Box>
  );
};

export default SectionHeading;
