import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { AppThemeProvider } from './theme/ThemeProvider';
import { ResumeModalProvider } from './context/ResumeModalContext';
import MainLayout from './layouts/MainLayout';
import LoadingScreen from './components/LoadingScreen';
import Home from './pages/Home';
import ProjectDetails from './pages/ProjectDetails';
import NotFound from './pages/NotFound';

const App = () => {
  return (
    <HelmetProvider>
      <AppThemeProvider>
        <ResumeModalProvider>
          <BrowserRouter>
            <MainLayout>
              <Suspense fallback={<LoadingScreen />}>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/projects/:id" element={<ProjectDetails />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </MainLayout>
          </BrowserRouter>
        </ResumeModalProvider>
      </AppThemeProvider>
    </HelmetProvider>
  );
};

export default App;
