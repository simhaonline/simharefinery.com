import React from 'react';
import ScrapCalculator from '../components/ScrapCalculator';
import { KARAT_FACTORS } from '../data/metalsData';
import { ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function CalculatorPage({ onOpenQuote }) {
  const { t, isRTL } = useLanguage();

  return (
    <div>
      {/* Editorial Header */}
      <section className="section-white" style={{ padding: '6rem 0 4rem' }}>
        <div className="container">
          <span className="eyebrow">{t('calc.eyebrow', 'Commercial Settlement Calculator')}</span>
          <h1 style={{ color: 'var(--corp-navy-primary)', marginBottom: '1.4rem' }}>
            {t('calc.title', 'Doré & Scrap Settlement Valuation')}
          </h1>
          <p className="lead" style={{ maxWidth: '720px' }}>
            {t('calc.lead', 'Direct interbank calculations for unrefined doré bars, jewelry scrap, and bullion lots based on official Dubai Gold Souq fixing rates and transparent tolling schedules.')}
          </p>
        </div>
      </section>

      {/* Calculator View */}
      <section className="section section-warm">
        <div className="container" style={{ maxWidth: '1040px' }}>
          
          <div className="calculator-wrapper-card">
            <ScrapCalculator onBookIntake={onOpenQuote} />
          </div>

          {/* Regional Standard Reference Table */}
          <div style={{ marginTop: '4.5rem' }}>
            <div style={{ marginBottom: '1.8rem' }}>
              <span className="eyebrow">{t('calc.tableEyebrow', 'Metallurgical Reference')}</span>
              <h2 style={{ fontSize: '2rem', color: 'var(--corp-navy-primary)', margin: '0.3rem 0' }}>
                {t('calc.tableTitle', 'Middle East & International Karat Purity Standards')}
              </h2>
              <p style={{ fontSize: '0.92rem', color: 'var(--corp-text-secondary)', maxWidth: '680px' }}>
                {t('calc.tableDesc', 'All scrap consignments entering the Simha facility undergo double-cupellation fire assay testing to determine fine gold content to ±0.01 parts per thousand accuracy.')}
              </p>
            </div>

            <div className="table-responsive" style={{ background: '#FFFFFF', border: '1px solid var(--corp-border)', borderRadius: '4px' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                <thead>
                  <tr style={{ background: 'var(--corp-canvas-elevated)', borderBottom: '1px solid var(--corp-border)' }}>
                    <th style={{ padding: '1rem 1.4rem', textAlign: isRTL ? 'right' : 'left', fontWeight: 600, color: 'var(--corp-navy-primary)' }}>{t('calc.colStandard', 'Standard')}</th>
                    <th style={{ padding: '1rem 1.4rem', textAlign: isRTL ? 'right' : 'left', fontWeight: 600, color: 'var(--corp-navy-primary)' }}>{t('calc.colFineness', 'Fineness')}</th>
                    <th style={{ padding: '1rem 1.4rem', textAlign: isRTL ? 'right' : 'left', fontWeight: 600, color: 'var(--corp-navy-primary)' }}>{t('calc.colRatio', 'Fine Gold Ratio')}</th>
                    <th style={{ padding: '1rem 1.4rem', textAlign: isRTL ? 'right' : 'left', fontWeight: 600, color: 'var(--corp-navy-primary)' }}>{t('calc.colApplication', 'Regional Market Application')}</th>
                  </tr>
                </thead>
                <tbody>
                  {KARAT_FACTORS.map((k) => (
                    <tr key={k.karat} style={{ borderBottom: '1px solid var(--corp-border)' }}>
                      <td style={{ padding: '1rem 1.4rem', fontWeight: 600, color: 'var(--corp-navy-primary)', textAlign: isRTL ? 'right' : 'left' }}>{k.karat} Karat</td>
                      <td style={{ padding: '1rem 1.4rem', fontFamily: 'var(--font-mono)', textAlign: isRTL ? 'right' : 'left' }}>
                        {(k.factor * 1000).toFixed(1)}‰
                      </td>
                      <td style={{ padding: '1rem 1.4rem', fontFamily: 'var(--font-mono)', textAlign: isRTL ? 'right' : 'left' }}>{(k.factor * 100).toFixed(2)}%</td>
                      <td style={{ padding: '1rem 1.4rem', color: 'var(--corp-text-secondary)', textAlign: isRTL ? 'right' : 'left' }}>{k.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Witness Melt Privilege Notice */}
            <div style={{
              marginTop: '2rem',
              padding: '1.5rem',
              borderLeft: isRTL ? 'none' : '3px solid var(--corp-navy-primary)',
              borderRight: isRTL ? '3px solid var(--corp-navy-primary)' : 'none',
              background: 'var(--corp-canvas-warm)'
            }}>
              <div style={{ fontSize: '0.88rem', color: 'var(--corp-text-secondary)', lineHeight: 1.7 }}>
                <strong style={{ color: 'var(--corp-navy-primary)' }}>{t('calc.witnessTitle', 'Official Witness Melt Privilege:')} </strong>
                {t('calc.witnessDesc', 'Clients delivering consignments exceeding 5.0 kg have the standard privilege under Dubai precious metals guidelines to attend and witness the induction melting and pin-tube sampling in our observation gallery or via secure HD camera stream.')}
              </div>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
}
