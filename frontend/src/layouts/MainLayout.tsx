import React from 'react';
import {
  AppBar,
  Box,
  IconButton,
  Toolbar,
  Tooltip,
  Typography,
  Button,
  useTheme,
  Container,
} from '@mui/material';
import {
  Brightness4 as DarkModeIcon,
  Brightness7 as LightModeIcon,
  LibraryBooks as LibraryIcon,
} from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { useNavigate, useLocation } from 'react-router-dom';
import { brandColors } from '../theme';

interface MainLayoutProps {
  children: React.ReactNode;
  onToggleTheme: () => void;
  isDarkMode: boolean;
}

export default function MainLayout({
  children,
  onToggleTheme,
  isDarkMode,
}: MainLayoutProps): React.JSX.Element {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();

  const handleToggleLanguage = (): void => {
    void i18n.changeLanguage(i18n.language === 'th' ? 'en' : 'th');
  };

  const isActive = (path: string): boolean => location.pathname === path;

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        bgcolor: 'background.default',
      }}
    >
      {/* App Bar */}
      <AppBar position="sticky" elevation={0}>
        <Toolbar sx={{ gap: 1 }}>
          {/* Logo & Title */}
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              cursor: 'pointer',
              flexGrow: 0,
            }}
            onClick={() => navigate('/')}
          >
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: 2,
                backgroundColor: 'rgba(255,255,255,0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <LibraryIcon sx={{ fontSize: 22, color: brandColors.sky }} />
            </Box>
            <Box>
              <Typography
                variant="h6"
                component="div"
                sx={{
                  fontWeight: 700,
                  fontSize: '1rem',
                  lineHeight: 1.2,
                  color: '#FFFFFF',
                }}
              >
                {t('appTitle')}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: brandColors.lavender,
                  fontSize: '0.7rem',
                  lineHeight: 1,
                  display: { xs: 'none', sm: 'block' },
                }}
              >
                {t('appSubtitle')}
              </Typography>
            </Box>
          </Box>

          {/* Spacer */}
          <Box sx={{ flexGrow: 1 }} />

          {/* Navigation Buttons */}
          <Box sx={{ display: { xs: 'none', sm: 'flex' }, gap: 1 }}>
            <Button
              color="inherit"
              onClick={() => navigate('/')}
              sx={{
                color: isActive('/') ? brandColors.sky : 'rgba(255,255,255,0.85)',
                borderBottom: isActive('/') ? `2px solid ${brandColors.sky}` : '2px solid transparent',
                borderRadius: 0,
                paddingBottom: '4px',
                '&:hover': { color: '#FFFFFF', backgroundColor: 'transparent' },
              }}
            >
              {t('nav.requestList')}
            </Button>
            <Button
              color="inherit"
              onClick={() => navigate('/requests/new')}
              sx={{
                color: isActive('/requests/new') ? brandColors.sky : 'rgba(255,255,255,0.85)',
                borderBottom: isActive('/requests/new') ? `2px solid ${brandColors.sky}` : '2px solid transparent',
                borderRadius: 0,
                paddingBottom: '4px',
                '&:hover': { color: '#FFFFFF', backgroundColor: 'transparent' },
              }}
            >
              {t('nav.createRequest')}
            </Button>
          </Box>

          {/* Language Toggle */}
          <Tooltip title={i18n.language === 'th' ? t('switchToEnglish') : t('switchToThai')}>
            <Button
              color="inherit"
              onClick={handleToggleLanguage}
              size="small"
              sx={{
                minWidth: 'auto',
                px: 1.5,
                py: 0.5,
                borderRadius: 2,
                fontSize: '0.75rem',
                fontWeight: 600,
                color: 'rgba(255,255,255,0.9)',
                border: '1px solid rgba(255,255,255,0.3)',
                '&:hover': {
                  backgroundColor: 'rgba(255,255,255,0.1)',
                  borderColor: 'rgba(255,255,255,0.6)',
                },
              }}
            >
              {i18n.language === 'th' ? 'EN' : 'TH'}
            </Button>
          </Tooltip>

          {/* Theme Toggle */}
          <Tooltip title={isDarkMode ? t('toggleLightMode') : t('toggleDarkMode')}>
            <IconButton
              onClick={onToggleTheme}
              size="small"
              sx={{
                color: 'rgba(255,255,255,0.9)',
                '&:hover': { backgroundColor: 'rgba(255,255,255,0.1)' },
              }}
            >
              {isDarkMode ? <LightModeIcon fontSize="small" /> : <DarkModeIcon fontSize="small" />}
            </IconButton>
          </Tooltip>
        </Toolbar>
      </AppBar>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          py: { xs: 2, sm: 3 },
        }}
      >
        <Container maxWidth="xl">
          {children}
        </Container>
      </Box>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          py: 2,
          textAlign: 'center',
          borderTop: `1px solid ${theme.palette.divider}`,
          backgroundColor: theme.palette.background.paper,
        }}
      >
        <Typography variant="caption" color="text.secondary">
          © {new Date().getFullYear()} University Library — Request Management System
        </Typography>
      </Box>
    </Box>
  );
}
