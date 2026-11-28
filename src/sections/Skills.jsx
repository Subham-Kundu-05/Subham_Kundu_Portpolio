import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Grid from '@mui/material/Grid';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import SkillCard from '../components/SkillCard';
import { skillCategories } from '../data/skills';

const Skills = () => {
  const [selectedTab, setSelectedTab] = useState(0);

  const handleTabChange = (event, newValue) => {
    setSelectedTab(newValue);
  };

  const currentCategory = skillCategories[selectedTab] || skillCategories[0];

  return (
    <Box
      id="skills"
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        position: 'relative',
      }}
    >
      <Container maxWidth="lg">
        <SectionHeading
          badge="Technical Proficiency"
          title="Tools, Frameworks &"
          highlight="Technologies"
          subtitle="A comprehensive overview of my technical stack spanning frontend engineering, backend architecture, relational databases, and AI models."
        />

        {/* Categories Tabs */}
        <Box
          sx={{
            mb: 4,
            borderBottom: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Tabs
            value={selectedTab}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            allowScrollButtonsMobile
            aria-label="Skill categories tabs"
            sx={{
              '& .MuiTabs-indicator': {
                height: 3,
                borderRadius: '3px 3px 0 0',
                background: (theme) =>
                  theme.palette.mode === 'dark'
                    ? 'linear-gradient(90deg, #3b82f6 0%, #8b5cf6 100%)'
                    : 'linear-gradient(90deg, #2563eb 0%, #7c3aed 100%)',
              },
              '& .MuiTab-root': {
                textTransform: 'none',
                fontWeight: 600,
                fontSize: { xs: '0.85rem', md: '0.92rem' },
                color: 'text.secondary',
                py: 1.5,
                px: 2,
                minWidth: 'auto',
                '&.Mui-selected': {
                  color: 'primary.main',
                },
              },
            }}
          >
            {skillCategories.map((cat, idx) => (
              <Tab key={cat.category} label={cat.category} id={`skill-tab-${idx}`} />
            ))}
          </Tabs>
        </Box>

        {/* Category Description Banner */}
        <Box
          component={motion.div}
          key={currentCategory.category}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          sx={{
            mb: 3,
            p: 2.5,
            borderRadius: '12px',
            backgroundColor: (theme) =>
              theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)',
            border: '1px solid',
            borderColor: 'divider',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 1,
          }}
        >
          <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
            {currentCategory.description}
          </Typography>
          <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 600 }}>
            {currentCategory.skills.length} Technologies Listed
          </Typography>
        </Box>

        {/* Skills Cards Grid */}
        <Grid container spacing={2.5}>
          {currentCategory.skills.map((skill, index) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={skill.name}>
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <SkillCard skill={skill} />
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Skills;
