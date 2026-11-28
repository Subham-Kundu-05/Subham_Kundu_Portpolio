import React, { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CircularProgress from '@mui/material/CircularProgress';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Download,
  ExternalLink,
  Check,
  Server,
  Layers,
  Layout,
  Brain,
  Code2,
  FileText,
  Sparkles,
} from 'lucide-react';
import { resumeRoles } from '../data/resumes.js';
import { generateResumePDF, downloadResumePDF } from '../utils/pdfGenerator.js';

const ROLE_ICONS = {
  fullstack: Layers,
  backend: Server,
  frontend: Layout,
  aiml: Brain,
  sde: Code2,
};

const ROLE_COLORS = {
  fullstack: '#3b82f6', // Blue
  backend: '#10b981',  // Emerald
  frontend: '#8b5cf6', // Violet
  aiml: '#f59e0b',     // Amber
  sde: '#06b6d4',      // Cyan
};

const ResumeModal = ({ open, onClose }) => {
  const [downloadingRole, setDownloadingRole] = useState(null);
  const [previewingRole, setPreviewingRole] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const handleDownload = (roleId) => {
    try {
      setDownloadingRole(roleId);
      const role = resumeRoles[roleId];
      setTimeout(() => {
        downloadResumePDF(roleId);
        setDownloadingRole(null);
        setToastMessage(`Downloaded ${role.roleName} Resume!`);
      }, 350);
    } catch (err) {
      setDownloadingRole(null);
      setToastMessage('Failed to generate PDF. Please try again.');
    }
  };

  const handlePreview = (roleId) => {
    try {
      setPreviewingRole(roleId);
      setTimeout(() => {
        const doc = generateResumePDF(roleId);
        const blobUrl = doc.output('bloburl');
        window.open(blobUrl, '_blank');
        setPreviewingRole(null);
      }, 300);
    } catch (err) {
      setPreviewingRole(null);
      setToastMessage('Failed to preview PDF. Please try again.');
    }
  };

  const roleList = [
    resumeRoles.fullstack,
    resumeRoles.backend,
    resumeRoles.frontend,
    resumeRoles.aiml,
    resumeRoles.sde,
  ];

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: { xs: '18px', sm: '24px' },
            backgroundColor: (theme) =>
              theme.palette.mode === 'dark' ? '#0d1322' : '#ffffff',
            backgroundImage: 'none',
            border: '1px solid',
            borderColor: 'divider',
            p: 0,
            boxShadow: (theme) =>
              theme.palette.mode === 'dark'
                ? '0 25px 60px -15px rgba(0, 0, 0, 0.8), 0 0 40px -10px rgba(59, 130, 246, 0.25)'
                : '0 25px 60px -15px rgba(0, 0, 0, 0.15)',
            maxHeight: '92vh',
            m: { xs: 1, sm: 3 },
          },
        }}
      >
        {/* Header Bar */}
        <DialogTitle
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 1.5,
            pb: 1.5,
            pt: { xs: 2, sm: 2.5 },
            px: { xs: 2, sm: 3 },
          }}
        >
          <Box sx={{ minWidth: 0, flex: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.8 }}>
              <Chip
                icon={<Sparkles size={14} color="#3b82f6" />}
                label="ATS-Compliant 1-Page Format"
                size="small"
                sx={{
                  fontWeight: 600,
                  fontSize: '0.72rem',
                  backgroundColor: (theme) =>
                    theme.palette.mode === 'dark'
                      ? 'rgba(59, 130, 246, 0.15)'
                      : 'rgba(37, 99, 235, 0.08)',
                  color: 'primary.main',
                }}
              />
            </Box>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 800,
                color: 'text.primary',
                fontSize: { xs: '1.25rem', sm: '1.55rem' },
                lineHeight: 1.25,
              }}
            >
              Select Resume Specialization
            </Typography>
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                fontSize: { xs: '0.82rem', sm: '0.88rem' },
                mt: 0.5,
              }}
            >
              Choose your target engineering role to generate a tailored, single-page PDF with matching skills and project emphasis.
            </Typography>
          </Box>

          <IconButton
            onClick={onClose}
            size="small"
            sx={{
              flexShrink: 0,
              color: 'text.secondary',
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: '10px',
              p: 0.8,
              '&:hover': { color: 'text.primary', backgroundColor: 'action.hover' },
            }}
          >
            <X size={18} />
          </IconButton>
        </DialogTitle>

        {/* Content: 5 Role Options */}
        <DialogContent sx={{ px: { xs: 2, sm: 3 }, py: { xs: 1.5, sm: 2 } }}>
          <Grid container spacing={2}>
            {roleList.map((role, index) => {
              const IconComponent = ROLE_ICONS[role.id] || FileText;
              const accentColor = ROLE_COLORS[role.id] || '#3b82f6';
              const isDownloading = downloadingRole === role.id;
              const isPreviewing = previewingRole === role.id;

              return (
                <Grid item xs={12} sm={6} md={index === 0 ? 12 : 6} key={role.id}>
                  <Card
                    component={motion.div}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.06 }}
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      p: { xs: 2, sm: 2.5 },
                      borderRadius: '16px',
                      backgroundColor: (theme) =>
                        theme.palette.mode === 'dark'
                          ? 'rgba(255, 255, 255, 0.03)'
                          : '#f8fafc',
                      border: '1px solid',
                      borderColor: 'divider',
                      transition: 'all 0.25s ease',
                      position: 'relative',
                      overflow: 'hidden',
                      '&:hover': {
                        borderColor: accentColor,
                        transform: 'translateY(-2px)',
                        boxShadow: `0 8px 24px -8px ${accentColor}33`,
                      },
                    }}
                  >
                    {/* Top Accent Stripe */}
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '3px',
                        backgroundColor: accentColor,
                      }}
                    />

                    <CardContent sx={{ p: '0 !important' }}>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          mb: 1.5,
                          flexWrap: 'wrap',
                          gap: 1,
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                          <Box
                            sx={{
                              width: 38,
                              height: 38,
                              borderRadius: '10px',
                              backgroundColor: `${accentColor}18`,
                              color: accentColor,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                            }}
                          >
                            <IconComponent size={20} />
                          </Box>
                          <Box>
                            <Typography
                              variant="subtitle1"
                              sx={{
                                fontWeight: 800,
                                fontSize: { xs: '0.98rem', sm: '1.05rem' },
                                color: 'text.primary',
                                lineHeight: 1.2,
                              }}
                            >
                              {role.roleName}
                            </Typography>
                            <Typography
                              variant="caption"
                              sx={{
                                color: accentColor,
                                fontWeight: 600,
                                fontSize: '0.72rem',
                              }}
                            >
                              {role.badge}
                            </Typography>
                          </Box>
                        </Box>
                      </Box>

                      <Typography
                        variant="body2"
                        sx={{
                          color: 'text.secondary',
                          fontSize: '0.82rem',
                          lineHeight: 1.55,
                          mb: 2,
                        }}
                      >
                        {role.shortDescription}
                      </Typography>

                      {/* Primary Skills Highlight */}
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.6, mb: 2.5 }}>
                        {role.skills.slice(0, 3).map((s, sIdx) => (
                          <Chip
                            key={sIdx}
                            label={s.category}
                            size="small"
                            sx={{
                              fontSize: '0.68rem',
                              height: 22,
                              backgroundColor: (theme) =>
                                theme.palette.mode === 'dark'
                                  ? 'rgba(255, 255, 255, 0.05)'
                                  : 'rgba(0, 0, 0, 0.04)',
                            }}
                          />
                        ))}
                      </Box>
                    </CardContent>

                    {/* Action Buttons */}
                    <Box
                      sx={{
                        pt: 1.8,
                        borderTop: '1px solid',
                        borderColor: 'divider',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.2,
                      }}
                    >
                      <Button
                        variant="contained"
                        size="small"
                        disabled={isDownloading}
                        onClick={() => handleDownload(role.id)}
                        startIcon={
                          isDownloading ? (
                            <CircularProgress size={15} color="inherit" />
                          ) : (
                            <Download size={15} />
                          )
                        }
                        sx={{
                          borderRadius: '9px',
                          fontWeight: 700,
                          fontSize: { xs: '0.8rem', sm: '0.84rem' },
                          backgroundColor: accentColor,
                          color: '#ffffff',
                          py: { xs: 0.9, sm: 0.95 },
                          px: { xs: 1.5, sm: 2 },
                          flex: 1,
                          minWidth: 0,
                          whiteSpace: 'nowrap',
                          textTransform: 'none',
                          boxShadow: 'none',
                          '&:hover': {
                            backgroundColor: accentColor,
                            filter: 'brightness(0.92)',
                            boxShadow: `0 4px 14px ${accentColor}40`,
                          },
                        }}
                      >
                        {isDownloading ? 'Generating...' : 'Download PDF'}
                      </Button>

                      <Button
                        variant="outlined"
                        size="small"
                        disabled={isPreviewing}
                        onClick={() => handlePreview(role.id)}
                        startIcon={
                          isPreviewing ? (
                            <CircularProgress size={14} color="inherit" />
                          ) : (
                            <ExternalLink size={14} />
                          )
                        }
                        sx={{
                          borderRadius: '9px',
                          fontWeight: 600,
                          fontSize: { xs: '0.78rem', sm: '0.82rem' },
                          borderColor: 'divider',
                          color: 'text.secondary',
                          py: { xs: 0.85, sm: 0.9 },
                          px: { xs: 1.4, sm: 1.8 },
                          flexShrink: 0,
                          whiteSpace: 'nowrap',
                          textTransform: 'none',
                          '&:hover': {
                            borderColor: 'text.primary',
                            color: 'text.primary',
                            backgroundColor: 'action.hover',
                          },
                        }}
                      >
                        Preview
                      </Button>
                    </Box>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </DialogContent>
      </Dialog>

      {/* Toast Notification */}
      <Snackbar
        open={Boolean(toastMessage)}
        autoHideDuration={3000}
        onClose={() => setToastMessage(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          onClose={() => setToastMessage(null)}
          severity="success"
          icon={<Check size={18} />}
          sx={{
            width: '100%',
            borderRadius: '12px',
            fontWeight: 600,
            fontSize: '0.85rem',
            boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
          }}
        >
          {toastMessage}
        </Alert>
      </Snackbar>
    </>
  );
};

export default ResumeModal;
