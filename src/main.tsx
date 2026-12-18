import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import ErrorBoundary from './components/ErrorBoundary.tsx';
import { AuthAndSiteProvider } from './context/AuthAndSiteContext.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <AuthAndSiteProvider>
      <App />
    </AuthAndSiteProvider>
  </ErrorBoundary>
);
