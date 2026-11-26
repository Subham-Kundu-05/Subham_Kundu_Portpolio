import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import {
  Code,
  Code2,
  Database,
  Layout,
  Component,
  Smartphone,
  Palette,
  Navigation,
  Sparkles,
  Zap,
  Network,
  Server,
  Boxes,
  FileSearch,
  Table,
  Bot,
  Brain,
  Activity,
  MessageSquare,
  Key,
  ShieldCheck,
  Bell,
  Share2,
  GitBranch,
  Package,
  Cloud,
  Send
} from 'lucide-react';

const iconMap = {
  Code,
  Code2,
  Database,
  Layout,
  Component,
  Smartphone,
  Palette,
  Navigation,
  Sparkles,
  Zap,
  Network,
  Server,
  Boxes,
  FileSearch,
  Table,
  Bot,
  Brain,
  Activity,
  MessageSquare,
  Key,
  ShieldCheck,
  Bell,
  Share2,
  GitBranch,
  Package,
  Cloud,
  Send,
};

const SkillCard = ({ skill }) => {
  const IconComponent = iconMap[skill.icon] || Code;

  return (
    <Card
      sx={{
        height: '100%',
        p: 1.5,
        borderRadius: '12px',
        backgroundColor: (theme) =>
          theme.palette.mode === 'dark' ? 'rgba(15, 20, 34, 0.6)' : '#ffffff',
        border: '1px solid',
        borderColor: 'divider',
        transition: 'all 0.2s ease',
        '&:hover': {
          borderColor: 'primary.main',
          transform: 'translateY(-2px)',
          boxShadow: (theme) =>
            theme.palette.mode === 'dark'
              ? '0 6px 20px -4px rgba(59, 130, 246, 0.2)'
              : '0 6px 20px -4px rgba(37, 99, 235, 0.1)',
        },
      }}
    >
      <CardContent sx={{ p: '12px !important' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box
              sx={{
                width: 32,
                height: 32,
                borderRadius: '8px',
                backgroundColor: (theme) =>
                  theme.palette.mode === 'dark'
                    ? 'rgba(59, 130, 246, 0.1)'
                    : 'rgba(37, 99, 235, 0.08)',
                color: 'primary.main',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <IconComponent size={17} />
            </Box>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, fontSize: '0.92rem' }}>
              {skill.name}
            </Typography>
          </Box>

          <Chip
            label={skill.level}
            size="small"
            sx={{
              fontSize: '0.68rem',
              fontWeight: 600,
              height: 22,
              backgroundColor: (theme) =>
                theme.palette.mode === 'dark'
                  ? 'rgba(255, 255, 255, 0.05)'
                  : 'rgba(0, 0, 0, 0.04)',
              color: 'text.secondary',
            }}
          />
        </Box>

        {skill.note && (
          <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8rem', lineHeight: 1.5 }}>
            {skill.note}
          </Typography>
        )}
      </CardContent>
    </Card>
  );
};

export default SkillCard;
