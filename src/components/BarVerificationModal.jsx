import React, { useState, useEffect } from 'react';
import { VERIFIED_BARS, SAMPLE_SERIALS } from '../data/verificationData';
import { useLanguage } from '../context/LanguageContext';
import { ShieldCheck, ShieldAlert, X, Search, Printer, Camera, RefreshCw } from 'lucide-react';
import QrCodeScannerModal from './QrCodeScannerModal';

export default function BarVerificationModal({ isOpen, onClose, initialSerial = '' }) {
  const [serialQuery, setSerialQuery] = useState(initialSerial || '');
  const [result, setResult] = useState(null);
  const [hasSearched, setHasSearched] = useState(Boolean(initialSerial));
  const [isVerifying, setIsVerifying] = useState(false);
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const { t, isRTL } = useLanguage();

  const executeVerification = async (serialToSearch) => {
    const clean = (serialToSearch || serialQuery).trim().toUpperCase();
    if (!clean) return;

    setIsVerifying(true);
    setHasSearched(true);

    try {
      const response = await fetch(`/api/v1/verify/${encodeURIComponent(clean)}`);
      if (response.ok) {
        const json = await response.json();
        if (json.success && json.data) {
          setResult(json.data);
          setIsVerifying(false);
          return;
        }
      }

      if (response.status === 404) {
        setResult(null);
        setIsVerifying(false);
        return;
      }

      throw new Error('Fallback');
    } catch {
      const fallbackFound = VERIFIED_BARS.find(b => b.serialNumber.toUpperCase() === clean);
      setResult(fallbackFound || null);
    } finally {
      setIsVerifying(false);
    }
  };

  useEffect(() => {
    if (initialSerial && isOpen) {
      setSerialQuery(initialSerial);
      executeVerification(initialSerial);
    }
  }, [initialSerial, isOpen]);

  if (!isOpen) return null;


  const handleSearch = (e) => {
    e?.preventDefault();
    executeVerification(serialQuery);
  };

  const handleSelectSample = (sample) => {
    setSerialQuery(sample);
    executeVerification(sample);
  };

  const handleQrDetected = (scannedSerial) => {
    setSerialQuery(scannedSerial);
    executeVerification(scannedSerial);
  };

  return (
    <>
      <div style={{
        position: 'fixed',
        inset: 0,
        zIndex: 2000,
        background: 'rgba(15, 23, 42, 0.7)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
        overflowY: 'auto'
      }}>
        <div className="verify-modal-dialog">
          
          {/* Close Button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '1.2rem',
              right: '1.2rem',
              background: 'var(--corp-canvas-elevated)',
              border: '1px solid var(--corp-border)',
              borderRadius: '4px',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--corp-text-secondary)',
              cursor: 'pointer'
            }}
            aria-label="Close modal"
          >
            <X size={16} />
          </button>

          {/* Header */}
          <div style={{ marginBottom: '1.8rem', borderBottom: '1px solid var(--corp-border)', paddingBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.4rem' }}>
              <span className="badge badge-navy">
                {t('isoBadge')}
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--corp-text-muted)' }}>
                CENTRAL VAULT LEDGER PROTOCOL
              </span>
            </div>
            <h2 style={{ fontSize: '1.6rem', color: 'var(--corp-text-primary)', margin: 0 }}>
              {t('verify.modalTitle')}
            </h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--corp-text-muted)', margin: '4px 0 0' }}>
              {t('verify.lead')}
            </p>
          </div>

          {/* Search Input */}
          <form onSubmit={handleSearch} style={{ marginBottom: '1rem' }}>
            <div className="verify-search-bar">
              <input
                type="text"
                value={serialQuery}
                onChange={(e) => setSerialQuery(e.target.value)}
                placeholder={t('verify.searchPlaceholder')}
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--corp-text-primary)',
                  padding: '0.65rem 0.8rem',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '1rem',
                  fontWeight: 700,
                  outline: 'none',
                  textTransform: 'uppercase'
                }}
              />

              <button
                type="button"
                onClick={() => setIsScannerOpen(true)}
                className="btn btn-outline"
                title="Scan QR Code"
                style={{ padding: '0.65rem 0.9rem', display: 'inline-flex', alignItems: 'center', gap: '5px' }}
              >
                <Camera size={15} />
                <span>{t('verify.scanQrBtn')}</span>
              </button>

              <button
                type="submit"
                disabled={isVerifying}
                className="btn btn-primary"
                style={{ padding: '0.65rem 1.4rem' }}
              >
                {isVerifying ? (
                  <>
                    <RefreshCw size={15} className="spin-animation" />
                    <span>Verifying...</span>
                  </>
                ) : (
                  <>
                    <Search size={15} />
                    <span>{t('verify.verifyBtn')}</span>
                  </>
                )}
              </button>
            </div>

            {/* Sample quick buttons */}
            {SAMPLE_SERIALS.length > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--corp-text-muted)' }}>Sample:</span>
                {SAMPLE_SERIALS.map(sample => (
                  <button
                    key={sample}
                    type="button"
                    onClick={() => handleSelectSample(sample)}
                    style={{
                      padding: '0.2rem 0.6rem',
                      borderRadius: '3px',
                      border: '1px solid var(--corp-border)',
                      background: serialQuery === sample ? 'var(--corp-navy-primary)' : 'var(--corp-canvas-warm)',
                      color: serialQuery === sample ? '#FFFFFF' : 'var(--corp-text-secondary)',
                      fontSize: '0.72rem',
                      fontFamily: 'var(--font-mono)',
                      cursor: 'pointer'
                    }}
                  >
                    {sample}
                  </button>
                ))}
              </div>
            )}
          </form>

          {/* Verification Result */}
          {hasSearched && result ? (
            <div style={{
              background: '#FFFFFF',
              border: '2px solid var(--corp-navy-primary)',
              borderRadius: '6px',
              padding: '1.8rem',
              marginTop: '1.2rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--corp-border)', paddingBottom: '1rem', marginBottom: '1.2rem', flexWrap: 'wrap', gap: '0.8rem' }}>
                <div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--corp-text-muted)' }}>
                    ISO 17025 ACCREDITED ANALYSIS
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '3px' }}>
                    <ShieldCheck size={18} style={{ color: '#15803D' }} />
                    <span style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--corp-text-primary)' }}>
                      {t('verify.genuineBadge')}
                    </span>
                  </div>
                </div>

                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.85rem', fontWeight: 700, color: 'var(--corp-navy-primary)', background: 'var(--corp-canvas-warm)', padding: '0.35rem 0.8rem', borderRadius: '4px', border: '1px solid var(--corp-border)' }}>
                  {t('verify.serialNumber')}: {result.serialNumber}
                </div>
              </div>

              {/* Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.8rem', marginBottom: '1.2rem' }}>
                <div style={{ background: 'var(--corp-canvas-warm)', padding: '0.8rem 1rem', borderRadius: '4px', border: '1px solid var(--corp-border)' }}>
                  <span style={{ fontSize: '0.68rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase' }}>{t('verify.productName')}</span>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--corp-text-primary)', marginTop: '2px' }}>{result.productName}</div>
                </div>

                <div style={{ background: 'var(--corp-canvas-warm)', padding: '0.8rem 1rem', borderRadius: '4px', border: '1px solid var(--corp-border)' }}>
                  <span style={{ fontSize: '0.68rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase' }}>{t('verify.certifiedFineness')}</span>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.2rem', fontWeight: 800, color: 'var(--corp-navy-primary)', marginTop: '2px' }}>
                    {result.certifiedFineness}
                  </div>
                </div>

                <div style={{ background: 'var(--corp-canvas-warm)', padding: '0.8rem 1rem', borderRadius: '4px', border: '1px solid var(--corp-border)' }}>
                  <span style={{ fontSize: '0.68rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase' }}>{t('verify.fineMetalWeight')}</span>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.95rem', fontWeight: 700, color: 'var(--corp-text-primary)', marginTop: '2px' }}>
                    {result.fineGoldWeight || result.fineMetalWeight}
                  </div>
                </div>

                <div style={{ background: 'var(--corp-canvas-warm)', padding: '0.8rem 1rem', borderRadius: '4px', border: '1px solid var(--corp-border)' }}>
                  <span style={{ fontSize: '0.68rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase' }}>{t('verify.meltDate')}</span>
                  <div style={{ fontSize: '0.82rem', color: 'var(--corp-text-secondary)', marginTop: '2px', fontFamily: 'var(--font-mono)' }}>
                    {result.meltDate}
                  </div>
                </div>
              </div>

              {/* Custody Chain */}
              {result.custodyChain && result.custodyChain.length > 0 && (
                <div style={{ borderTop: '1px solid var(--corp-border)', paddingTop: '1rem', marginBottom: '1.2rem' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase', display: 'block', marginBottom: '0.6rem', fontWeight: 600 }}>
                    Custodial Ledger History
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.8rem' }}>
                    {result.custodyChain.map((step, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                        <span style={{ color: '#15803D', fontWeight: 700 }}>✓</span>
                        <div>
                          <strong style={{ color: 'var(--corp-text-primary)' }}>{step.event || step.event_title}</strong> &bull; <span style={{ color: 'var(--corp-text-muted)' }}>{step.date || step.event_date}</span>
                          <div style={{ color: 'var(--corp-text-muted)', fontSize: '0.72rem' }}>{step.location}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action */}
              <div style={{ borderTop: '1px solid var(--corp-border)', paddingTop: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.8rem' }}>
                <span style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--corp-text-muted)' }}>
                  VAULT LEDGER: {result.registryTraceabilityHash || result.registry_hash}
                </span>
                <button
                  onClick={() => window.print()}
                  className="btn btn-secondary btn-sm"
                >
                  <Printer size={13} />
                  <span>Print Certificate</span>
                </button>
              </div>
            </div>
          ) : hasSearched ? (
            <div style={{
              background: '#FEF2F2',
              border: '1px solid #FECACA',
              borderRadius: '6px',
              padding: '2rem',
              textAlign: 'center',
              marginTop: '1.2rem'
            }}>
              <ShieldAlert size={36} style={{ color: '#DC2626', margin: '0 auto 0.6rem' }} />
              <h4 style={{ color: '#991B1B', fontSize: '1.15rem', marginBottom: '0.3rem' }}>
                Serial Record Not Located
              </h4>
              <p style={{ fontSize: '0.84rem', color: '#7F1D1D', margin: 0 }}>
                Serial "{serialQuery}" does not match an issued Simha Good Delivery bar in our vault registry. Contact our compliance inspection desk for manual verification.
              </p>
            </div>
          ) : null}

        </div>
      </div>

      <QrCodeScannerModal
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        onScanSuccess={handleQrDetected}
      />
    </>
  );
}
