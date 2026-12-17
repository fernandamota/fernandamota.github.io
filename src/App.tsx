import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Portfolio from './components/Portfolio';
import RouteMetadata from './components/RouteMetadata';

const ContractForm = lazy(() => import('./components/ContractForm'));
const ClientForm = lazy(() => import('./components/ClientForm'));
const loadingForm = <p className="container py-4" role="status">Carregando formulário…</p>;

function App() {
  useEffect(() => {
    const prefersDarkMode = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.setAttribute('data-bs-theme', prefersDarkMode ? 'dark' : 'light');

    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      document.documentElement.setAttribute('data-bs-theme', e.matches ? 'dark' : 'light');
    });
  }, []);

  return (
    <Router basename="/">
      <RouteMetadata />
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/gerar-contrato" element={<Suspense fallback={loadingForm}><ContractForm /></Suspense>} />
        <Route path="/client-contact" element={<Suspense fallback={loadingForm}><ClientForm /></Suspense>} />
      </Routes>
    </Router>
  );
}

export default App;