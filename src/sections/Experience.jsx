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
import { Briefcase, Calendar, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { experienceData } from '../data/experience';
import { useNavigate } from 'react-router-dom';

const Experience = () => {
  const navigate = useNavigate();

  return (
    <Box
      id="experience"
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
          badge="Work Experience"
          title="Career Journey &"
          highlight="Industry Contributions"
          subtitle="Practical experience engineering scalable healthcare systems, backend API services, and AI integrations."
        />

        <Box sx={{ position: 'relative', mt: 4 }}>
          {experienceData.map((exp, index) => (
            <Card
              key={exp.id}
              component={motion.div}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              sx={{
                p: { xs: 2.5, md: 4 },
                borderRadius: '20px',
                border: '1px solid',
                borderColor: (theme) =>
                  theme.palette.mode === 'dark' ? 'rgba(59, 130, 246, 0.25)' : 'rgba(37, 99, 235, 0.2)',
                backgroundColor: (theme) =>
                  theme.palette.mode === 'dark' ? 'rgba(15, 20, 34, 0.85)' : '#ffffff',
                boxShadow: (theme) =>
                  theme.palette.mode === 'dark'
                    ? '0 10px 30px -10px rgba(0, 0, 0, 0.6)'
                    : '0 10px 30px -10px rgba(0, 0, 0, 0.05)',
              }}
            >
              <CardContent sx={{ p: '0 !important' }}>
                {/* Header Information */}
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', md: 'row' },
                    justifyContent: 'space-between',
                    alignItems: { xs: 'flex-start', md: 'center' },
                    gap: 2,
                    mb: 3,
                    pb: 3,
                    borderBottom: '1px solid',
                    borderColor: 'divider',
                  }}
                >
                  <Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1, flexWrap: 'wrap' }}>
                      <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary' }}>
                        {exp.role}
                      </Typography>
                      <Chip
                        label={exp.employmentType}
                        size="small"
                        color="primary"
                        sx={{ fontWeight: 600, fontSize: '0.72rem', height: 22 }}
                      />
                    </Box>

                    <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 700, fontSize: '1.05rem' }}>
                      {exp.company}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: { xs: 1, sm: 2 }, color: 'text.secondary' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                      <Calendar size={15} />
                      <Typography variant="body2" sx={{ fontWeight: 500, fontSize: { xs: '0.82rem', sm: '0.875rem' } }}>
                        {exp.period}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                      <MapPin size={15} />
                      <Typography variant="body2" sx={{ fontWeight: 500, fontSize: { xs: '0.82rem', sm: '0.875rem' } }}>
                        {exp.location}
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                {/* Summary */}
                <Typography variant="body1" sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.75 }}>
                  {exp.summary}
                </Typography>

                {/* Grid: Responsibilities & Key Deliverables */}
                <Grid container spacing={3} sx={{ mb: 3 }}>
                  <Grid item xs={12} md={7}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, color: 'text.primary' }}>
                      Key Responsibilities & System Implementations:
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                      {exp.responsibilities.map((resp, rIdx) => (
                        <Box key={rIdx} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                          <Box sx={{ mt: '3px', color: 'primary.main', flexShrink: 0 }}>
                            <CheckCircle2 size={16} />
                          </Box>
                          <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
                            {resp}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  </Grid>

                  <Grid item xs={12} md={5}>
                    <Box
                      sx={{
                        p: 2.5,
                        borderRadius: '16px',
                        backgroundColor: (theme) =>
                          theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.03)' : 'rgba(0, 0, 0, 0.02)',
                        border: '1px solid',
                        borderColor: 'divider',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: 2,
                        height: '100%',
                      }}
                    >
                      <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1, color: 'primary.main' }}>
                          Core Deliverables & Ecosystem
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 1.5, lineHeight: 1.65, fontSize: '0.86rem' }}>
                          • <strong>CareBridge</strong>: Cross-border medical tourism platform with HIPAA/GDPR envelope encryption.<br />
                          • <strong>Mili Chatbot</strong>: Graph/FSM conversational triage engine in FastAPI & asyncpg.<br />
                          • <strong>Clinical Trackers</strong>: 20+ interactive diagnostic tools (PHQ-9, GAD-7, ASCVD, ECOG).<br />
                          • <strong>Schedulers</strong>: APScheduler dosage checks & Expo high-priority push alerts.
                        </Typography>
                      </Box>

                      {exp.technicalChallenge && (
                        <Box sx={{ p: 1.8, borderRadius: '10px', backgroundColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(0,0,0,0.3)' : 'rgba(0,0,0,0.03)', border: '1px solid', borderColor: 'divider' }}>
                          <Typography variant="caption" sx={{ color: '#f59e0b', fontWeight: 700, display: 'block', mb: 0.5 }}>
                            Technical Highlight: Idempotent Schedulers
                          </Typography>
                          <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', lineHeight: 1.5 }}>
                            Normalized timezone interval synchronization in APScheduler ensuring zero duplicate push storms and instant dose-status cancellation.
                          </Typography>
                        </Box>
                      )}

                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => navigate('/projects/carebridge')}
                        endIcon={<ArrowRight size={15} />}
                        sx={{ borderRadius: '8px', fontSize: '0.8rem', fontWeight: 600, mt: 1, width: { xs: '100%', sm: 'auto' } }}
                      >
                        Explore CareBridge Case Study
                      </Button>
                    </Box>
                  </Grid>
                </Grid>

                {/* Technologies Used */}
                <Box sx={{ pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
                  <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 1, fontWeight: 600 }}>
                    Technologies Utilized:
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.8 }}>
                    {exp.technologies.map((tech) => (
                      <Chip
                        key={tech}
                        label={tech}
                        size="small"
                        sx={{
                          fontSize: '0.75rem',
                          borderRadius: '6px',
                          backgroundColor: (theme) =>
                            theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.04)',
                        }}
                      />
                    ))}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Experience;
