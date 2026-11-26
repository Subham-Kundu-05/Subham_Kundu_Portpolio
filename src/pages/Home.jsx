import React from 'react';
import Box from '@mui/material/Box';
import Seo from '../components/Seo';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Skills from '../sections/Skills';
import Experience from '../sections/Experience';
import FeaturedProjects from '../sections/FeaturedProjects';
import Research from '../sections/Research';
import Education from '../sections/Education';
import Certifications from '../sections/Certifications';
import GitHubActivity from '../sections/GitHubActivity';
import Contact from '../sections/Contact';

const Home = () => {
  return (
    <>
      <Seo
        title="Subham Kundu | Full-Stack Software Engineer"
        description="Official portfolio of Subham Kundu. Full-Stack Software Engineer with AI product development, FastAPI/Python backend, and React expertise."
        canonical="/"
      />

      <Box sx={{ overflowX: 'hidden' }}>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <FeaturedProjects />
        <Research />
        <Education />
        <Certifications />
        <GitHubActivity />
        <Contact />
      </Box>
    </>
  );
};

export default Home;
