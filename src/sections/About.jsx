import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import { motion } from 'framer-motion';
import { Layers, Cpu, Server, Database, Compass, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { personalData } from '../data/personal';

const iconMap = {
  Layers: Layers,
  Cpu: Cpu,
  Server: Server,
  Database: Database,
  Compass: Compass,
};

const About = () => {
  return (
    <Box
      id="about"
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
          badge="About Me"
          title="Engineering Philosophy &"
          highlight="Technical Focus"
          subtitle="Combining full-stack software development, structured backend architecture, and AI integrations to build production-grade systems."
        />

        {/* Narrative & Highlights Bento Grid */}
        <Grid container spacing={3}>
          {/* Main Narrative Card */}
          <Grid item xs={12} md={7}>
            <Card
              component={motion.div}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              sx={{
                height: '100%',
                p: { xs: 2, sm: 3 },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <CardContent>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 2, color: 'text.primary' }}>
                  Solving Complex Problems with Clean Architecture
                </Typography>

                {personalData.extendedBio.map((paragraph, index) => (
                  <Typography
                    key={index}
                    variant="body1"
                    sx={{
                      color: 'text.secondary',
                      mb: 2,
                      lineHeight: 1.75,
                      fontSize: '0.98rem',
                    }}
                  >
                    {paragraph}
                  </Typography>
                ))}

                <Box
                  sx={{
                    mt: 3,
                    pt: 3,
                    borderTop: '1px solid',
                    borderColor: 'divider',
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 3,
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CheckCircle2 size={18} color="#10b981" />
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      Production-Tested
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <ShieldCheck size={18} color="#3b82f6" />
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      Data Security & RBAC
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Zap size={18} color="#f59e0b" />
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      High Concurrency APIs
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Quick Overview Bento Card */}
          <Grid item xs={12} md={5}>
            <Card
              component={motion.div}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.15 }}
              sx={{
                height: '100%',
                p: { xs: 2, sm: 3 },
                background: (theme) =>
                  theme.palette.mode === 'dark'
                    ? 'linear-gradient(145deg, rgba(15, 20, 34, 0.95) 0%, rgba(21, 27, 46, 0.8) 100%)'
                    : '#ffffff',
              }}
            >
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                  Core Competencies
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'primary.main', mb: 0.5 }}>
                      Enterprise Healthcare Ecosystems (CureALife)
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      End-to-end clinical telemedicine portals, automated medication/vaccination interval schedulers (APScheduler), 20+ diagnostic scorecards, and HIPAA/GDPR envelope encryption.
                    </Typography>
                  </Box>

                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'secondary.main', mb: 0.5 }}>
                      Hyperlocal Logistics & Product Ownership (Mealno)
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      Architected 5 role-based React 19 portals, geospatial Haversine order clustering, multi-tenant RBAC, and serverless PostgreSQL/Redis infrastructure.
                    </Typography>
                  </Box>

                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#10b981', mb: 0.5 }}>
                      Conversational AI & Biomedical ML (Mili & EEG)
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                      Graph/FSM zero-hallucination patient triage engine with AIMD roadmap, paired with scientific EEG signal classification using Filter Bank CSP and EEGNet.
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* 5 Configurable Focus Cards */}
          {personalData.focusAreas.map((area, index) => {
            const Icon = iconMap[area.icon] || Layers;

            return (
              <Grid item xs={12} sm={6} md={4} lg={2.4} key={area.title}>
                <Card
                  component={motion.div}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  sx={{
                    height: '100%',
                    transition: 'all 0.25s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      borderColor: 'primary.main',
                    },
                  }}
                >
                  <CardContent sx={{ p: 2.5 }}>
                    <Box
                      sx={{
                        width: 44,
                        height: 44,
                        borderRadius: '12px',
                        backgroundColor: (theme) =>
                          theme.palette.mode === 'dark'
                            ? 'rgba(59, 130, 246, 0.12)'
                            : 'rgba(37, 99, 235, 0.08)',
                        color: 'primary.main',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 2,
                      }}
                    >
                      <Icon size={22} />
                    </Box>

                    <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1, fontSize: '0.98rem' }}>
                      {area.title}
                    </Typography>

                    <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.85rem', lineHeight: 1.6 }}>
                      {area.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </Box>
  );
};

export default About;
