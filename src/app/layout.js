'use client';

import { AuthProvider } from '@/context/AuthContext';
import './globals.css';

import { CacheProvider } from '@emotion/react';
import { StyledEngineProvider } from '@mui/material/styles';
import createCache from '@emotion/cache';

// Emotion cache for MUI
const clientEmotionCache = createCache({
  key: 'css',
  prepend: true,
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>
        <CacheProvider value={clientEmotionCache}>
          <StyledEngineProvider injectFirst>
            <AuthProvider>
              {children}
            </AuthProvider>
          </StyledEngineProvider>
        </CacheProvider>
      </body>
    </html>
  );
}
