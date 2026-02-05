import React from 'react';
import { CircularProgress, Box, Typography } from '@mui/material';

const Loading = () => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '80vh', // Screen ke beech mein dikhane ke liye
        width: '100%',
        gap: 2
      }}
    >
      {/* 1. Spinner */}
      <CircularProgress size={60} thickness={4} />

      {/* 2. Loading Text (Jo aapne manga tha) */}
      <Typography 
        variant="h5" 
        sx={{ 
          color: '#1976d2', 
          fontWeight: 'bold',
          animation: 'pulse 1.5s infinite' // Chota sa effect taaki boring na lage
        }}
      >
        The page is loading...
      </Typography>

      {/* Animation Style */}
      <style>
        {`
          @keyframes pulse {
            0% { opacity: 1; }
            50% { opacity: 0.5; }
            100% { opacity: 1; }
          }
        `}
      </style>
    </Box>
  );
};

export default Loading;