import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router';
import './styles/components.css';
import './styles/app.css';
import { router } from './router';
import { ThemeProvider } from './app/ThemeContext';
import { LayoutProvider } from './app/LayoutContext';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <LayoutProvider>
        <RouterProvider router={router} />
      </LayoutProvider>
    </ThemeProvider>
  </StrictMode>,
);
