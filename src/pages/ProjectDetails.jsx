import React, { useState } from 'react';
import { useParams, useNavigate, Link as RouterLink } from 'react-router-dom';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Divider from '@mui/material/Divider';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Github,
  ExternalLink,
  ShieldAlert,
  CheckCircle2,
  Server,
  Database,
  Layers,
  Cpu,
  Share2,
  Copy,
  Check,
  Expand
} from 'lucide-react';
import Seo from '../components/Seo';
import Lightbox from '../components/Lightbox';
import { projectsData } from '../data/projects';
import { copyToClipboard } from '../utils/helpers';

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  // Find project by id
  const projectIndex = projectsData.findIndex((p) => p.id === id);
  const project = projectsData[projectIndex];

  if (!project) {
    return (
      <Container maxWidth="md" sx={{ py: 12, textAlign: 'center' }}>
        <Typography variant="h4" sx={{ fontWeight: 800, mb: 2 }}>
          Project Not Found
        </Typography>
        <Typography variant="body1" sx={{ color: 'text.secondary', mb: 4 }}>
          The requested project case study could not be located.
        </Typography>
        <Button variant="contained" onClick={() => navigate('/#projects')} startIcon={<ArrowLeft size={18} />}>
          Back to Projects
        </Button>
      </Container>
    );
  }

  // Previous and next projects
  const featuredProjects = projectsData.filter((p) => p.featured);
  const currentFeaturedIndex = featuredProjects.findIndex((p) => p.id === id);
  const prevProject = currentFeaturedIndex > 0 ? featuredProjects[currentFeaturedIndex - 1] : null;
  const nextProject =
    currentFeaturedIndex >= 0 && currentFeaturedIndex < featuredProjects.length - 1
      ? featuredProjects[currentFeaturedIndex + 1]
      : null;

  const handleShare = async () => {
    const success = await copyToClipboard(window.location.href);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const openLightboxAt = (index) => {
    setActiveImageIndex(index);
    setLightboxOpen(true);
  };

  return (
    <>
      <Seo
        title={`${project.title} Case Study`}
        description={project.summary}
        canonical={`/projects/${project.id}`}
      />

      <Box sx={{ py: { xs: 4, md: 8 } }}>
        <Container maxWidth="lg">
          {/* Top Navigation & Share Bar */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 4,
              flexWrap: 'wrap',
              gap: 2,
            }}
          >
            <Button
              onClick={() => navigate('/#projects')}
              startIcon={<ArrowLeft size={18} />}
              sx={{ color: 'text.secondary', fontWeight: 600, '&:hover': { color: 'primary.main' } }}
            >
              Back to Projects
            </Button>

            <Button
              variant="outlined"
              size="small"
              onClick={handleShare}
              startIcon={copied ? <Check size={16} color="#10b981" /> : <Share2 size={16} />}
              sx={{ borderRadius: '10px', fontSize: '0.82rem' }}
            >
              {copied ? 'Link Copied!' : 'Share Case Study'}
            </Button>
          </Box>

          {/* Header Banner */}
          <Box
            component={motion.div}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            sx={{ mb: 6 }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2, flexWrap: 'wrap' }}>
              <Chip
                label={project.category}
                color="primary"
                size="small"
                sx={{ fontWeight: 700, fontSize: '0.78rem' }}
              />
              <Chip
                label={project.status || 'Active Project'}
                variant="outlined"
                size="small"
                sx={{ fontWeight: 600, fontSize: '0.75rem', borderColor: 'divider' }}
              />
            </Box>

            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '1.85rem', sm: '2.5rem', md: '3.25rem' },
                fontWeight: 800,
                color: 'text.primary',
                mb: 1.5,
              }}
            >
              {project.title}
            </Typography>

            <Typography
              variant="h5"
              sx={{
                color: 'primary.main',
                fontWeight: 600,
                mb: 2.5,
                fontSize: { xs: '1.15rem', md: '1.35rem' },
              }}
            >
              {project.subtitle}
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: 'text.secondary',
                fontSize: '1.1rem',
                lineHeight: 1.8,
                maxWidth: 820,
                mb: 3,
              }}
            >
              {project.tagline}
            </Typography>

            {/* Quick Metadata Bar */}
            <Card
              sx={{
                p: 2.5,
                borderRadius: '16px',
                backgroundColor: (theme) =>
                  theme.palette.mode === 'dark' ? 'rgba(15, 20, 34, 0.7)' : '#ffffff',
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Grid container spacing={{ xs: 2, sm: 2.5, md: 3 }}>
                <Grid item xs={12} sm={6} md={3}>
                  <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.5 }}>
                    MY ROLE
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                    {project.role || 'Full-Stack Developer'}
                  </Typography>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                  <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.5 }}>
                    ORGANIZATION
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                    {project.organization || 'Independent Product'}
                  </Typography>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                  <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.5 }}>
                    CORE STACK
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                    {project.technologies.slice(0, 3).join(', ')}
                  </Typography>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                  <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0.5 }}>
                    SOURCE & ACCESS
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center' }}>
                    {project.github && (
                      <Button
                        component="a"
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        size="small"
                        startIcon={<Github size={14} />}
                        sx={{ fontSize: '0.78rem', p: 0.5 }}
                      >
                        GitHub Repo
                      </Button>
                    )}
                    {project.liveDemo && (
                      <Button
                        component="a"
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="contained"
                        size="small"
                        endIcon={<ExternalLink size={13} />}
                        sx={{ fontSize: '0.78rem', py: 0.4, px: 1.2, borderRadius: '6px' }}
                      >
                        Live Demo
                      </Button>
                    )}
                    {!project.github && !project.liveDemo && (
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontStyle: 'italic', pt: 0.5 }}>
                        Proprietary / Enterprise
                      </Typography>
                    )}
                  </Box>
                </Grid>
              </Grid>
            </Card>
          </Box>

          {/* Section: Problem & Solution Bento */}
          <Grid container spacing={3} sx={{ mb: 6 }}>
            <Grid item xs={12} md={6}>
              <Card
                sx={{
                  height: '100%',
                  p: 3,
                  borderRadius: '16px',
                  border: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <CardContent sx={{ p: '0 !important' }}>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: '#ef4444', mb: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
                    <ShieldAlert size={20} />
                    The Problem & Friction
                  </Typography>
                  <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.75 }}>
                    {project.problemStatement || project.summary}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} md={6}>
              <Card
                sx={{
                  height: '100%',
                  p: 3,
                  borderRadius: '16px',
                  border: '1px solid',
                  borderColor: (theme) =>
                    theme.palette.mode === 'dark' ? 'rgba(59, 130, 246, 0.3)' : 'rgba(37, 99, 235, 0.2)',
                  backgroundColor: (theme) =>
                    theme.palette.mode === 'dark' ? 'rgba(15, 20, 34, 0.9)' : '#ffffff',
                }}
              >
                <CardContent sx={{ p: '0 !important' }}>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: 'primary.main', mb: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CheckCircle2 size={20} />
                    The Proposed Solution
                  </Typography>
                  <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.75 }}>
                    {project.proposedSolution || project.summary}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>

          {/* Section: My Role & Key Responsibilities */}
          {project.myRoleAndContributions && (
            <Box sx={{ mb: 6 }}>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>
                My Role & Key Technical Contributions
              </Typography>
              <Card sx={{ p: { xs: 2.5, md: 3.5 }, borderRadius: '16px', border: '1px solid', borderColor: 'divider' }}>
                <Grid container spacing={2}>
                  {project.myRoleAndContributions.map((item, index) => (
                    <Grid item xs={12} sm={6} key={index}>
                      <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                        <Box sx={{ mt: '3px', color: 'primary.main', flexShrink: 0 }}>
                          <CheckCircle2 size={18} />
                        </Box>
                        <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.65 }}>
                          {item}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Card>
            </Box>
          )}

          {/* Section: System Architecture & Workflow */}
          {project.architecture && (
            <Box sx={{ mb: 6 }}>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>
                System Architecture & Data Flow
              </Typography>

              <Grid container spacing={3}>
                <Grid item xs={12} sm={6} md={3}>
                  <Card sx={{ height: '100%', p: 2.5, borderRadius: '14px', border: '1px solid', borderColor: 'divider' }}>
                    <Box sx={{ color: 'primary.main', mb: 1.5 }}>
                      <Layers size={24} />
                    </Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                      Frontend Layer
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.85rem', lineHeight: 1.6 }}>
                      {project.architecture.client}
                    </Typography>
                  </Card>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                  <Card sx={{ height: '100%', p: 2.5, borderRadius: '14px', border: '1px solid', borderColor: 'divider' }}>
                    <Box sx={{ color: 'secondary.main', mb: 1.5 }}>
                      <Server size={24} />
                    </Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                      API & Logic Server
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.85rem', lineHeight: 1.6 }}>
                      {project.architecture.server}
                    </Typography>
                  </Card>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                  <Card sx={{ height: '100%', p: 2.5, borderRadius: '14px', border: '1px solid', borderColor: 'divider' }}>
                    <Box sx={{ color: '#10b981', mb: 1.5 }}>
                      <Database size={24} />
                    </Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                      Relational Persistence
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.85rem', lineHeight: 1.6 }}>
                      {project.architecture.database}
                    </Typography>
                  </Card>
                </Grid>

                <Grid item xs={12} sm={6} md={3}>
                  <Card sx={{ height: '100%', p: 2.5, borderRadius: '14px', border: '1px solid', borderColor: 'divider' }}>
                    <Box sx={{ color: '#f59e0b', mb: 1.5 }}>
                      <Cpu size={24} />
                    </Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                      Security & Privacy
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.85rem', lineHeight: 1.6 }}>
                      {project.architecture.security}
                    </Typography>
                  </Card>
                </Grid>
              </Grid>

              {/* Step-by-step Architecture Flow */}
              {project.architectureFlow && (
                <Box
                  sx={{
                    mt: 3,
                    p: 3,
                    borderRadius: '16px',
                    backgroundColor: (theme) =>
                      theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)',
                    border: '1px solid',
                    borderColor: 'divider',
                  }}
                >
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: 'text.primary' }}>
                    Execution Pipeline & Request Flow:
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                    {project.architectureFlow.map((step, sIdx) => (
                      <Box key={sIdx} sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Box
                          sx={{
                            width: 26,
                            height: 26,
                            borderRadius: '50%',
                            backgroundColor: 'primary.main',
                            color: '#ffffff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            flexShrink: 0,
                          }}
                        >
                          {sIdx + 1}
                        </Box>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          {step}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>
              )}
            </Box>
          )}

          {/* Section: Screenshots & Architecture Gallery */}
          {project.screenshots && project.screenshots.length > 0 && (
            <Box sx={{ mb: 6 }}>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>
                Interface & Visual Architecture Gallery
              </Typography>

              <Grid container spacing={3}>
                {project.screenshots.map((item, idx) => (
                  <Grid item xs={12} sm={6} md={4} key={idx}>
                    <Card
                      onClick={() => openLightboxAt(idx)}
                      sx={{
                        cursor: 'pointer',
                        borderRadius: '16px',
                        overflow: 'hidden',
                        border: '1px solid',
                        borderColor: 'divider',
                        transition: 'all 0.25s ease',
                        '&:hover': {
                          transform: 'translateY(-3px)',
                          borderColor: 'primary.main',
                        },
                      }}
                    >
                      <Box
                        sx={{
                          height: 180,
                          backgroundColor: (theme) =>
                            theme.palette.mode === 'dark' ? '#0b0f19' : '#f1f5f9',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          p: 2,
                          textAlign: 'center',
                          position: 'relative',
                        }}
                      >
                        <Box sx={{ color: 'primary.main', mb: 1 }}>
                          <Expand size={24} />
                        </Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary' }}>
                          {item.placeholderText || item.title}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary', mt: 0.5 }}>
                          Click to enlarge
                        </Typography>
                      </Box>
                      <CardContent sx={{ p: 2 }}>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary', mb: 0.5 }}>
                          {item.title}
                        </Typography>
                        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                          {item.caption}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {/* Section: Technical Challenges & Learnings */}
          {project.challenges && (
            <Box sx={{ mb: 6 }}>
              <Typography variant="h5" sx={{ fontWeight: 800, mb: 3 }}>
                Technical Challenges & Solutions Implemented
              </Typography>
              <Grid container spacing={3}>
                {project.challenges.map((c, cIdx) => (
                  <Grid item xs={12} md={6} key={cIdx}>
                    <Card sx={{ height: '100%', p: 3, borderRadius: '16px', border: '1px solid', borderColor: 'divider' }}>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#f59e0b', mb: 1 }}>
                        Challenge:
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2, lineHeight: 1.65 }}>
                        {c.challenge}
                      </Typography>
                      <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#10b981', mb: 1 }}>
                        Solution Implemented:
                      </Typography>
                      <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.65 }}>
                        {c.solution}
                      </Typography>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {/* Navigation to Previous & Next Project */}
          <Divider sx={{ my: 6 }} />
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
            {prevProject ? (
              <Button
                component={RouterLink}
                to={`/projects/${prevProject.id}`}
                startIcon={<ArrowLeft size={18} />}
                sx={{ borderRadius: '10px', fontWeight: 600 }}
              >
                Previous: {prevProject.title}
              </Button>
            ) : (
              <Box />
            )}

            {nextProject ? (
              <Button
                component={RouterLink}
                to={`/projects/${nextProject.id}`}
                endIcon={<ArrowRight size={18} />}
                variant="contained"
                sx={{ borderRadius: '10px', fontWeight: 600 }}
              >
                Next: {nextProject.title}
              </Button>
            ) : (
              <Button
                component={RouterLink}
                to="/#projects"
                variant="outlined"
                sx={{ borderRadius: '10px', fontWeight: 600 }}
              >
                Back to All Projects
              </Button>
            )}
          </Box>
        </Container>
      </Box>

      {/* Lightbox modal for full view */}
      <Lightbox
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        items={project.screenshots || []}
        currentIndex={activeImageIndex}
        onNavigate={(newIdx) => setActiveImageIndex(newIdx)}
      />
    </>
  );
};

export default ProjectDetails;
