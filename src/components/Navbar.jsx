import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import useScrollTrigger from '@mui/material/useScrollTrigger';
import { Menu, X, FileDown, ArrowUpRight } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { navItems } from '../data/social';
import { personalData } from '../data/personal';
import { useActiveSection } from '../hooks/useActiveSection';
import { scrollToElement } from '../utils/helpers';
import profileImage from '../SubhamProfile.jpeg';
import { useResumeModal } from '../context/ResumeModalContext';

const sectionList = ['hero', 'about', 'skills', 'experience', 'projects', 'research', 'education', 'contact'];

const Navbar = () => {
  const { openResumeModal } = useResumeModal();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const activeSection = useActiveSection(sectionList, 100);
  const isHomePage = location.pathname === '/';

  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 20,
  });

  const handleDrawerToggle = () => {
    setMobileOpen((prev) => !prev);
  };

  const handleNavClick = (href) => {
    const sectionId = href.replace('#', '');
    if (isHomePage) {
      scrollToElement(sectionId);
    } else {
      navigate(`/#${sectionId}`);
    }
    setMobileOpen(false);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1100,
          color: 'text.primary',
          backgroundColor: (theme) =>
            trigger
              ? theme.palette.mode === 'dark'
                ? 'rgba(8, 10, 15, 0.92)'
                : 'rgba(255, 255, 255, 0.92)'
              : theme.palette.mode === 'dark'
                ? 'rgba(8, 10, 15, 0.75)'
                : 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderBottom: '1px solid',
          borderColor: trigger ? 'divider' : 'rgba(128, 128, 128, 0.12)',
          transition: 'all 0.25s ease',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: { xs: 64, md: 72 }, justifyContent: 'space-between' }}>
            {/* Logo / Personal Brand */}
            <Box
              onClick={() => handleNavClick('#hero')}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: { xs: 1, sm: 1.5 },
                cursor: 'pointer',
                userSelect: 'none',
                minWidth: 0,
              }}
            >
              <Avatar
                src={profileImage}
                alt={personalData.name}
                imgProps={{
                  style: {
                    objectPosition: personalData.avatarSettings?.objectPosition || 'center top',
                    transform: `scale(${personalData.avatarSettings?.zoom || 1})`,
                    transformOrigin: personalData.avatarSettings?.objectPosition || 'center top',
                  },
                }}
                sx={{
                  width: { xs: 36, sm: 44 },
                  height: { xs: 36, sm: 44 },
                  borderRadius: { xs: '9px', sm: '12px' },
                  border: '2px solid',
                  borderColor: 'primary.main',
                  boxShadow: '0 4px 14px rgba(59, 130, 246, 0.35)',
                  overflow: 'hidden',
                  flexShrink: 0,
                }}
              >
                SK
              </Avatar>
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontWeight: 700,
                    lineHeight: 1.2,
                    color: 'text.primary',
                    fontSize: { xs: '0.9rem', sm: '1.05rem' },
                    maxWidth: { xs: 150, sm: 220, md: 'none' },
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {personalData.name}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: 'text.secondary',
                    fontSize: '0.72rem',
                    letterSpacing: '0.03em',
                    display: { xs: 'none', sm: 'block' },
                    whiteSpace: 'nowrap',
                  }}
                >
                  Full-Stack Engineer
                </Typography>
              </Box>
            </Box>

            {/* Desktop Navigation Links */}
            <Box
              sx={{
                display: { xs: 'none', md: 'flex' },
                alignItems: 'center',
                gap: 0.5,
                backgroundColor: (theme) =>
                  theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.03)',
                padding: '4px 8px',
                borderRadius: '12px',
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              {navItems.map((item) => {
                const sectionId = item.href.replace('#', '');
                const isActive = isHomePage && activeSection === sectionId;

                return (
                  <Button
                    key={item.label}
                    onClick={() => handleNavClick(item.href)}
                    size="small"
                    sx={{
                      px: 1.6,
                      py: 0.7,
                      fontSize: '0.85rem',
                      fontWeight: isActive ? 600 : 500,
                      color: isActive ? 'primary.main' : 'text.secondary',
                      backgroundColor: isActive
                        ? (theme) =>
                            theme.palette.mode === 'dark'
                              ? 'rgba(59, 130, 246, 0.12)'
                              : 'rgba(37, 99, 235, 0.08)'
                        : 'transparent',
                      borderRadius: '8px',
                      '&:hover': {
                        color: 'text.primary',
                        backgroundColor: (theme) =>
                          theme.palette.mode === 'dark'
                            ? 'rgba(255, 255, 255, 0.06)'
                            : 'rgba(0, 0, 0, 0.05)',
                      },
                    }}
                  >
                    {item.label}
                  </Button>
                );
              })}
            </Box>

            {/* Actions: Theme Toggle + Resume Button + Mobile Hamburger */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
              <ThemeToggle />

              <Button
                variant="outlined"
                color="primary"
                size="small"
                onClick={openResumeModal}
                startIcon={<FileDown size={16} />}
                sx={{
                  display: { xs: 'none', sm: 'inline-flex' },
                  borderRadius: '10px',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  py: 0.8,
                  px: 1.8,
                }}
              >
                Resume
              </Button>

              <IconButton
                aria-label="Open navigation drawer"
                edge="end"
                onClick={handleDrawerToggle}
                sx={{
                  display: { md: 'none' },
                  color: 'text.primary',
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: '10px',
                  padding: '8px',
                  backgroundColor: (theme) =>
                    theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.03)',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    backgroundColor: (theme) =>
                      theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)',
                    borderColor: 'primary.main',
                  },
                }}
              >
                {mobileOpen ? <X size={20} color="currentColor" /> : <Menu size={20} color="currentColor" />}
              </IconButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Spacer to maintain document flow under fixed AppBar */}
      <Toolbar sx={{ minHeight: { xs: '64px !important', md: '72px !important' } }} />

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        PaperProps={{
          sx: {
            width: 280,
            backgroundColor: 'background.paper',
            p: 3,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          },
        }}
      >
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Avatar
                src={profileImage}
                alt={personalData.name}
                imgProps={{
                  style: {
                    objectPosition: personalData.avatarSettings?.objectPosition || 'center top',
                    transform: `scale(${personalData.avatarSettings?.zoom || 1})`,
                    transformOrigin: personalData.avatarSettings?.objectPosition || 'center top',
                  },
                }}
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: '10px',
                  border: '2px solid',
                  borderColor: 'primary.main',
                  overflow: 'hidden',
                }}
              >
                SK
              </Avatar>
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                {personalData.name}
              </Typography>
            </Box>
            <IconButton onClick={handleDrawerToggle} size="small">
              <X size={20} />
            </IconButton>
          </Box>

          <List sx={{ pt: 1 }}>
            {navItems.map((item) => {
              const sectionId = item.href.replace('#', '');
              const isActive = isHomePage && activeSection === sectionId;

              return (
                <ListItem key={item.label} disablePadding sx={{ mb: 0.5 }}>
                  <ListItemButton
                    onClick={() => handleNavClick(item.href)}
                    sx={{
                      borderRadius: '10px',
                      backgroundColor: isActive
                        ? (theme) =>
                            theme.palette.mode === 'dark'
                              ? 'rgba(59, 130, 246, 0.15)'
                              : 'rgba(37, 99, 235, 0.1)'
                        : 'transparent',
                      color: isActive ? 'primary.main' : 'text.primary',
                    }}
                  >
                    <ListItemText
                      primary={item.label}
                      primaryTypographyProps={{
                        fontWeight: isActive ? 700 : 500,
                        fontSize: '0.95rem',
                      }}
                    />
                  </ListItemButton>
                </ListItem>
              );
            })}
          </List>
        </Box>

        <Box sx={{ pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
          <Button
            variant="contained"
            fullWidth
            onClick={() => {
              setMobileOpen(false);
              openResumeModal();
            }}
            startIcon={<FileDown size={18} />}
            sx={{ mb: 1.5 }}
          >
            Download Resume
          </Button>
          <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', textAlign: 'center' }}>
            {personalData.role}
          </Typography>
        </Box>
      </Drawer>
    </>
  );
};

export default Navbar;
