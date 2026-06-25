import { createTheme, ThemeOptions } from '@mui/material/styles';

const coffeeColors = {
  espresso: '#2C1A0E',
  darkRoast: '#3D2314',
  mocha: '#6B3A2A',
  caramel: '#C68B59',
  latte: '#D4A77A',
  cream: '#F5E6D3',
  foam: '#FAF0E6',
  gold: '#D4AF37',
  emerald: '#2D6A4F',
  error: '#E63946',
  warning: '#F4A261',
  success: '#2A9D8F',
  info: '#457B9D',
};

const baseTypography = {
  fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  h1: { fontWeight: 800, letterSpacing: '-0.02em' },
  h2: { fontWeight: 700, letterSpacing: '-0.01em' },
  h3: { fontWeight: 700 },
  h4: { fontWeight: 600 },
  h5: { fontWeight: 600 },
  h6: { fontWeight: 600 },
  subtitle1: { fontWeight: 500 },
  button: { fontWeight: 600, textTransform: 'none' as const, letterSpacing: '0.02em' },
};

const baseComponents: ThemeOptions['components'] = {
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: 12,
        padding: '10px 24px',
        fontSize: '0.9rem',
        transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': { transform: 'translateY(-1px)' },
        '&:active': { transform: 'translateY(0)' },
      },
      contained: {
        '&.MuiButton-containedPrimary': {
          boxShadow: '0 4px 14px 0 rgba(198, 139, 89, 0.4)',
          '&:hover': { boxShadow: '0 6px 20px 0 rgba(198, 139, 89, 0.5)' },
        },
      },
    },
  },
  MuiCard: {
    styleOverrides: {
      root: {
        borderRadius: 16,
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        '&:hover': { transform: 'translateY(-2px)' },
      },
    },
  },
  MuiChip: {
    styleOverrides: {
      root: { borderRadius: 8, fontWeight: 600 },
    },
  },
  MuiTextField: {
    styleOverrides: {
      root: { '& .MuiOutlinedInput-root': { borderRadius: 12 } },
    },
  },
  MuiPaper: {
    styleOverrides: {
      rounded: { borderRadius: 16 },
    },
  },
  MuiDialog: {
    styleOverrides: {
      paper: { borderRadius: 20 },
    },
  },
};

export const lightTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: coffeeColors.caramel,
      light: coffeeColors.latte,
      dark: coffeeColors.mocha,
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: coffeeColors.espresso,
      light: coffeeColors.darkRoast,
      dark: '#1A0D07',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#FAFAFA',
      paper: '#FFFFFF',
    },
    error: { main: coffeeColors.error },
    warning: { main: coffeeColors.warning },
    success: { main: coffeeColors.success },
    info: { main: coffeeColors.info },
    text: {
      primary: coffeeColors.espresso,
      secondary: coffeeColors.mocha,
    },
  },
  typography: baseTypography,
  shape: { borderRadius: 12 },
  components: {
    ...baseComponents,
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          color: coffeeColors.espresso,
          boxShadow: '0 1px 20px rgba(44, 26, 14, 0.08)',
        },
      },
    },
  },
});

export const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: coffeeColors.caramel,
      light: coffeeColors.latte,
      dark: coffeeColors.mocha,
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: coffeeColors.cream,
      light: coffeeColors.foam,
      dark: coffeeColors.latte,
      contrastText: coffeeColors.espresso,
    },
    background: {
      default: '#0F0A07',
      paper: '#1C1209',
    },
    error: { main: coffeeColors.error },
    warning: { main: coffeeColors.warning },
    success: { main: coffeeColors.success },
    info: { main: coffeeColors.info },
    text: {
      primary: coffeeColors.foam,
      secondary: coffeeColors.cream,
    },
  },
  typography: baseTypography,
  shape: { borderRadius: 12 },
  components: {
    ...baseComponents,
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundColor: '#1C1209',
          boxShadow: '0 1px 20px rgba(0, 0, 0, 0.4)',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: { backgroundColor: '#150E07' },
      },
    },
  },
});

export { coffeeColors };
