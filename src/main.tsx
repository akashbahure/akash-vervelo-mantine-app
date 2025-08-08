// main.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { MantineProvider } from '@mantine/core';
import '@mantine/core/styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MantineProvider
        theme={{
          // colorScheme: 'light',
          primaryColor: 'indigo',
          fontFamily: 'Poppins, sans-serif',
          // radius: { sm: 4, md: 8, lg: 16 },
        }}
    >
      <App />
    </MantineProvider>
  </React.StrictMode>
);
