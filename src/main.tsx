import React from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import '@fontsource/cairo/400.css';
import '@fontsource/cairo/700.css';
import './index.css';
import App from './App';
import { I18nProvider } from './i18n';
import { AuthProvider } from './lib/auth';
import { ToastProvider } from './lib/toast';

const root = document.getElementById('root');
if (!root) throw new Error('Root element #root is missing.');

createRoot(root).render(
  <React.StrictMode>
    <I18nProvider>
      <AuthProvider>
        <ToastProvider>
          <App />
        </ToastProvider>
      </AuthProvider>
    </I18nProvider>
  </React.StrictMode>,
);
