import { Button, Container } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import DeleteIcon from '@mui/icons-material/Delete';
import Header from './components/Header';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import './App.css';
import FeaturedPost from './components/FeaturedPost';

function App() {
  const darkTheme = createTheme({
    palette: {
      mode: 'dark',
    },
  });

  return (
    <ThemeProvider theme={darkTheme}>
      <Container maxWidth="sm">
        <Header />
        <FeaturedPost />
      </Container>
    </ThemeProvider>
  );
}

export default App;
