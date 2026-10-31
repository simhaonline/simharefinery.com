import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { PRODUCTS } from '../data/productsData';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Products({ onOpenQuote, onOpenVerify }) {
  const { t, isRTL } = useLanguage();
  const [metalFilter, setMetalFilter] = useState('all');
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const matched = PRODUCTS.find(p => p.id === targetId);
      if (matched && metalFilter !== 'all' && matched.metal !== metalFilter) {
        setMetalFilter('all');
      }
    }
  }, [location.hash]);

  const filtered = PRODUCTS.filter(p => {
    if (metalFilter !== 'all' && p.metal !== metalFilter) return false;
    return true;
  });

  return (
    <div>
      
      {/* Editorial Header */}
      <section className="section-white" style={{ padding: '6rem 0 4rem' }}>
        <div className="container">
          <span className="eyebrow">{t('productsPage.eyebrow', 'Good Delivery Bullion Register')}</span>
          <h1 style={{ color: 'var(--corp-navy-primary)', marginBottom: '1.4rem' }}>
            {t('productsPage.title', 'Investment-Grade Cast & Minted Bullion')}
          </h1>
          <p className="lead" style={{ maxWidth: '720px' }}>
            {t('productsPage.lead', 'Cast ingots, traditional 10 tola TT bars, and precision-struck minted bars in tamper-evident security packaging conforming to international Good Delivery standards.')}
          </p>
        </div>
      </section>

      {/* Filter Strip */}
      <section style={{ background: '#FFFFFF', borderTop: '1px solid var(--corp-border)', borderBottom: '1px solid var(--corp-border)', padding: '1rem 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ display: 'flex', gap: '0.8rem' }}>
            {[
              { id: 'all', label: t('productsPage.allMetals', 'All Precious Metals') },
              { id: 'gold', label: t('productsPage.fineGold', 'Fine Gold (999.9)') },
              { id: 'silver', label: t('productsPage.fineSilver', 'Fine Silver (999.0)') }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setMetalFilter(tab.id)}
                style={{
                  padding: '0.45rem 1rem',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  color: metalFilter === tab.id ? 'var(--corp-navy-primary)' : 'var(--corp-text-muted)',
                  cursor: 'pointer',
                  background: 'none',
                  border: 'none',
                  borderBottom: `2px solid ${metalFilter === tab.id ? 'var(--corp-navy-primary)' : 'transparent'}`
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div style={{ fontSize: '0.82rem', color: 'var(--corp-text-muted)' }}>
            {t('productsPage.showing', 'Showing')} {filtered.length} {t('productsPage.commodities', 'Good Delivery Commodities')}
          </div>
        </div>
      </section>

      {/* Bullion Product Rows (Clean Editorial Format) */}
      <section className="section section-warm">
        <div className="container">
          
          <div style={{ borderTop: '1px solid var(--corp-border)' }}>
            {filtered.map(product => (
              <div
                key={product.id}
                id={product.id}
                className="product-grid-row"
              >
                {/* Title & Metal */}
                <div>
                  <span className="eyebrow" style={{ color: 'var(--corp-text-muted)', marginBottom: '0.2rem' }}>
                    {t(`type.${product.type}`, product.type.toUpperCase())} &bull; {t(`metal.${product.metal}`, product.metal.toUpperCase())}
                  </span>
                  <h3 style={{ fontSize: '1.6rem', color: 'var(--corp-navy-primary)', margin: '0.2rem 0 0.5rem' }}>
                    {t(`products.${product.id}.name`, product.name)}
                  </h3>
                  <p style={{ fontSize: '0.88rem', margin: 0, lineHeight: 1.6 }}>
                    {t(`products.${product.id}.desc`, product.description)}
                  </p>
                </div>

                {/* Specs */}
                <div>
                  <table className="spec-table">
                    <tbody>
                      <tr>
                        <td>{t('productsPage.certifiedFineness', 'Certified Fineness')}</td>
                        <td style={{ color: 'var(--corp-navy-primary)', fontWeight: 700 }}>{product.purity} {t('home.fineLabel', 'Fine')}</td>
                      </tr>
                      <tr>
                        <td>{t('productsPage.nominalMass', 'Nominal Mass')}</td>
                        <td>{product.weight}</td>
                      </tr>
                      <tr>
                        <td>{t('productsPage.dimensions', 'Dimensions')}</td>
                        <td>{product.dimensions}</td>
                      </tr>
                      <tr>
                        <td>{t('productsPage.securityHallmark', 'Security Hallmark')}</td>
                        <td>{t(`products.${product.id}.security`, product.security)}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* Actions */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', alignItems: isRTL ? 'flex-start' : 'flex-end' }}>
                  <Link
                    to="/contact"
                    className="btn btn-primary btn-sm"
                    style={{ width: '100%', textAlign: 'center' }}
                  >
                    <span>{t('requestQuote', 'Request Allocation')}</span>
                  </Link>

                  <button
                    onClick={onOpenVerify}
                    style={{
                      fontSize: '0.78rem',
                      color: 'var(--corp-text-muted)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    <ShieldCheck size={13} style={{ color: '#15803D' }} />
                    <span>{t('verifyIngot', 'Verify Serial Number')}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
