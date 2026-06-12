import { createTheme, Theme } from '@mui/material/styles';

// PSU Brand Colors
export const brandColors = {
  primaryDark: '#003C71',
  primaryBlue: '#009CDE',
  brandBlue: '#315DAE',
  teal: '#0085AD',
  sky: '#59CBE8',
  lavender: '#B6B8DC',
  neutral: '#FFFFFF',
} as const;

const commonTypography = {
  fontFamily: '"Sarabun", "Inter", "system-ui", sans-serif',
  h1: { fontWeight: 700 },
  h2: { fontWeight: 700 },
  h3: { fontWeight: 600 },
  h4: { fontWeight: 600 },
  h5: { fontWeight: 600 },
  h6: { fontWeight: 600 },
  button: {
    textTransform: 'none' as const,
    fontWeight: 500,
  },
};

export const lightTheme: Theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: brandColors.primaryBlue,
      dark: brandColors.primaryDark,
      light: brandColors.sky,
      contrastText: brandColors.neutral,
    },
    secondary: {
      main: brandColors.brandBlue,
      light: brandColors.lavender,
      contrastText: brandColors.neutral,
    },
    info: {
      main: brandColors.teal,
    },
    background: {
      default: '#F4F6FA',
      paper: brandColors.neutral,
    },
    text: {
      primary: '#1A2340',
      secondary: '#4A5568',
    },
    divider: '#E2E8F0',
  },
  typography: commonTypography,
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: `linear-gradient(135deg, ${brandColors.primaryDark} 0%, ${brandColors.brandBlue} 100%)`,
          boxShadow: '0 2px 10px rgba(0, 60, 113, 0.3)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '8px 20px',
          fontWeight: 500,
        },
        containedPrimary: {
          background: `linear-gradient(135deg, ${brandColors.primaryBlue} 0%, ${brandColors.brandBlue} 100%)`,
          '&:hover': {
            background: `linear-gradient(135deg, ${brandColors.teal} 0%, ${brandColors.primaryBlue} 100%)`,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 12px rgba(0, 60, 113, 0.08)',
          border: '1px solid #E2E8F0',
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          '& .MuiTableCell-root': {
            backgroundColor: brandColors.primaryDark,
            color: brandColors.neutral,
            fontWeight: 600,
            fontSize: '0.875rem',
          },
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&:hover': {
            backgroundColor: '#EBF5FD',
          },
          '&:nth-of-type(even)': {
            backgroundColor: '#F7FAFC',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 500,
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
        size: 'small',
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: brandColors.primaryBlue,
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
});

export const darkTheme: Theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: brandColors.sky,
      dark: brandColors.primaryBlue,
      light: brandColors.lavender,
      contrastText: brandColors.primaryDark,
    },
    secondary: {
      main: brandColors.lavender,
      light: '#D4D6EE',
      contrastText: brandColors.primaryDark,
    },
    info: {
      main: brandColors.sky,
    },
    background: {
      default: '#0D1B2A',
      paper: '#152236',
    },
    text: {
      primary: '#E8EDF5',
      secondary: '#A0AEC0',
    },
    divider: '#2D3F55',
  },
  typography: commonTypography,
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: `linear-gradient(135deg, #0A1628 0%, ${brandColors.primaryDark} 100%)`,
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.5)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: '8px 20px',
          fontWeight: 500,
        },
        containedPrimary: {
          background: `linear-gradient(135deg, ${brandColors.primaryBlue} 0%, ${brandColors.brandBlue} 100%)`,
          color: brandColors.neutral,
          '&:hover': {
            background: `linear-gradient(135deg, ${brandColors.teal} 0%, ${brandColors.primaryBlue} 100%)`,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 12px rgba(0, 0, 0, 0.3)',
          border: '1px solid #2D3F55',
        },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: {
          '& .MuiTableCell-root': {
            backgroundColor: '#0A1628',
            color: brandColors.sky,
            fontWeight: 600,
            fontSize: '0.875rem',
          },
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          '&:hover': {
            backgroundColor: '#1E3450',
          },
          '&:nth-of-type(even)': {
            backgroundColor: '#172840',
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
        size: 'small',
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
});
