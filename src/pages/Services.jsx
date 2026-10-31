import React from 'react';
import { Link } from 'react-router-dom';
import { SERVICES } from '../data/servicesData';
import { ArrowRight, Check, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Services({ onOpenQuote }) {
  const { t, isRTL } = useLanguage();

  return (
    <div>
      
      {/* Editorial Header */}
      <section className="section-white" style={{ padding: '6rem 0 4rem' }}>
        <div className="container">
          <span className="eyebrow">{t('servicesPage.eyebrow', 'Refinery Operations & Laboratories')}</span>
          <h1 style={{ color: 'var(--corp-navy-primary)', marginBottom: '1.4rem' }}>
            {t('servicesPage.title', 'Metallurgical Refining & Analytical Testing')}
          </h1>
          <p className="lead" style={{ maxWidth: '720px' }}>
            {t('servicesPage.lead', 'Operating industrial hydrometallurgical refining circuits, ISO/IEC 17025 accredited analytical fire assay laboratories, and precious metal casting in Dubai.')}
          </p>
        </div>
      </section>

      {/* Editorial Divisions — Alternating Left / Right Rows */}
      <section className="section section-warm">
        <div className="container">
          
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {SERVICES.map((s, idx) => {
              const isReversed = idx % 2 === 1; // Alternating layout: Even = Specs Right, Odd = Specs Left

              return (
                <div
                  key={s.id}
                  id={s.id}
                  className={`service-row ${isReversed ? 'reversed' : ''}`}
                >
                  
                  {/* Narrative Block */}
                  <div className="service-narrative">
                    <span className="eyebrow" style={{ color: 'var(--corp-text-muted)' }}>
                      0{idx + 1} &bull; {t(`services.${s.id}.category`, s.category)}
                    </span>
                    <h2 style={{ fontSize: '2.2rem', margin: '0.4rem 0 1rem', color: 'var(--corp-navy-primary)' }}>
                      {t(`services.${s.id}.title`, s.title)}
                    </h2>
                    <p style={{ marginBottom: '1.4rem', lineHeight: 1.75, fontSize: '1rem', color: 'var(--corp-text-secondary)' }}>
                      {t(`services.${s.id}.desc`, s.fullDesc)}
                    </p>

                    {/* Key Technical Highlights */}
                    {s.features && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.8rem' }}>
                        {s.features.map((feat, fIdx) => (
                          <div key={fIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.86rem', color: 'var(--corp-text-secondary)' }}>
                            <span style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              width: '18px',
                              height: '18px',
                              borderRadius: '50%',
                              background: 'rgba(22, 163, 74, 0.12)',
                              color: '#16A34A',
                              flexShrink: 0,
                              marginTop: '2px'
                            }}>
                              <Check size={11} strokeWidth={3} />
                            </span>
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    )}

                    <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center', flexWrap: 'wrap' }}>
                      <Link
                        to="/contact"
                        className="btn btn-secondary btn-sm"
                      >
                        <span>{t('requestQuote', 'Request Tolling Terms')}</span>
                        <ArrowRight size={13} className={isRTL ? 'rtl-flip' : ''} />
                      </Link>
                      <Link
                        to="/calculator"
                        style={{
                          fontSize: '0.82rem',
                          color: 'var(--corp-navy-primary)',
                          fontWeight: 600,
                          padding: '0.4rem 0.6rem'
                        }}
                      >
                        {t('servicesPage.calculateYield', 'Calculate Yield →')}
                      </Link>
                    </div>
                  </div>

                  {/* Operational Specifications Card */}
                  <div
                    className="service-specs"
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid var(--corp-border)',
                      borderRadius: '8px',
                      padding: '2.2rem',
                      boxShadow: '0 4px 20px rgba(12, 30, 54, 0.05)',
                      position: 'relative'
                    }}
                  >
                    
                    {/* Card Header with Live Circuit Badge */}
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '1.2rem',
                      borderBottom: '1px solid var(--corp-border-subtle)',
                      paddingBottom: '0.9rem'
                    }}>
                      <h4 style={{ margin: 0, color: 'var(--corp-navy-primary)', fontSize: '1.05rem', fontWeight: 700 }}>
                        {t('servicesPage.opSpecs', 'Operational Specifications')}
                      </h4>
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        fontSize: '0.68rem',
                        fontFamily: 'var(--font-mono)',
                        background: 'rgba(22, 163, 74, 0.08)',
                        color: '#15803D',
                        padding: '2px 8px',
                        borderRadius: '12px',
                        fontWeight: 700
                      }}>
                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#16A34A' }} />
                        {t('servicesPage.circuitActive', 'CIRCUIT ACTIVE')}
                      </span>
                    </div>

                    {/* Spec Table */}
                    <table className="spec-table">
                      <tbody>
                        <tr>
                          <td>{t('servicesPage.outputPurity', 'Output Purity')}</td>
                          <td style={{ color: 'var(--corp-navy-primary)', fontWeight: 700 }}>{s.outputPurity}</td>
                        </tr>
                        <tr>
                          <td>{t('servicesPage.turnaroundSla', 'Turnaround SLA')}</td>
                          <td>{s.turnaround}</td>
                        </tr>
                        <tr>
                          <td>{t('servicesPage.weeklyThroughput', 'Weekly Throughput')}</td>
                          <td>{s.capacity}</td>
                        </tr>
                        <tr>
                          <td>{t('servicesPage.minConsignment', 'Minimum Consignment')}</td>
                          <td>{s.minLotSize}</td>
                        </tr>
                      </tbody>
                    </table>

                    {/* Accepted Input Feeds */}
                    <div style={{ marginTop: '1.4rem' }}>
                      <div style={{ fontSize: '0.72rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem', fontWeight: 600 }}>
                        {t('servicesPage.acceptedInputFeeds', 'Accepted Input Feeds')}
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                        {s.inputsAccepted.map((inp, i) => (
                          <span
                            key={i}
                            style={{
                              fontSize: '0.76rem',
                              color: 'var(--corp-text-secondary)',
                              background: 'var(--corp-canvas-elevated)',
                              padding: '0.25rem 0.6rem',
                              borderRadius: '4px',
                              border: '1px solid var(--corp-border)'
                            }}
                          >
                            {inp}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Deliverables */}
                    {s.deliverables && (
                      <div style={{ marginTop: '1.2rem', paddingTop: '1rem', borderTop: '1px solid var(--corp-border-subtle)' }}>
                        <div style={{ fontSize: '0.72rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.4rem', fontWeight: 600 }}>
                          {t('servicesPage.goodDeliveryOutputs', 'Good Delivery Outputs')}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--corp-navy-primary)', fontWeight: 600 }}>
                          {s.deliverables.join(' • ')}
                        </div>
                      </div>
                    )}

                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Direct Contact CTA */}
      <section className="section-navy" style={{ padding: '5rem 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem' }}>
          <div>
            <h2 style={{ fontSize: '2.2rem', color: '#FFFFFF', marginBottom: '0.5rem' }}>
              Have a Doré or Scrap Consignment?
            </h2>
            <p className="lead" style={{ color: '#CBD5E1', maxWidth: '620px', margin: 0 }}>
              Speak with our Dubai bullion dealing desk to receive live tolling schedules and arrange armored vehicular intake.
            </p>
          </div>
          <Link to="/contact" className="btn btn-white">
            <span>Institutional Inquiries</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>

    </div>
  );
}
