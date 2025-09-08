import React, { useState } from 'react';
import {
  Paper,
  Typography,
  TextField,
  Button,
  Snackbar,
  Alert,
  Box,
} from '@mui/material';
import { logEvent } from '../middleware/logger';

interface UrlInput {
  url: string;
  validity?: string;
  shortcode?: string;
}

interface ShortenedUrl {
  shortUrl: string;
  originalUrl: string;
  expiry: string;
}

export default function URLShortener({ token }: { token: string }) {
  const [inputs, setInputs] = useState<UrlInput[]>([{ url: '', validity: '', shortcode: '' }]);
  const [results, setResults] = useState<ShortenedUrl[]>([]);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [openError, setOpenError] = useState(false);

  const maxUrls = 5;

  const handleChange = (index: number, field: keyof UrlInput, value: string) => {
    const newInputs = [...inputs];
    newInputs[index][field] = value;
    setInputs(newInputs);
  };

  const addInput = () => {
    if (inputs.length < maxUrls) {
      setInputs([...inputs, { url: '', validity: '', shortcode: '' }]);
    }
  };

  const validateInputs = (): boolean => {
    for (const input of inputs) {
      if (!input.url.trim()) {
        setErrorMsg('URL cannot be empty');
        setOpenError(true);
        return false;
      }
      try {
        new URL(input.url);
      } catch {
        setErrorMsg(`Invalid URL: ${input.url}`);
        setOpenError(true);
        return false;
      }
      if (input.validity && !/^\d+$/.test(input.validity)) {
        setErrorMsg('Validity must be a positive integer (minutes)');
        setOpenError(true);
        return false;
      }
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validateInputs()) return;
    try {
      const apiUrl = 'http://20.244.56.144/evaluation-service/shorten-url'; // Update on actual endpoint
      const response = await Promise.all(
        inputs.map(async (input) => {
          const res = await fetch(apiUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              url: input.url,
              validity: input.validity ? Number(input.validity) : undefined,
              shortcode: input.shortcode || undefined,
            }),
          });
          if (!res.ok) {
            const errorText = await res.text();
            throw new Error(`API Error: ${errorText}`);
          }
          return res.json();
        }),
      );
      setResults(response);
    } catch (error: any) {
      setErrorMsg(error.message || 'Failed to shorten URLs');
      setOpenError(true);
      await logEvent('frontend', 'error', 'component', `Shorten URL error: ${error}`, token);
    }
  };

  return (
    <Paper sx={{ margin: 4, padding: 3 }}>
      <Typography variant="h5" gutterBottom>
        URL Shortener
      </Typography>

      {inputs.map((input, idx) => (
        <Box
          key={idx}
          sx={{
            display: 'flex',
            gap: 2,
            flexWrap: 'wrap',
            marginBottom: 2,
          }}
        >
          <TextField
            label="Original URL"
            sx={{ flexGrow: 2, minWidth: 300 }}
            value={input.url}
            onChange={(e) => handleChange(idx, 'url', e.target.value)}
            required
          />
          <TextField
            label="Validity (minutes)"
            type="number"
            sx={{ width: 150, minWidth: 150 }}
            value={input.validity}
            onChange={(e) => handleChange(idx, 'validity', e.target.value)}
            inputProps={{ min: 0 }}
          />
          <TextField
            label="Preferred Shortcode"
            sx={{ width: 150, minWidth: 150 }}
            value={input.shortcode}
            onChange={(e) => handleChange(idx, 'shortcode', e.target.value)}
          />
        </Box>
      ))}

      {inputs.length < maxUrls && (
        <Button variant="outlined" onClick={addInput}>
          Add Another URL
        </Button>
      )}
      <Button variant="contained" onClick={handleSubmit} sx={{ marginLeft: 2 }}>
        Shorten URLs
      </Button>

      {results.length > 0 && (
        <Paper sx={{ marginTop: 4, padding: 2 }}>
          <Typography variant="h6">Shortened URLs</Typography>
          {results.map((res, i) => (
            <Typography key={i}>
              Original: {res.originalUrl} — Shortened:{' '}
              <a href={res.shortUrl} target="_blank" rel="noreferrer">
                {res.shortUrl}
              </a>{' '}
              — Expires at: {res.expiry}
            </Typography>
          ))}
        </Paper>
      )}

      <Snackbar
        open={openError}
        autoHideDuration={6000}
        onClose={() => setOpenError(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="error" onClose={() => setOpenError(false)}>
          {errorMsg}
        </Alert>
      </Snackbar>
    </Paper>
  );
}
