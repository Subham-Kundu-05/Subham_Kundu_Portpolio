import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { certificationsData } from '../data/education';

const Certifications = () => {
  return (
    <Box
      id="certifications"
      component="section"
      sx={{
        pb: { xs: 8, md: 10 },
        position: 'relative',
      }}
    >
      <Container maxWidth="lg">
        <Box sx={{ mb: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary', mb: 1 }}>
            Professional Certifications & Continuous Learning
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Structured courses and practical specializations covering full-stack systems and data science.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {certificationsData.map((cert, index) => (
            <Grid item xs={12} sm={6} md={4} key={cert.id}>
              <Card
                component={motion.div}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.1 }}
                sx={{
                  height: '100%',
                  p: 2.5,
                  borderRadius: '14px',
                  border: '1px solid',
                  borderColor: 'divider',
                  backgroundColor: (theme) =>
                    theme.palette.mode === 'dark' ? 'rgba(15, 20, 34, 0.6)' : '#ffffff',
                }}
              >
                <CardContent sx={{ p: '0 !important' }}>
                  <Box
                    sx={{
                      width: 36,
                      height: 36,
                      borderRadius: '10px',
                      backgroundColor: (theme) =>
                        theme.palette.mode === 'dark'
                          ? 'rgba(59, 130, 246, 0.1)'
                          : 'rgba(37, 99, 235, 0.08)',
                      color: 'primary.main',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 1.5,
                    }}
                  >
                    <Award size={20} />
                  </Box>

                  <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 0.5, fontSize: '0.98rem' }}>
                    {cert.title}
                  </Typography>

                  <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600, mb: 1, fontSize: '0.82rem' }}>
                    {cert.issuer}
                  </Typography>

                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.6, mt: 2 }}>
                    {cert.skills.map((skill) => (
                      <Chip
                        key={skill}
                        label={skill}
                        size="small"
                        sx={{ fontSize: '0.68rem', borderRadius: '4px', height: 20 }}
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

export default Certifications;
