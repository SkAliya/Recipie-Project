import { Provider } from 'react-redux';
import { store } from './app/store';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import RecipesPage from './pages/recipes';
import CreatePage from './pages/createRecipe';
import CookPage from './pages/cooking';
import {MiniPlayer} from './components/progressBar';
import { CssBaseline, Container, ThemeProvider } from '@mui/material';
import theme from './theme';
// import { createTheme } from '@mui/material/styles';


// const theme = createTheme({
//   palette: {
//     primary: { main: '#009688' }, // teal
//     secondary: { main: '#ff7043' }, // orange
//     background: { default: '#f5f5f5' },
//   },
//   shape: { borderRadius: 12 },
// });

function App() {
  return (

 <Provider store={store}>
 <ThemeProvider theme={theme}>
    <CssBaseline />
      <BrowserRouter>
        <Container sx={{ mt: 4 }}>
          <Routes>
            <Route path="/" element={<Navigate to="/recipes" />} />
            <Route path="/recipes" element={<RecipesPage />} />
            <Route path="/create" element={<CreatePage />} />
            <Route path="/cook/:id" element={<CookPage />} />
          </Routes>
        </Container>
        <MiniPlayer />
      </BrowserRouter>
    </ThemeProvider>
</Provider>
  );
}

export default App;
