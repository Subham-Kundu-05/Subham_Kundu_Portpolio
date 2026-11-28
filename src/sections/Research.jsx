import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import { motion } from 'framer-motion';
import { Brain, Activity, Cpu, ArrowRight, BookOpen, Layers, CheckCircle } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { researchData } from '../data/research';
import { useNavigate } from 'react-router-dom';

const Research = () => {
  const navigate = useNavigate();

  return (
    <Box
      id="research"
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
          badge="Scientific Research & AI"
          title="Brain-Computer Interfaces &"
          highlight="Signal Processing"
          subtitle="Applied computational research exploring feature extraction, meta-heuristic optimization, and deep learning architectures on benchmark EEG datasets."
        />

        <Card
          component={motion.div}
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          sx={{
            p: { xs: 2.5, md: 4 },
            borderRadius: '20px',
            backgroundColor: (theme) =>
              theme.palette.mode === 'dark' ? 'rgba(15, 20, 34, 0.9)' : '#ffffff',
            border: '1px solid',
            borderColor: (theme) =>
              theme.palette.mode === 'dark' ? 'rgba(139, 92, 246, 0.3)' : 'rgba(124, 58, 237, 0.2)',
          }}
        >
          <CardContent sx={{ p: '0 !important' }}>
            {/* Research Header */}
            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5, flexWrap: 'wrap' }}>
                <Chip
                  icon={<Brain size={15} color="#8b5cf6" />}
                  label={researchData.field}
                  size="small"
                  sx={{
                    fontWeight: 700,
                    fontSize: '0.75rem',
                    backgroundColor: (theme) =>
                      theme.palette.mode === 'dark' ? 'rgba(139, 92, 246, 0.15)' : 'rgba(124, 58, 237, 0.1)',
                    color: 'secondary.main',
                  }}
                />
              </Box>

              <Typography variant="h5" sx={{ fontWeight: 800, mb: 1.5, color: 'text.primary' }}>
                {researchData.title}
              </Typography>

              <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.75, maxWidth: 840 }}>
                {researchData.objective}
              </Typography>
            </Box>

            {/* Dataset Information Callout */}
            <Box
              sx={{
                mb: 4,
                p: 2.5,
                borderRadius: '14px',
                backgroundColor: (theme) =>
                  theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.02)',
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5, color: 'text.primary' }}>
                Benchmark Experimental Dataset: {researchData.dataset.name}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1 }}>
                {researchData.dataset.description}
              </Typography>
              <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 600 }}>
                {researchData.dataset.channels}
              </Typography>
            </Box>

            {/* Methodology Flow */}
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2, color: 'text.primary' }}>
              Investigated Algorithmic Pipeline:
            </Typography>

            <Grid container spacing={2.5} sx={{ mb: 4 }}>
              {researchData.methodology.map((m, idx) => (
                <Grid item xs={12} sm={6} md={3} key={idx}>
                  <Box
                    sx={{
                      p: 2,
                      height: '100%',
                      borderRadius: '12px',
                      backgroundColor: (theme) =>
                        theme.palette.mode === 'dark' ? 'rgba(15, 20, 34, 0.6)' : '#f8fafc',
                      border: '1px solid',
                      borderColor: 'divider',
                    }}
                  >
                    <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 700, display: 'block', mb: 0.5 }}>
                      PHASE 0{idx + 1}
                    </Typography>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                      {m.step}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.82rem', lineHeight: 1.6 }}>
                      {m.detail}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>

            {/* Key Findings */}
            <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1.5, color: 'text.primary' }}>
              Key Insights & Empirical Findings:
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.2, mb: 3 }}>
              {researchData.keyFindings.map((finding, fIdx) => (
                <Box key={fIdx} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                  <Box sx={{ mt: '3px', color: '#10b981', flexShrink: 0 }}>
                    <CheckCircle size={17} />
                  </Box>
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
                    {finding}
                  </Typography>
                </Box>
              ))}
            </Box>

            {/* Action link */}
            <Box sx={{ pt: 2, borderTop: '1px solid', borderColor: 'divider', display: 'flex', justifyContent: { xs: 'stretch', sm: 'flex-end' } }}>
              <Button
                variant="outlined"
                color="secondary"
                size="small"
                onClick={() => navigate('/projects/eeg-research')}
                endIcon={<ArrowRight size={16} />}
                sx={{ borderRadius: '10px', fontWeight: 600, width: { xs: '100%', sm: 'auto' } }}
              >
                View Full EEG Research Case Study
              </Button>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default Research;
