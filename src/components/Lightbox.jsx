import React, { useEffect } from 'react';
import Dialog from '@mui/material/Dialog';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import { X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';

const Lightbox = ({ open, onClose, items = [], currentIndex = 0, onNavigate }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!open) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && onNavigate && currentIndex < items.length - 1) {
        onNavigate(currentIndex + 1);
      }
      if (e.key === 'ArrowLeft' && onNavigate && currentIndex > 0) {
        onNavigate(currentIndex - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, currentIndex, items.length, onClose, onNavigate]);

  if (!items || !items.length) return null;

  const currentItem = items[currentIndex] || items[0];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="lg"
      fullWidth
      PaperProps={{
        sx: {
          backgroundColor: 'rgba(10, 14, 23, 0.96)',
          backdropFilter: 'blur(20px)',
          borderRadius: '20px',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          color: '#ffffff',
          p: { xs: 2, sm: 3 },
          position: 'relative',
        },
      }}
    >
      {/* Top Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#f8fafc' }}>
            {currentItem.title}
          </Typography>
          <Typography variant="caption" sx={{ color: '#94a3b8' }}>
            Image {currentIndex + 1} of {items.length}
          </Typography>
        </Box>

        <IconButton
          onClick={onClose}
          sx={{
            color: '#ffffff',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            borderRadius: '10px',
            '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.1)' },
          }}
        >
          <X size={20} />
        </IconButton>
      </Box>

      {/* Main Image / Graphic Container */}
      <Box
        sx={{
          minHeight: { xs: 200, sm: 340, md: 460 },
          maxHeight: { xs: '55vh', sm: '65vh' },
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#070a10',
          borderRadius: '14px',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          position: 'relative',
          overflow: 'hidden',
          p: { xs: 1.5, sm: 2.5, md: 3 },
        }}
      >
        {currentItem.image ? (
          <Box
            component="img"
            src={currentItem.image}
            alt={currentItem.title}
            sx={{
              maxWidth: '100%',
              maxHeight: '100%',
              objectFit: 'contain',
              borderRadius: '8px',
            }}
          />
        ) : (
          <Box sx={{ textAlign: 'center', p: 4 }}>
            <Box
              sx={{
                width: 64,
                height: 64,
                borderRadius: '16px',
                backgroundColor: 'rgba(59, 130, 246, 0.12)',
                color: '#3b82f6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 2,
              }}
            >
              <ImageIcon size={32} />
            </Box>
            <Typography variant="h6" sx={{ fontWeight: 700, color: '#f8fafc', mb: 1 }}>
              {currentItem.placeholderText || currentItem.title}
            </Typography>
            <Typography variant="body2" sx={{ color: '#94a3b8', maxWidth: 440, mx: 'auto' }}>
              System architecture snapshot & verified application interface.
            </Typography>
          </Box>
        )}

        {/* Navigation Arrows */}
        {currentIndex > 0 && (
          <IconButton
            onClick={() => onNavigate(currentIndex - 1)}
            sx={{
              position: 'absolute',
              left: 16,
              color: '#ffffff',
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.85)' },
            }}
          >
            <ChevronLeft size={22} />
          </IconButton>
        )}

        {currentIndex < items.length - 1 && (
          <IconButton
            onClick={() => onNavigate(currentIndex + 1)}
            sx={{
              position: 'absolute',
              right: 16,
              color: '#ffffff',
              backgroundColor: 'rgba(0, 0, 0, 0.6)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.85)' },
            }}
          >
            <ChevronRight size={22} />
          </IconButton>
        )}
      </Box>

      {/* Caption Footer */}
      {currentItem.caption && (
        <Box sx={{ mt: 2, px: 1 }}>
          <Typography variant="body2" sx={{ color: '#cbd5e1', lineHeight: 1.6 }}>
            {currentItem.caption}
          </Typography>
        </Box>
      )}
    </Dialog>
  );
};

export default Lightbox;
