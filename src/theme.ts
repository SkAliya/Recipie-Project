// // src/theme.ts
// import { createTheme } from '@mui/material/styles';

// const theme = createTheme({
//   palette: {
//     primary: {
//       main: '#00796b', // Teal
//       light: '#48a999',
//       dark: '#004c40',
//       contrastText: '#ffffff',
//     },
//     secondary: {
//       main: '#ff7043', // Orange
//       light: '#ffa270',
//       dark: '#c63f17',
//       contrastText: '#ffffff',
//     },
//     background: {
//       default: '#f0f4f8',
//       paper: '#ffffff',
//     },
//     text: {
//       primary: '#263238',
//       secondary: '#546e7a',
//     },
//   },
//   typography: {
//     fontFamily: "'Poppins', 'Roboto', sans-serif",
//     h4: { fontWeight: 600 },
//     h5: { fontWeight: 500 },
//     button: {
//       textTransform: 'none',
//       fontWeight: 500,
//     },
//   },
//   shape: { borderRadius: 12 },
// });

// export default theme;
// src/theme.ts
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#00796b', // Teal (used for Start, Save)
      light: '#48a999',
      dark: '#004c40',
      contrastText: '#fff',
    },
    secondary: {
      main: '#ff7043', // Orange (used for Delete, Highlight)
      light: '#ffa270',
      dark: '#c63f17',
      contrastText: '#fff',
    },
    background: {
      default: '#f4f7f6',
      paper: '#ffffff',
    },
    text: {
      primary: '#263238',
      secondary: '#546e7a',
    },
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: "'Poppins', 'Roboto', sans-serif",
    h4: { fontWeight: 600 },
    h5: { fontWeight: 500 },
    button: { textTransform: 'none', fontWeight: 500 },
  },
});

export default theme;
