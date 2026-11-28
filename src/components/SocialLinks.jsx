import React from 'react';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { socialLinks } from '../data/social';

const iconMap = {
  Github: Github,
  Linkedin: Linkedin,
  Mail: Mail,
  Phone: Phone,
};

const SocialLinks = ({ sx = {}, size = 'medium', variant = 'icon' }) => {
  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ...sx }}>
      {socialLinks.map((item) => {
        const IconComponent = iconMap[item.icon] || Mail;

        return (
          <Tooltip key={item.name} title={item.label} arrow>
            <IconButton
              component="a"
              href={item.url}
              target={item.url.startsWith('mailto:') || item.url.startsWith('tel:') ? undefined : '_blank'}
              rel={item.url.startsWith('mailto:') || item.url.startsWith('tel:') ? undefined : 'noopener noreferrer'}
              aria-label={item.label}
              size={size}
              sx={{
                color: 'text.secondary',
                border: '1px solid',
                borderColor: 'divider',
                borderRadius: '10px',
                transition: 'all 0.2s ease',
                backgroundColor: (theme) =>
                  theme.palette.mode === 'dark'
                    ? 'rgba(255, 255, 255, 0.03)'
                    : 'rgba(0, 0, 0, 0.02)',
                '&:hover': {
                  color: 'primary.main',
                  borderColor: 'primary.main',
                  backgroundColor: (theme) =>
                    theme.palette.mode === 'dark'
                      ? 'rgba(59, 130, 246, 0.1)'
                      : 'rgba(37, 99, 235, 0.08)',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              <IconComponent size={19} />
            </IconButton>
          </Tooltip>
        );
      })}
    </Box>
  );
};

export default SocialLinks;
