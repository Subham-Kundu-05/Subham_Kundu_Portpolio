import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';
import { projectsData } from '../data/projects';

const FeaturedProjects = () => {
  const featuredProjects = projectsData.filter((p) => p.featured);
  const secondaryProjects = projectsData.filter((p) => !p.featured);

  return (
    <Box
      id="projects"
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        position: 'relative',
      }}
    >
      <Container maxWidth="lg">
        <SectionHeading
          badge="Engineering Portfolio"
          title="Featured Projects &"
          highlight="Case Studies"
          subtitle="Real-world software products, full-stack architectures, and AI research implementations built with clean, scalable code."
        />

        {/* Featured Projects: 3 Major Systems */}
        <Grid container spacing={{ xs: 2.5, sm: 3, md: 4 }} sx={{ mb: 8 }}>
          {featuredProjects.map((project, index) => (
            <Grid item xs={12} sm={6} md={4} key={project.id}>
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                style={{ height: '100%' }}
              >
                <ProjectCard project={project} featured={true} />
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Secondary Development Projects Subheading */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, color: 'text.primary' }}>
            Other Development Projects & Modules
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Specialized modules including conversational chatbots, OAuth authentication, async notifications, and web applications.
          </Typography>
        </Box>

        {/* Secondary Projects Grid */}
        <Grid container spacing={3}>
          {secondaryProjects.map((project, index) => (
            <Grid item xs={12} sm={6} md={4} key={project.id}>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                style={{ height: '100%' }}
              >
                <ProjectCard project={project} featured={false} />
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default FeaturedProjects;
