import React, { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import { motion } from 'framer-motion';
import { Github, Star, GitFork, ExternalLink, Code2 } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { personalData } from '../data/personal';

const FALLBACK_REPOS = [
  {
    id: 1,
    name: 'CareBridge-Platform',
    description: 'Flagship Healthcare Medical Tourism Platform - Multi-role patient, clinician & hospital coordinator system.',
    language: 'Python',
    html_url: 'https://github.com/Subham-Kundu',
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    id: 2,
    name: 'mealno-platform',
    description: 'Full-stack food ordering platform with Python REST API, FastAPI, and PostgreSQL transactional schema.',
    language: 'Python',
    html_url: 'https://github.com/Subham-Kundu',
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    id: 3,
    name: 'eeg-motor-imagery-bci',
    description: 'BCI Competition IV EEG classification using Common Spatial Patterns (CSP), Grey Wolf Optimizer (GWO), and EEGNet.',
    language: 'Python',
    html_url: 'https://github.com/Subham-Kundu',
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    id: 4,
    name: 'fastapi-auth-service',
    description: 'Reusable OAuth2 & Google Authentication micro-service with JWT lifecycle and RBAC protection.',
    language: 'Python',
    html_url: 'https://github.com/Subham-Kundu',
    stargazers_count: 0,
    forks_count: 0,
  },
];

const GitHubActivity = () => {
  const [repos, setRepos] = useState(FALLBACK_REPOS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchRepos = async () => {
      try {
        setLoading(true);
        // Using GitHub public user repos API with per_page limit
        const res = await fetch(
          `https://api.github.com/users/${personalData.githubUsername}/repos?sort=updated&per_page=6`
        );
        if (res.ok) {
          const data = await res.json();
          if (isMounted && Array.isArray(data) && data.length > 0) {
            setRepos(data);
          }
        }
      } catch (err) {
        // Fallback gracefully without breaking UI or inventing stats
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchRepos();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <Box
      id="github"
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: (theme) =>
          theme.palette.mode === 'dark' ? 'rgba(15, 20, 34, 0.4)' : 'rgba(241, 245, 249, 0.5)',
        borderTop: '1px solid',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <SectionHeading
          badge="Open Source & Code"
          title="GitHub Repositories &"
          highlight="Code Activity"
          subtitle="A selection of public repositories, system architectures, and utility modules hosted on GitHub."
        />

        <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            GitHub Profile:{' '}
            <strong style={{ color: 'inherit' }}>@{personalData.githubUsername}</strong>
          </Typography>

          <Button
            component="a"
            href={personalData.github}
            target="_blank"
            rel="noopener noreferrer"
            variant="outlined"
            size="small"
            startIcon={<Github size={16} />}
            endIcon={<ExternalLink size={14} />}
            sx={{ borderRadius: '10px', fontWeight: 600 }}
          >
            Visit GitHub Profile
          </Button>
        </Box>

        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
            <CircularProgress size={32} />
          </Box>
        ) : (
          <Grid container spacing={3}>
            {repos.slice(0, 6).map((repo, index) => (
              <Grid item xs={12} sm={6} md={4} key={repo.id || index}>
                <Card
                  component={motion.div}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.08 }}
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    p: 2.5,
                    borderRadius: '14px',
                    border: '1px solid',
                    borderColor: 'divider',
                    backgroundColor: (theme) =>
                      theme.palette.mode === 'dark' ? 'rgba(15, 20, 34, 0.7)' : '#ffffff',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      borderColor: 'primary.main',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  <CardContent sx={{ p: '0 !important' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1.5 }}>
                      <Code2 size={18} color="#3b82f6" />
                      <Typography
                        variant="subtitle1"
                        component="a"
                        href={repo.html_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        sx={{
                          fontWeight: 700,
                          color: 'text.primary',
                          textDecoration: 'none',
                          '&:hover': { color: 'primary.main' },
                        }}
                      >
                        {repo.name}
                      </Typography>
                    </Box>

                    <Typography
                      variant="body2"
                      sx={{
                        color: 'text.secondary',
                        fontSize: '0.85rem',
                        lineHeight: 1.6,
                        mb: 2,
                        minHeight: 40,
                      }}
                    >
                      {repo.description || 'Public repository and code implementation.'}
                    </Typography>
                  </CardContent>

                  <Box
                    sx={{
                      pt: 2,
                      borderTop: '1px solid',
                      borderColor: 'divider',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    {repo.language && (
                      <Chip
                        label={repo.language}
                        size="small"
                        sx={{ fontSize: '0.7rem', fontWeight: 600, height: 22 }}
                      />
                    )}

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, color: 'text.secondary' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <Star size={14} />
                        <Typography variant="caption">{repo.stargazers_count || 0}</Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                        <GitFork size={14} />
                        <Typography variant="caption">{repo.forks_count || 0}</Typography>
                      </Box>
                    </Box>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}
      </Container>
    </Box>
  );
};

export default GitHubActivity;
