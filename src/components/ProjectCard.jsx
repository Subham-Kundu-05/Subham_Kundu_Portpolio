import React from 'react';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { ArrowRight, Github, ExternalLink, Sparkles, CheckCircle2 } from 'lucide-react';

const ProjectCard = ({ project, featured = false }) => {
  const navigate = useNavigate();

  const handleOpenDetails = () => {
    navigate(`/projects/${project.id}`);
  };

  if (featured) {
    return (
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          p: { xs: 2.5, md: 3.5 },
          borderRadius: '20px',
          backgroundColor: (theme) =>
            theme.palette.mode === 'dark' ? 'rgba(15, 20, 34, 0.85)' : '#ffffff',
          border: '1px solid',
          borderColor: (theme) =>
            theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.08)',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-4px)',
            borderColor: 'primary.main',
            boxShadow: (theme) =>
              theme.palette.mode === 'dark'
                ? '0 16px 36px -10px rgba(59, 130, 246, 0.25)'
                : '0 16px 36px -10px rgba(37, 99, 235, 0.15)',
          },
        }}
      >
        <CardContent sx={{ p: '0 !important' }}>
          {/* Category & Status Bar */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 1 }}>
            <Chip
              label={project.category}
              size="small"
              sx={{
                fontWeight: 600,
                fontSize: '0.75rem',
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

            {project.role && (
              <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                {project.role}
              </Typography>
            )}
          </Box>

          {/* Title & Tagline */}
          <Typography
            variant="h5"
            sx={{
              fontWeight: 800,
              color: 'text.primary',
              mb: 1,
              fontSize: { xs: '1.35rem', md: '1.55rem' },
            }}
          >
            {project.title}
          </Typography>

          <Typography
            variant="subtitle2"
            sx={{
              color: 'primary.main',
              fontWeight: 600,
              mb: 2,
              fontSize: '0.92rem',
            }}
          >
            {project.subtitle}
          </Typography>

          <Typography
            variant="body2"
            sx={{
              color: 'text.secondary',
              mb: 3,
              lineHeight: 1.7,
              fontSize: '0.9rem',
            }}
          >
            {project.summary}
          </Typography>

          {/* Key Deliverables Checkmarks */}
          {project.features && project.features.length > 0 && (
            <Box sx={{ mb: 3, display: 'flex', flexDirection: 'column', gap: 1 }}>
              {project.features.slice(0, 2).map((feat, fIdx) => (
                <Box key={fIdx} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CheckCircle2 size={15} color="#10b981" />
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
                    <strong style={{ color: 'inherit' }}>{feat.title}:</strong> {feat.description}
                  </Typography>
                </Box>
              ))}
            </Box>
          )}

          {/* Technologies Chips */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.8, mb: 3 }}>
            {project.technologies.slice(0, 6).map((tech) => (
              <Chip
                key={tech}
                label={tech}
                size="small"
                sx={{
                  fontSize: '0.72rem',
                  borderRadius: '6px',
                  backgroundColor: (theme) =>
                    theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.04)',
                }}
              />
            ))}
          </Box>
        </CardContent>

        {/* Footer Actions */}
        <Box
          sx={{
            pt: 2.5,
            borderTop: '1px solid',
            borderColor: 'divider',
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'stretch', sm: 'center' },
            gap: 1.5,
          }}
        >
          <Button
            variant="contained"
            color="primary"
            size="small"
            onClick={handleOpenDetails}
            endIcon={<ArrowRight size={16} />}
            sx={{
              borderRadius: '10px',
              fontWeight: 600,
              fontSize: '0.82rem',
              px: 2,
              py: 0.8,
              width: { xs: '100%', sm: 'auto' },
            }}
          >
            Case Study & Architecture
          </Button>

          <Box sx={{ display: 'flex', gap: 0.8, justifyContent: { xs: 'flex-end', sm: 'flex-start' } }}>
            {project.github && (
              <Tooltip title="View Source on GitHub" arrow>
                <IconButton
                  component="a"
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="small"
                  sx={{
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: '8px',
                    color: 'text.secondary',
                    '&:hover': { color: 'primary.main', borderColor: 'primary.main' },
                  }}
                >
                  <Github size={16} />
                </IconButton>
              </Tooltip>
            )}

            {project.liveDemo && (
              <Tooltip title="Open Live Application" arrow>
                <IconButton
                  component="a"
                  href={project.liveDemo}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="small"
                  sx={{
                    border: '1px solid',
                    borderColor: 'divider',
                    borderRadius: '8px',
                    color: 'text.secondary',
                    '&:hover': { color: 'primary.main', borderColor: 'primary.main' },
                  }}
                >
                  <ExternalLink size={16} />
                </IconButton>
              </Tooltip>
            )}
          </Box>
        </Box>
      </Card>
    );
  }

  // Secondary Project Card (Compact Bento)
  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        p: 2.5,
        borderRadius: '16px',
        backgroundColor: (theme) =>
          theme.palette.mode === 'dark' ? 'rgba(15, 20, 34, 0.6)' : '#ffffff',
        border: '1px solid',
        borderColor: 'divider',
        transition: 'all 0.25s ease',
        '&:hover': {
          transform: 'translateY(-3px)',
          borderColor: 'primary.main',
        },
      }}
    >
      <CardContent sx={{ p: '0 !important' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
          <Chip
            label={project.category}
            size="small"
            sx={{
              fontSize: '0.7rem',
              fontWeight: 600,
              backgroundColor: (theme) =>
                theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.04)',
            }}
          />
          {project.role && (
            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.72rem' }}>
              {project.role}
            </Typography>
          )}
        </Box>

        <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.5, fontSize: '1.1rem' }}>
          {project.title}
        </Typography>

        <Typography variant="caption" sx={{ color: 'primary.main', display: 'block', mb: 1.5, fontWeight: 600 }}>
          {project.subtitle}
        </Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2, fontSize: '0.85rem', lineHeight: 1.6 }}>
          {project.summary}
        </Typography>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.6, mb: 2 }}>
          {project.technologies.map((tech) => (
            <Chip
              key={tech}
              label={tech}
              size="small"
              sx={{ fontSize: '0.68rem', borderRadius: '4px', height: 22 }}
            />
          ))}
        </Box>
      </CardContent>

      <Box sx={{ pt: 1.5, borderTop: '1px solid', borderColor: 'divider', display: 'flex', justifyContent: 'flex-end' }}>
        {project.github ? (
          <Button
            component="a"
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            size="small"
            endIcon={<Github size={14} />}
            sx={{ fontSize: '0.78rem', p: 0.5 }}
          >
            Repository
          </Button>
        ) : (
          <Typography variant="caption" sx={{ color: 'text.secondary', fontStyle: 'italic' }}>
            Production / Internal Module
          </Typography>
        )}
      </Box>
    </Card>
  );
};

export default ProjectCard;
