import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, BookOpen, Award } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { educationData } from '../data/education';

const Education = () => {
  return (
    <Box
      id="education"
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        position: 'relative',
      }}
    >
      <Container maxWidth="lg">
        <SectionHeading
          badge="Academic Background"
          title="Education &"
          highlight="Foundational Studies"
          subtitle="Formal engineering foundation in Computer Science, algorithmic complexity, system architecture, and machine learning."
        />

        <Grid container spacing={3}>
          {educationData.map((edu, index) => (
            <Grid item xs={12} key={edu.id}>
              <Card
                component={motion.div}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                sx={{
                  p: { xs: 2.5, md: 3.5 },
                  borderRadius: '16px',
                  border: '1px solid',
                  borderColor: 'divider',
                  backgroundColor: (theme) =>
                    theme.palette.mode === 'dark' ? 'rgba(15, 20, 34, 0.7)' : '#ffffff',
                }}
              >
                <CardContent sx={{ p: '0 !important' }}>
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: { xs: 'column', md: 'row' },
                      justifyContent: 'space-between',
                      alignItems: { xs: 'flex-start', md: 'center' },
                      gap: 2,
                      mb: 2.5,
                      pb: 2.5,
                      borderBottom: '1px solid',
                      borderColor: 'divider',
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Box
                        sx={{
                          width: 48,
                          height: 48,
                          borderRadius: '12px',
                          backgroundColor: (theme) =>
                            theme.palette.mode === 'dark'
                              ? 'rgba(59, 130, 246, 0.12)'
                              : 'rgba(37, 99, 235, 0.08)',
                          color: 'primary.main',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <GraduationCap size={26} />
                      </Box>
                      <Box>
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>
                          {edu.degree} — {edu.department}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600 }}>
                          {edu.institution}
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, color: 'text.secondary', flexWrap: 'wrap' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                        <Calendar size={16} />
                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                          {edu.period}
                        </Typography>
                      </Box>
                      {edu.cgpa && (
                        <Chip
                          label={`CGPA: ${edu.cgpa}`}
                          size="small"
                          color="primary"
                          sx={{ fontWeight: 700, fontSize: '0.72rem' }}
                        />
                      )}
                      {edu.score && (
                        <Chip
                          label={`Score: ${edu.score}`}
                          size="small"
                          color="primary"
                          sx={{ fontWeight: 700, fontSize: '0.72rem' }}
                        />
                      )}
                      <Chip
                        label={edu.status}
                        size="small"
                        sx={{
                          fontWeight: 600,
                          fontSize: '0.72rem',
                          backgroundColor: (theme) =>
                            theme.palette.mode === 'dark'
                              ? 'rgba(16, 185, 129, 0.15)'
                              : 'rgba(16, 185, 129, 0.1)',
                          color: '#10b981',
                        }}
                      />
                    </Box>
                  </Box>

                  {/* Coursework */}
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, color: 'text.primary' }}>
                    Relevant Core Coursework:
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {edu.relevantCoursework.map((course) => (
                      <Chip
                        key={course}
                        label={course}
                        size="small"
                        variant="outlined"
                        sx={{
                          fontSize: '0.78rem',
                          borderRadius: '8px',
                          borderColor: 'divider',
                          backgroundColor: (theme) =>
                            theme.palette.mode === 'dark'
                              ? 'rgba(255, 255, 255, 0.02)'
                              : 'rgba(0, 0, 0, 0.02)',
                        }}
                      />
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Education;
