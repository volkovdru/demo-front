import * as React from 'react';
import Box from '@mui/material/Box';

export function IndiaFlag() {
  return (
    <Box
      component="svg"
      sx={{
        width: 24,
        height: 24,
        borderRadius: '50%',
        bgcolor: '#FF9933',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <circle cx="12" cy="12" r="10" fill="#FF9933" />
      <circle cx="12" cy="12" r="8" fill="#FFFFFF" />
      <circle cx="12" cy="12" r="6" fill="#138808" />
      <circle cx="12" cy="12" r="2" fill="#000080" />
    </Box>
  );
}

export function UsaFlag() {
  return (
    <Box
      component="svg"
      sx={{
        width: 24,
        height: 24,
        borderRadius: '50%',
        bgcolor: '#B22234',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <rect width="24" height="24" fill="#B22234" />
      <rect width="24" height="12" fill="#FFFFFF" />
      <rect width="24" height="8" fill="#3C3B6E" />
    </Box>
  );
}

export function BrazilFlag() {
  return (
    <Box
      component="svg"
      sx={{
        width: 24,
        height: 24,
        borderRadius: '50%',
        bgcolor: '#009739',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <circle cx="12" cy="12" r="10" fill="#009739" />
      <path
        d="M 12 2 L 18 8 L 12 14 L 6 8 Z"
        fill="#FEDD00"
      />
      <circle cx="12" cy="12" r="4" fill="#002776" />
    </Box>
  );
}

export function GlobeFlag() {
  return (
    <Box
      component="svg"
      sx={{
        width: 24,
        height: 24,
        borderRadius: '50%',
        bgcolor: '#4A90E2',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <circle cx="12" cy="12" r="10" fill="#4A90E2" />
      <path
        d="M 2 12 Q 6 8 12 8 Q 18 8 22 12 Q 18 16 12 16 Q 6 16 2 12"
        fill="#FFFFFF"
        opacity="0.3"
      />
      <circle cx="12" cy="12" r="6" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.5" />
    </Box>
  );
}

export function SitemarkIcon() {
  return (
    <Box
      sx={{
        width: 40,
        height: 40,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Box
        component="svg"
        sx={{
          width: 40,
          height: 40,
          borderRadius: '8px',
          bgcolor: 'primary.main',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <rect width="40" height="40" rx="8" fill="currentColor" />
        <text
          x="20"
          y="26"
          textAnchor="middle"
          fill="white"
          fontSize="20"
          fontWeight="bold"
        >
          S
        </text>
      </Box>
    </Box>
  );
}

export function GoogleIcon() {
  return (
    <Box
      component="svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      sx={{ display: 'block' }}
    >
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </Box>
  );
}

export function FacebookIcon() {
  return (
    <Box
      component="svg"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      sx={{ display: 'block' }}
    >
      <path
        fill="#1877F2"
        d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
      />
    </Box>
  );
}

