import React, { useEffect, useState } from 'react';
import { Paper, Typography, TableContainer, Table, TableHead, TableBody, TableRow, TableCell } from '@mui/material';

interface ClickDetail {
  timestamp: string;
  source: string;
  geoLocation: string;
}

interface URLStat {
  shortUrl: string;
  originalUrl: string;
  creationDate: string;
  expiryDate: string;
  clickCount: number;
  clicks: ClickDetail[];
}

export default function URLStats({ token }: { token: string }) {
  const [stats, setStats] = useState<URLStat[]>([]);

  useEffect(() => {
    async function fetchStats() {
      try {
        const response = await fetch('http://20.244.56.144/evaluation-service/stats', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await response.json();
        setStats(data); // Adjust according to actual data structure
      } catch (error) {
        console.error('Failed to fetch stats', error);
      }
    }
    fetchStats();
  }, [token]);

  return (
    <Paper sx={{ margin: 4, padding: 3 }}>
      <Typography variant="h5" gutterBottom>
        URL Shortener Statistics
      </Typography>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Short URL</TableCell>
              <TableCell>Original URL</TableCell>
              <TableCell>Created</TableCell>
              <TableCell>Expiry</TableCell>
              <TableCell>Click Count</TableCell>
              <TableCell>Click Details (Timestamp / Source / Location)</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {stats.map((stat, idx) => (
              <TableRow key={idx}>
                <TableCell>
                  <a href={stat.shortUrl} target="_blank" rel="noreferrer">{stat.shortUrl}</a>
                </TableCell>
                <TableCell>{stat.originalUrl}</TableCell>
                <TableCell>{new Date(stat.creationDate).toLocaleString()}</TableCell>
                <TableCell>{new Date(stat.expiryDate).toLocaleString()}</TableCell>
                <TableCell>{stat.clickCount}</TableCell>
                <TableCell>
                  {stat.clicks.map((click, i) => (
                    <div key={i}>
                      {new Date(click.timestamp).toLocaleString()} / {click.source} / {click.geoLocation}
                    </div>
                  ))}
                </TableCell>
              </TableRow>
            ))}
            {stats.length === 0 && <TableRow><TableCell colSpan={6}>No data</TableCell></TableRow>}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
