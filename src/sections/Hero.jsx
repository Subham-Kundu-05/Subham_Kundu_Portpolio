import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import { motion } from 'framer-motion';
import { ArrowDown, FileDown, FolderGit2, Mail, Sparkles, Terminal, Code2, Server, Database } from 'lucide-react';
import { personalData } from '../data/personal';
import SocialLinks from '../components/SocialLinks';
import { scrollToElement } from '../utils/helpers';

const Hero = () => {
  return (
    <Box
      id="hero"
      component="section"
      sx={{
        minHeight: { xs: 'calc(100vh - 64px)', md: 'calc(100vh - 72px)' },
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        pt: { xs: 6, md: 8 },
        pb: { xs: 8, md: 10 },
        overflow: 'hidden',
      }}
    >
      {/* Background Ambient Glow */}
      <Box
        sx={{
          position: 'absolute',
          top: '-10%',
          left: '50%',
          transform: 'translateX(-50%)',
          width: { xs: 350, md: 750 },
          height: { xs: 350, md: 500 },
          borderRadius: '50%',
          background: (theme) =>
            theme.palette.mode === 'dark'
              ? 'radial-gradient(circle, rgba(59, 130, 246, 0.15) 0%, rgba(139, 92, 246, 0.08) 50%, transparent 70%)'
              : 'radial-gradient(circle, rgba(37, 99, 235, 0.08) 0%, rgba(124, 58, 237, 0.04) 50%, transparent 70%)',
          filter: 'blur(70px)',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={{ xs: 6, md: 4 }} alignItems="center">
          {/* Left Column: Introductions & CTA */}
          <Grid item xs={12} md={7}>
            <Box
              component={motion.div}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Badge */}
              <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, mb: 2.5 }}>
                <Chip
                  icon={<Sparkles size={14} color="#3b82f6" />}
                  label="Full-Stack & AI Product Development"
                  size="small"
                  sx={{
                    fontWeight: 600,
                    fontSize: '0.8rem',
                    letterSpacing: '0.03em',
                    backgroundColor: (theme) =>
                      theme.palette.mode === 'dark'
                        ? 'rgba(59, 130, 246, 0.1)'
                        : 'rgba(37, 99, 235, 0.08)',
                    color: 'primary.main',
                    border: '1px solid',
                    borderColor: (theme) =>
                      theme.palette.mode === 'dark'
                        ? 'rgba(59, 130, 246, 0.25)'
                        : 'rgba(37, 99, 235, 0.2)',
                    py: 0.5,
                  }}
                />
              </Box>

              {/* Title */}
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2rem', sm: '2.8rem', md: '3.5rem', lg: '3.75rem' },
                  fontWeight: 800,
                  lineHeight: 1.15,
                  letterSpacing: '-0.03em',
                  color: 'text.primary',
                  mb: 1.5,
                }}
              >
                Hi, I'm{' '}
                <Box
                  component="span"
                  sx={{
                    background: (theme) =>
                      theme.palette.mode === 'dark'
                        ? 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 60%, #06b6d4 100%)'
                        : 'linear-gradient(135deg, #2563eb 0%, #7c3aed 60%, #0284c7 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    display: 'inline',
                  }}
                >
                  {personalData.name}
                </Box>
              </Typography>

              {/* Professional Title Subheading */}
              <Typography
                variant="h4"
                component="h2"
                sx={{
                  fontSize: { xs: '1.05rem', sm: '1.35rem', md: '1.65rem' },
                  fontWeight: 600,
                  color: 'text.secondary',
                  mb: 2.5,
                }}
              >
                {personalData.role}
              </Typography>

              {/* Description */}
              <Typography
                variant="body1"
                sx={{
                  fontSize: { xs: '1rem', md: '1.1rem' },
                  lineHeight: 1.75,
                  color: 'text.secondary',
                  maxWidth: 620,
                  mb: 4,
                }}
              >
                {personalData.introduction}
              </Typography>

              {/* Technical Specialties Pills */}
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
                {['Python', 'FastAPI', 'React.js', 'PostgreSQL', 'AI/LLM Integration', 'REST APIs'].map((tech) => (
                  <Chip
                    key={tech}
                    label={tech}
                    size="small"
                    variant="outlined"
                    sx={{
                      fontSize: '0.78rem',
                      fontWeight: 500,
                      borderColor: 'divider',
                      backgroundColor: (theme) =>
                        theme.palette.mode === 'dark'
                          ? 'rgba(255, 255, 255, 0.03)'
                          : 'rgba(0, 0, 0, 0.02)',
                    }}
                  />
                ))}
              </Box>

              {/* CTAs */}
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: 'row' },
                  alignItems: { xs: 'stretch', sm: 'center' },
                  gap: 1.5,
                  mb: 4,
                }}
              >
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  onClick={() => scrollToElement('projects')}
                  startIcon={<FolderGit2 size={18} />}
                  sx={{
                    borderRadius: '12px',
                    fontWeight: 700,
                    px: { xs: 2.5, sm: 3 },
                    py: 1.3,
                    width: { xs: '100%', sm: 'auto' },
                  }}
                >
                  View Featured Projects
                </Button>

                <Button
                  component="a"
                  href={personalData.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlined"
                  size="large"
                  startIcon={<FileDown size={18} />}
                  sx={{
                    borderRadius: '12px',
                    fontWeight: 600,
                    px: { xs: 2.5, sm: 3 },
                    py: 1.3,
                    width: { xs: '100%', sm: 'auto' },
                    borderColor: 'divider',
                    color: 'text.primary',
                    '&:hover': {
                      borderColor: 'primary.main',
                      backgroundColor: (theme) =>
                        theme.palette.mode === 'dark'
                          ? 'rgba(59, 130, 246, 0.08)'
                          : 'rgba(37, 99, 235, 0.05)',
                    },
                  }}
                >
                  Download Resume
                </Button>
              </Box>

              {/* Social Connect */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                  Connect with me:
                </Typography>
                <SocialLinks size="small" />
              </Box>
            </Box>
          </Grid>

          {/* Right Column: Visual Architecture Badge / Terminal Card */}
          <Grid item xs={12} md={5}>
            <Box
              component={motion.div}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              sx={{
                position: 'relative',
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              {/* Terminal / Code Window Preview */}
              <Box
                sx={{
                  width: '100%',
                  maxWidth: 460,
                  borderRadius: '20px',
                  backgroundColor: (theme) =>
                    theme.palette.mode === 'dark' ? '#0d121f' : '#ffffff',
                  border: '1px solid',
                  borderColor: (theme) =>
                    theme.palette.mode === 'dark'
                      ? 'rgba(255, 255, 255, 0.1)'
                      : 'rgba(0, 0, 0, 0.09)',
                  boxShadow: (theme) =>
                    theme.palette.mode === 'dark'
                      ? '0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 30px -5px rgba(59, 130, 246, 0.15)'
                      : '0 25px 50px -12px rgba(0, 0, 0, 0.12)',
                  overflow: 'hidden',
                }}
              >
                {/* Window Header */}
                <Box
                  sx={{
                    px: 2.5,
                    py: 1.5,
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: (theme) =>
                      theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box sx={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#ef4444' }} />
                    <Box sx={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#f59e0b' }} />
                    <Box sx={{ width: 11, height: 11, borderRadius: '50%', backgroundColor: '#10b981' }} />
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
                    <Terminal size={14} />
                    <Typography variant="caption" sx={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem' }}>
                      engineer.profile.json
                    </Typography>
                  </Box>
                  <Box sx={{ width: 28 }} />
                </Box>

                {/* Code Body */}
                <Box
                  sx={{
                    p: { xs: 2, sm: 3 },
                    fontFamily: 'var(--font-mono)',
                    fontSize: { xs: '0.75rem', sm: '0.85rem' },
                    lineHeight: 1.8,
                  }}
                >
                  <Typography component="div" sx={{ color: 'text.secondary', fontFamily: 'inherit' }}>
                    <span style={{ color: '#8b5cf6' }}>const</span> <span style={{ color: '#3b82f6' }}>engineer</span> = &#123;
                  </Typography>
                  <Box sx={{ pl: 2.5, fontFamily: 'inherit' }}>
                    <Typography component="div" sx={{ fontFamily: 'inherit' }}>
                      <span style={{ color: '#94a3b8' }}>name:</span> <span style={{ color: '#10b981' }}>"{personalData.name}"</span>,
                    </Typography>
                    <Typography component="div" sx={{ fontFamily: 'inherit' }}>
                      <span style={{ color: '#94a3b8' }}>role:</span> <span style={{ color: '#10b981' }}>"Full-Stack Engineer"</span>,
                    </Typography>
                    <Typography component="div" sx={{ fontFamily: 'inherit' }}>
                      <span style={{ color: '#94a3b8' }}>stack:</span> [
                    </Typography>
                    <Box sx={{ pl: 2, color: '#38bdf8', fontFamily: 'inherit' }}>
                      "FastAPI / Python 3.11+",<br />
                      "React 18 & Vite Monorepo",<br />
                      "PostgreSQL / PGCRYPTO",<br />
                      "Mili AI Chatbot & Schedulers"
                    </Box>
                    <Typography component="div" sx={{ fontFamily: 'inherit' }}>],</Typography>
                    <Typography component="div" sx={{ fontFamily: 'inherit' }}>
                      <span style={{ color: '#94a3b8' }}>currentRole:</span> <span style={{ color: '#10b981' }}>"CureALife (Joined Aug 2025)"</span>,
                    </Typography>
                    <Typography component="div" sx={{ fontFamily: 'inherit' }}>
                      <span style={{ color: '#94a3b8' }}>passion:</span> <span style={{ color: '#f59e0b' }}>"Robust Architectures & Clean UX"</span>
                    </Typography>
                  </Box>
                  <Typography component="div" sx={{ color: 'text.secondary', fontFamily: 'inherit' }}>
                    &#125;;
                  </Typography>
                </Box>

                {/* Footer Status Pill */}
                <Box
                  sx={{
                    p: 2,
                    borderTop: '1px solid',
                    borderColor: 'divider',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: (theme) =>
                      theme.palette.mode === 'dark' ? 'rgba(0,0,0,0.2)' : 'rgba(0,0,0,0.02)',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        backgroundColor: '#10b981',
                        boxShadow: '0 0 10px #10b981',
                      }}
                    />
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                      Available for Projects & Engineering Roles
                    </Typography>
                  </Box>
                  <Button
                    size="small"
                    onClick={() => scrollToElement('contact')}
                    sx={{ fontSize: '0.75rem', p: 0.5, minWidth: 'auto', color: 'primary.main' }}
                  >
                    Contact →
                  </Button>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>

        {/* Scroll down indicator */}
        <Box
          component={motion.div}
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          sx={{
            display: { xs: 'none', md: 'flex' },
            justifyContent: 'center',
            alignItems: 'center',
            mt: 6,
            cursor: 'pointer',
          }}
          onClick={() => scrollToElement('about')}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 0.5,
              color: 'text.secondary',
              opacity: 0.7,
              transition: 'opacity 0.2s',
              '&:hover': { opacity: 1, color: 'primary.main' },
            }}
          >
            <Typography variant="caption" sx={{ letterSpacing: '0.08em', textTransform: 'uppercase', fontSize: '0.7rem' }}>
              Scroll
            </Typography>
            <ArrowDown size={16} />
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Hero;
