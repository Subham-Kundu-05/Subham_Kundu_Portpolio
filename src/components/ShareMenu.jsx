import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import {
  Share2,
  Copy,
  Check,
  Mail,
  Linkedin,
  MessageCircle,
  Send,
  Smartphone,
} from 'lucide-react';
import { copyToClipboard } from '../utils/helpers';

const ShareMenu = ({
  title = 'Case Study',
  text = 'Check out this engineering case study by Subham Kundu',
  url,
  buttonText = 'Share Case Study',
  variant = 'outlined',
  size = 'small',
  color = 'primary',
}) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const [copied, setCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  const open = Boolean(anchorEl);
  const shareUrl = url || (typeof window !== 'undefined' ? window.location.href : '');

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  // 1. WhatsApp
  const handleShareWhatsApp = () => {
    handleClose();
    const message = `${title}\n${text}\n\nRead full case study:\n${shareUrl}`;
    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  // 2. LinkedIn
  const handleShareLinkedIn = () => {
    handleClose();
    const liUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
    window.open(liUrl, '_blank', 'noopener,noreferrer');
  };

  // 3. Email
  const handleShareEmail = () => {
    handleClose();
    const subject = `[Case Study] ${title} - Subham Kundu`;
    const body = `Hi,\n\nI wanted to share this software engineering case study with you:\n\n${title}\n${text}\n\nView full architecture and case study here:\n${shareUrl}\n\nBest regards,\nSubham Kundu`;
    const mailtoUrl = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  };

  // 4. X / Twitter
  const handleShareTwitter = () => {
    handleClose();
    const tweetText = `Exploring "${title}" by @Subham_Kundu:\n`;
    const twUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}&url=${encodeURIComponent(shareUrl)}`;
    window.open(twUrl, '_blank', 'noopener,noreferrer');
  };

  // 5. Copy Link
  const handleCopyLink = async () => {
    handleClose();
    const success = await copyToClipboard(shareUrl);
    if (success) {
      setCopied(true);
      setToastMessage('Case study link copied to clipboard!');
      setTimeout(() => setCopied(false), 3000);
    }
  };

  // 6. Native Share Sheet (for mobile/tablet supporting navigator.share)
  const canNativeShare = typeof navigator !== 'undefined' && Boolean(navigator.share);
  const handleNativeShare = async () => {
    handleClose();
    try {
      await navigator.share({
        title,
        text,
        url: shareUrl,
      });
    } catch (err) {
      // Ignored if user dismissed
    }
  };

  return (
    <>
      <Button
        variant={variant}
        size={size}
        color={color}
        onClick={handleClick}
        startIcon={copied ? <Check size={16} color="#10b981" /> : <Share2 size={16} />}
        sx={{
          borderRadius: '10px',
          fontWeight: 600,
          fontSize: '0.82rem',
          px: 1.8,
          py: 0.7,
          whiteSpace: 'nowrap',
          textTransform: 'none',
        }}
      >
        {copied ? 'Link Copied!' : buttonText}
      </Button>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
        PaperProps={{
          sx: {
            mt: 1,
            minWidth: 230,
            borderRadius: '14px',
            border: '1px solid',
            borderColor: 'divider',
            backgroundColor: (theme) =>
              theme.palette.mode === 'dark' ? '#0d1322' : '#ffffff',
            boxShadow: (theme) =>
              theme.palette.mode === 'dark'
                ? '0 16px 36px -10px rgba(0, 0, 0, 0.7)'
                : '0 16px 36px -10px rgba(0, 0, 0, 0.12)',
            p: 0.6,
          },
        }}
      >
        {/* WhatsApp */}
        <MenuItem
          onClick={handleShareWhatsApp}
          sx={{
            borderRadius: '8px',
            py: 1,
            px: 1.5,
            gap: 1.2,
            '&:hover': {
              backgroundColor: (theme) =>
                theme.palette.mode === 'dark' ? 'rgba(37, 211, 102, 0.12)' : 'rgba(37, 211, 102, 0.08)',
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: 28, color: '#25D366' }}>
            <MessageCircle size={18} />
          </ListItemIcon>
          <ListItemText
            primary="WhatsApp"
            secondary="Share to WhatsApp chat or status"
            primaryTypographyProps={{ fontWeight: 700, fontSize: '0.84rem' }}
            secondaryTypographyProps={{ fontSize: '0.72rem' }}
          />
        </MenuItem>

        {/* Email */}
        <MenuItem
          onClick={handleShareEmail}
          sx={{
            borderRadius: '8px',
            py: 1,
            px: 1.5,
            gap: 1.2,
            '&:hover': {
              backgroundColor: (theme) =>
                theme.palette.mode === 'dark' ? 'rgba(59, 130, 246, 0.12)' : 'rgba(37, 99, 235, 0.08)',
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: 28, color: '#3b82f6' }}>
            <Mail size={18} />
          </ListItemIcon>
          <ListItemText
            primary="Email"
            secondary="Send via email client"
            primaryTypographyProps={{ fontWeight: 700, fontSize: '0.84rem' }}
            secondaryTypographyProps={{ fontSize: '0.72rem' }}
          />
        </MenuItem>

        {/* LinkedIn */}
        <MenuItem
          onClick={handleShareLinkedIn}
          sx={{
            borderRadius: '8px',
            py: 1,
            px: 1.5,
            gap: 1.2,
            '&:hover': {
              backgroundColor: (theme) =>
                theme.palette.mode === 'dark' ? 'rgba(10, 102, 194, 0.12)' : 'rgba(10, 102, 194, 0.08)',
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: 28, color: '#0a66c2' }}>
            <Linkedin size={18} />
          </ListItemIcon>
          <ListItemText
            primary="LinkedIn"
            secondary="Post to your professional network"
            primaryTypographyProps={{ fontWeight: 700, fontSize: '0.84rem' }}
            secondaryTypographyProps={{ fontSize: '0.72rem' }}
          />
        </MenuItem>

        {/* X / Twitter */}
        <MenuItem
          onClick={handleShareTwitter}
          sx={{
            borderRadius: '8px',
            py: 1,
            px: 1.5,
            gap: 1.2,
            '&:hover': {
              backgroundColor: (theme) =>
                theme.palette.mode === 'dark' ? 'rgba(14, 165, 233, 0.12)' : 'rgba(14, 165, 233, 0.08)',
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: 28, color: '#0ea5e9' }}>
            <Send size={18} />
          </ListItemIcon>
          <ListItemText
            primary="X / Twitter"
            secondary="Tweet this case study link"
            primaryTypographyProps={{ fontWeight: 700, fontSize: '0.84rem' }}
            secondaryTypographyProps={{ fontSize: '0.72rem' }}
          />
        </MenuItem>

        {/* Native System Share if available */}
        {canNativeShare && (
          <MenuItem
            onClick={handleNativeShare}
            sx={{
              borderRadius: '8px',
              py: 1,
              px: 1.5,
              gap: 1.2,
            }}
          >
            <ListItemIcon sx={{ minWidth: 28, color: 'text.secondary' }}>
              <Smartphone size={18} />
            </ListItemIcon>
            <ListItemText
              primary="More Options..."
              secondary="Open system share sheet"
              primaryTypographyProps={{ fontWeight: 700, fontSize: '0.84rem' }}
              secondaryTypographyProps={{ fontSize: '0.72rem' }}
            />
          </MenuItem>
        )}

        <Divider sx={{ my: 0.6 }} />

        {/* Copy Link */}
        <MenuItem
          onClick={handleCopyLink}
          sx={{
            borderRadius: '8px',
            py: 1,
            px: 1.5,
            gap: 1.2,
          }}
        >
          <ListItemIcon sx={{ minWidth: 28, color: 'text.secondary' }}>
            <Copy size={18} />
          </ListItemIcon>
          <ListItemText
            primary="Copy Link"
            secondary="Copy direct case study URL"
            primaryTypographyProps={{ fontWeight: 700, fontSize: '0.84rem' }}
            secondaryTypographyProps={{ fontSize: '0.72rem' }}
          />
        </MenuItem>
      </Menu>

      <Snackbar
        open={Boolean(toastMessage)}
        autoHideDuration={2500}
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

export default ShareMenu;
