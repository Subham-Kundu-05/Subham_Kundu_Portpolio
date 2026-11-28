import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';
import Tooltip from '@mui/material/Tooltip';
import { motion } from 'framer-motion';
import { Mail, Phone, Linkedin, Github, Send, Copy, Check, MessageSquare } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { personalData } from '../data/personal';
import { copyToClipboard } from '../utils/helpers';

const Contact = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Please provide your name.';
    if (!form.email.trim()) {
      newErrors.email = 'Please provide your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Please provide a valid email format.';
    }
    if (!form.subject.trim()) newErrors.subject = 'Please specify a subject.';
    if (!form.message.trim()) {
      newErrors.message = 'Please write a message.';
    } else if (form.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);

    // Encode mailto parameters for authentic delivery without fake server posts
    const mailtoSubject = encodeURIComponent(`[Portfolio Contact] ${form.subject} - from ${form.name}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    );
    const mailtoUrl = `mailto:${personalData.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

    setTimeout(() => {
      setSubmitting(false);
      setFeedback({
        type: 'success',
        text: 'Preparing message in your default email client. You can also directly reach out at ' + personalData.email,
      });
      window.location.href = mailtoUrl;
    }, 400);
  };

  const handleCopyEmail = async () => {
    const success = await copyToClipboard(personalData.email);
    if (success) {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    }
  };

  const handleCopyPhone = async () => {
    if (!personalData.phone) return;
    const success = await copyToClipboard(personalData.phone);
    if (success) {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2500);
    }
  };

  return (
    <Box
      id="contact"
      component="section"
      sx={{
        py: { xs: 8, md: 12 },
        position: 'relative',
      }}
    >
      <Container maxWidth="lg">
        <SectionHeading
          badge="Get in Touch"
          title="Let's Discuss"
          highlight="Opportunities & Collaborations"
          subtitle="Whether you have an engineering role, a software project, or an AI product idea, feel free to reach out."
        />

        <Grid container spacing={4}>
          {/* Left Column: Direct Contact Info Cards */}
          <Grid item xs={12} md={5}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              {/* Email Card */}
              <Card
                sx={{
                  p: 2.5,
                  borderRadius: '16px',
                  border: '1px solid',
                  borderColor: 'divider',
                  backgroundColor: (theme) =>
                    theme.palette.mode === 'dark' ? 'rgba(15, 20, 34, 0.7)' : '#ffffff',
                }}
              >
                <CardContent sx={{ p: '0 !important' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: '10px',
                        backgroundColor: (theme) =>
                          theme.palette.mode === 'dark' ? 'rgba(59, 130, 246, 0.12)' : 'rgba(37, 99, 235, 0.08)',
                        color: 'primary.main',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Mail size={20} />
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                        DIRECT EMAIL
                      </Typography>
                      <Typography variant="subtitle2" sx={{ fontWeight: 700, wordBreak: 'break-all' }}>
                        {personalData.email}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ display: 'flex', gap: 1, mt: 2, flexWrap: 'wrap' }}>
                    <Button
                      component="a"
                      href={`mailto:${personalData.email}`}
                      variant="contained"
                      size="small"
                      startIcon={<Mail size={15} />}
                      sx={{ borderRadius: '8px', fontSize: '0.8rem', py: 0.6, flex: { xs: '1 1 120px', sm: 'initial' } }}
                    >
                      Send Email
                    </Button>

                    <Button
                      variant="outlined"
                      size="small"
                      onClick={handleCopyEmail}
                      startIcon={copiedEmail ? <Check size={15} color="#10b981" /> : <Copy size={15} />}
                      sx={{ borderRadius: '8px', fontSize: '0.8rem', py: 0.6, flex: { xs: '1 1 120px', sm: 'initial' } }}
                    >
                      {copiedEmail ? 'Copied!' : 'Copy Address'}
                    </Button>
                  </Box>
                </CardContent>
              </Card>

              {/* Phone Card */}
              {personalData.phone && (
                <Card
                  sx={{
                    p: 2.5,
                    borderRadius: '16px',
                    border: '1px solid',
                    borderColor: 'divider',
                    backgroundColor: (theme) =>
                      theme.palette.mode === 'dark' ? 'rgba(15, 20, 34, 0.7)' : '#ffffff',
                  }}
                >
                  <CardContent sx={{ p: '0 !important' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                      <Box
                        sx={{
                          width: 40,
                          height: 40,
                          borderRadius: '10px',
                          backgroundColor: (theme) =>
                            theme.palette.mode === 'dark' ? 'rgba(16, 185, 129, 0.12)' : 'rgba(16, 185, 129, 0.08)',
                          color: '#10b981',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Phone size={20} />
                      </Box>
                      <Box>
                        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                          DIRECT PHONE / WHATSAPP
                        </Typography>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                          {personalData.phone}
                        </Typography>
                      </Box>
                    </Box>

                    <Box sx={{ display: 'flex', gap: 1, mt: 2, flexWrap: 'wrap' }}>
                      <Button
                        component="a"
                        href={`tel:${personalData.phoneRaw || personalData.phone}`}
                        variant="contained"
                        color="success"
                        size="small"
                        startIcon={<Phone size={15} />}
                        sx={{ borderRadius: '8px', fontSize: '0.8rem', py: 0.6, flex: { xs: '1 1 120px', sm: 'initial' } }}
                      >
                        Call Now
                      </Button>

                      <Button
                        variant="outlined"
                        size="small"
                        onClick={handleCopyPhone}
                        startIcon={copiedPhone ? <Check size={15} color="#10b981" /> : <Copy size={15} />}
                        sx={{ borderRadius: '8px', fontSize: '0.8rem', py: 0.6, flex: { xs: '1 1 120px', sm: 'initial' } }}
                      >
                        {copiedPhone ? 'Copied!' : 'Copy Number'}
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              )}

              {/* LinkedIn & GitHub Profiles Card */}
              <Card
                sx={{
                  p: 2.5,
                  borderRadius: '16px',
                  border: '1px solid',
                  borderColor: 'divider',
                  backgroundColor: (theme) =>
                    theme.palette.mode === 'dark' ? 'rgba(15, 20, 34, 0.7)' : '#ffffff',
                }}
              >
                <CardContent sx={{ p: '0 !important' }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, color: 'text.primary' }}>
                    Professional Networks
                  </Typography>

                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                    <Button
                      component="a"
                      href={personalData.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outlined"
                      fullWidth
                      startIcon={<Linkedin size={18} />}
                      sx={{
                        borderRadius: '10px',
                        justifyContent: 'flex-start',
                        borderColor: 'divider',
                        color: 'text.primary',
                        fontSize: '0.85rem',
                      }}
                    >
                      Connect on LinkedIn
                    </Button>

                    <Button
                      component="a"
                      href={personalData.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="outlined"
                      fullWidth
                      startIcon={<Github size={18} />}
                      sx={{
                        borderRadius: '10px',
                        justifyContent: 'flex-start',
                        borderColor: 'divider',
                        color: 'text.primary',
                        fontSize: '0.85rem',
                      }}
                    >
                      Follow on GitHub (@{personalData.githubUsername})
                    </Button>
                  </Box>
                </CardContent>
              </Card>

              {/* Work Availability Badge */}
              <Box
                sx={{
                  p: 2,
                  borderRadius: '12px',
                  border: '1px solid',
                  borderColor: 'divider',
                  backgroundColor: (theme) =>
                    theme.palette.mode === 'dark' ? 'rgba(16, 185, 129, 0.06)' : 'rgba(16, 185, 129, 0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1.5,
                }}
              >
                <Box
                  sx={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor: '#10b981',
                    boxShadow: '0 0 10px #10b981',
                    flexShrink: 0,
                  }}
                />
                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600 }}>
                  Open to Full-Stack, Backend & AI Product Engineering Opportunities
                </Typography>
              </Box>
            </Box>
          </Grid>

          {/* Right Column: Contact Form */}
          <Grid item xs={12} md={7}>
            <Card
              component={motion.div}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              sx={{
                p: { xs: 2.5, md: 3.5 },
                borderRadius: '20px',
                border: '1px solid',
                borderColor: 'divider',
                backgroundColor: (theme) =>
                  theme.palette.mode === 'dark' ? 'rgba(15, 20, 34, 0.85)' : '#ffffff',
              }}
            >
              <CardContent sx={{ p: '0 !important' }}>
                <Typography variant="h6" sx={{ fontWeight: 800, mb: 1, color: 'text.primary' }}>
                  Send a Message
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 3 }}>
                  Fill out the form below to initiate communication directly.
                </Typography>

                {feedback && (
                  <Alert severity={feedback.type} sx={{ mb: 3, borderRadius: '10px' }} onClose={() => setFeedback(null)}>
                    {feedback.text}
                  </Alert>
                )}

                <Box component="form" onSubmit={handleSubmit} noValidate>
                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Your Name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        error={Boolean(errors.name)}
                        helperText={errors.name}
                        required
                        size="small"
                        variant="outlined"
                      />
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        label="Your Email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        error={Boolean(errors.email)}
                        helperText={errors.email}
                        required
                        size="small"
                        variant="outlined"
                      />
                    </Grid>

                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Subject"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        error={Boolean(errors.subject)}
                        helperText={errors.subject}
                        required
                        size="small"
                        variant="outlined"
                      />
                    </Grid>

                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Message"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        error={Boolean(errors.message)}
                        helperText={errors.message}
                        required
                        multiline
                        rows={5}
                        variant="outlined"
                        placeholder="Describe your inquiry, project scope, or opportunity..."
                      />
                    </Grid>

                    <Grid item xs={12}>
                      <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        size="large"
                        disabled={submitting}
                        startIcon={<Send size={18} />}
                        sx={{
                          borderRadius: '12px',
                          fontWeight: 700,
                          px: 3.5,
                          py: 1.2,
                          width: { xs: '100%', sm: 'auto' },
                        }}
                      >
                        {submitting ? 'Preparing...' : 'Send Message'}
                      </Button>
                    </Grid>
                  </Grid>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Contact;
