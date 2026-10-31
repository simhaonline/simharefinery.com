import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import LiveTicker from './components/LiveTicker';
import Footer from './components/Footer';
const QuoteModal = React.lazy(() => import('./components/QuoteModal'));
const BarVerificationModal = React.lazy(() => import('./components/BarVerificationModal'));

// Pages
import Home from './pages/Home';
const About = React.lazy(() => import('./pages/About'));
const Services = React.lazy(() => import('./pages/Services'));
const Products = React.lazy(() => import('./pages/Products'));
const CalculatorPage = React.lazy(() => import('./pages/CalculatorPage'));
const VerifyPage = React.lazy(() => import('./pages/VerifyPage'));
const CompliancePage = React.lazy(() => import('./pages/CompliancePage'));
const ContactPage = React.lazy(() => import('./pages/ContactPage'));
const TeamPage = React.lazy(() => import('./pages/TeamPage'));
const ErpPortal = React.lazy(() => import('./pages/ErpPortal'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const id = hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 120);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const [currency, setCurrency] = useState('AED');
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const [quoteData, setQuoteData] = useState({});
  const [isVerifyOpen, setIsVerifyOpen] = useState(false);
  const [verifySerial, setVerifySerial] = useState('');

  const toggleCurrency = () => {
    setCurrency(prev => prev === 'AED' ? 'USD' : 'AED');
  };

  const handleOpenQuote = (data = {}) => {
    setQuoteData(data || {});
    setIsQuoteOpen(true);
  };

  const handleOpenVerify = (serial = '') => {
    setVerifySerial(typeof serial === 'string' ? serial : '');
    setIsVerifyOpen(true);
  };

  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-primary)' }}>
        
        {/* Real-time metals ticker at the top */}
        <LiveTicker currency={currency} onToggleCurrency={toggleCurrency} />

        {/* Global luxury navigation header */}
        <Navbar 
          onOpenQuote={() => handleOpenQuote()} 
          onOpenVerify={() => handleOpenVerify()} 
        />

        {/* Main Content View */}
        <main style={{ flex: 1 }}>
          <React.Suspense fallback={<div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }} />}>
            <Routes>
              <Route 
                path="/" 
                element={
                  <Home 
                    onOpenQuote={handleOpenQuote} 
                    onOpenVerify={handleOpenVerify} 
                  />
                } 
              />
              <Route 
                path="/about" 
                element={<About onOpenQuote={handleOpenQuote} />} 
              />
              <Route 
                path="/team" 
                element={<TeamPage onOpenQuote={handleOpenQuote} />} 
              />
              <Route 
                path="/leadership" 
                element={<TeamPage onOpenQuote={handleOpenQuote} />} 
              />
              <Route 
                path="/services" 
                element={<Services onOpenQuote={handleOpenQuote} />} 
              />
              <Route 
                path="/products" 
                element={
                  <Products 
                    onOpenQuote={handleOpenQuote} 
                    onOpenVerify={handleOpenVerify} 
                    currency={currency} 
                  />
                } 
              />
              <Route 
                path="/calculator" 
                element={<CalculatorPage onOpenQuote={handleOpenQuote} />} 
              />
              <Route 
                path="/verify" 
                element={<VerifyPage />} 
              />
              <Route 
                path="/compliance" 
                element={<CompliancePage />} 
              />
              <Route 
                path="/portal" 
                element={<ErpPortal />} 
              />
              <Route 
                path="/erp" 
                element={<ErpPortal />} 
              />
              <Route 
                path="/admin" 
                element={<ErpPortal />} 
              />
              <Route 
                path="/contact" 
                element={<ContactPage />} 
              />
              {/* Fallback route */}
              <Route 
                path="*" 
                element={
                  <Home 
                    onOpenQuote={handleOpenQuote} 
                    onOpenVerify={handleOpenVerify} 
                  />
                } 
              />
            </Routes>
          </React.Suspense>
        </main>

        {/* Global Footer */}
        <Footer 
          onOpenQuote={() => handleOpenQuote()} 
          onOpenVerify={() => handleOpenVerify()} 
        />

        {/* Global Modals */}
        {isQuoteOpen && (
          <React.Suspense fallback={null}>
            <QuoteModal 
              isOpen={isQuoteOpen} 
              onClose={() => setIsQuoteOpen(false)} 
              initialData={quoteData} 
            />
          </React.Suspense>
        )}

        {isVerifyOpen && (
          <React.Suspense fallback={null}>
            <BarVerificationModal 
              isOpen={isVerifyOpen} 
              onClose={() => setIsVerifyOpen(false)} 
              initialSerial={verifySerial} 
            />
          </React.Suspense>
        )}

      </div>
    </BrowserRouter>
  </LanguageProvider>
  );
}
