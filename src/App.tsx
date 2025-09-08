import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import URLShortener from './components/URLShortener';
import URLStats from './components/URLStats';
import { useAuth } from './hooks/useAuth';
import { AppBar, Toolbar, Typography, Button } from '@mui/material';

function App() {
  const { token, loadToken } = useAuth();

  React.useEffect(() => {
    loadToken();
  }, []);

  if (!token) {
    return <div>Please authenticate to continue (implement login UI as needed)</div>;
  }

  return (
    <Router>
      <AppBar position="static">
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              Affordmed URL Shortener
            </Typography>
            <Button color="inherit" component={Link} to="/">
              Shorten URL
            </Button>
            <Button color="inherit" component={Link} to="/stats">
              Stats
            </Button>
          </Toolbar>
      </AppBar>

      <Routes>
        <Route path="/" element={<URLShortener token={token} />} />
        <Route path="/stats" element={<URLStats token={token} />} />
      </Routes>
    </Router>
  );
}

export default App;
