import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { VERIFIED_BARS, SAMPLE_SERIALS } from '../data/verificationData';
import { ShieldCheck, ShieldAlert, Search, Printer, Camera, FlaskConical, Database, RefreshCw, CheckCircle2 } from 'lucide-react';
import QrCodeScannerModal from '../components/QrCodeScannerModal';
import AssayerPortalModal from '../components/AssayerPortalModal';
import { useLanguage } from '../context/LanguageContext';

export default function VerifyPage() {
  const { t, isRTL } = useLanguage();
  const [searchParams] = useSearchParams();
  const initialFromUrl = searchParams.get('serial') || '';

  const [serialQuery, setSerialQuery] = useState(initialFromUrl);
  const [result, setResult] = useState(null);
  const [hasSearched, setHasSearched] = useState(Boolean(initialFromUrl));
  const [isVerifying, setIsVerifying] = useState(false);
  const [apiSource, setApiSource] = useState('VAULT_DB'); // 'VAULT_DB' | 'LOCAL_CACHE'
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [isAssayerPortalOpen, setIsAssayerPortalOpen] = useState(false);
  const [vaultStats, setVaultStats] = useState(null);

  // Fetch backend vault stats on mount
  useEffect(() => {
    fetch('/api/v1/stats')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setVaultStats(data.data);
        }
      })
      .catch(() => {
        // Fallback silently if backend is launching
      });
  }, []);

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
          setApiSource('VAULT_DB');
          setIsVerifying(false);
          return;
        }
      }

      if (response.status === 404) {
        // Explicit 404 from backend ledger
        setResult(null);
        setApiSource('VAULT_DB');
        setIsVerifying(false);
        return;
      }

      throw new Error('Backend response error');
    } catch {
      // Graceful fallback to client verification data if API is temporarily unreachable
      const fallbackFound = VERIFIED_BARS.find(b => b.serialNumber.toUpperCase() === clean);
      setResult(fallbackFound || null);
      setApiSource('LOCAL_CACHE');
    } finally {
      setIsVerifying(false);
    }
  };

  // If URL contains ?serial=, execute verification on mount
  useEffect(() => {
    const urlSerial = searchParams.get('serial');
    if (urlSerial) {
      setSerialQuery(urlSerial);
      executeVerification(urlSerial);
    }
  }, [searchParams]);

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

  const handleBarRegistered = (newBar) => {
    if (newBar) {
      setSerialQuery(newBar.serialNumber);
      setResult(newBar);
      setHasSearched(true);
      setApiSource('VAULT_DB');
    }
  };

  const handlePrintCertificate = () => {
    window.print();
  };

  return (
    <div>
      
      {/* Corporate Header */}
      <section className="section-navy" style={{ padding: '3.8rem 0 3.2rem' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
            <span className="badge" style={{ background: 'rgba(255,255,255,0.12)', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.2)' }}>
              {t('verify.eyebrow', 'Bullion Authenticity & Assay Registry')}
            </span>

            {/* Live Database Status Indicator */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(15, 23, 42, 0.45)',
              border: '1px solid rgba(255,255,255,0.15)',
              padding: '0.35rem 0.8rem',
              borderRadius: '20px',
              fontSize: '0.75rem',
              fontFamily: 'var(--font-mono)',
              color: '#E2E8F0'
            }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22C55E', boxShadow: '0 0 8px #22C55E' }} />
              <span>{t('verify.ledgerActive', 'VAULT LEDGER API ACTIVE')}</span>
              {vaultStats && <span style={{ color: 'var(--corp-gold-bright)' }}>({vaultStats.barsCount} {t('verify.barsIndexed', 'Bars Indexed')})</span>}
            </div>
          </div>

          <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', color: '#FFFFFF', marginBottom: '0.8rem' }}>
            {t('verify.title', 'Bar Serial & Assay Certificate Verification')}
          </h1>
          <p style={{ fontSize: '1.05rem', color: '#CBD5E1', maxWidth: '720px', lineHeight: 1.65 }}>
            {t('verify.lead', 'Verify the certified fire assay fineness, nominal mass tolerances, and official vault ledger registry for any cast bar or minted CertiCard ingot issued by Simha Precious Metals.')}
          </p>
        </div>
      </section>

      {/* Main Verification Section */}
      <section className="section section-warm">
        <div className="container" style={{ maxWidth: '980px' }}>
          
          {/* Query Bar */}
          <div className="card" style={{ padding: '2rem', marginBottom: '2rem' }}>
            <form onSubmit={handleSearch} style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
                <label style={{ fontSize: '0.82rem', color: 'var(--corp-text-primary)', fontWeight: 600 }}>
                  {t('verify.searchPlaceholder', 'Enter Laser-Annealed Ingot Serial Number')}
                </label>
              </div>

              <div className="verify-search-bar">
                <input
                  type="text"
                  value={serialQuery}
                  onChange={(e) => setSerialQuery(e.target.value)}
                  placeholder="e.g. SR-2026-1049-AU"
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
                    textTransform: 'uppercase',
                    textAlign: isRTL ? 'right' : 'left'
                  }}
                />

                {/* QR Scanner Camera Button */}
                <button
                  type="button"
                  onClick={() => setIsScannerOpen(true)}
                  className="btn btn-outline"
                  title="Scan Ingot Blister Pack QR Code"
                  style={{ padding: '0.65rem 1rem', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  <Camera size={16} />
                  <span className="hide-mobile">{t('verify.scanQrBtn', 'Scan QR')}</span>
                </button>

                {/* Submit Verification Button */}
                <button
                  type="submit"
                  disabled={isVerifying}
                  className="btn btn-primary"
                  style={{ padding: '0.65rem 1.4rem' }}
                >
                  {isVerifying ? (
                    <>
                      <RefreshCw size={15} className="spin-animation" />
                      <span>{t('verify.checkingLedger', 'Checking Ledger...')}</span>
                    </>
                  ) : (
                    <>
                      <Search size={15} />
                      <span>{t('verify.verifyBtn', 'Verify Ingot')}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Sample serial buttons */}
              {SAMPLE_SERIALS.length > 0 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.4rem' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--corp-text-muted)' }}>{t('verify.quickTestSerials', 'Quick test serials:')}</span>
                  {SAMPLE_SERIALS.map(sample => (
                    <button
                      key={sample}
                      type="button"
                      onClick={() => handleSelectSample(sample)}
                      style={{
                        padding: '0.2rem 0.6rem',
                        borderRadius: '4px',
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
          </div>

          {/* Results Panel */}
          {hasSearched && result ? (
            <div className="card" style={{
              border: '2px solid var(--corp-navy-primary)',
              padding: '2.2rem',
              marginBottom: '2.5rem',
              background: '#FFFFFF'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--corp-border)', paddingBottom: '1.2rem', marginBottom: '1.4rem', flexWrap: 'wrap', gap: '0.8rem' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--corp-text-muted)', letterSpacing: '0.08em' }}>
                      {t('verify.isoAssayBadge', 'ISO/IEC 17025:2017 CERTIFIED FIRE ASSAY')}
                    </span>
                    <span style={{
                      fontSize: '0.68rem',
                      fontFamily: 'var(--font-mono)',
                      padding: '2px 6px',
                      borderRadius: '3px',
                      background: apiSource === 'VAULT_DB' ? '#DCFCE7' : '#FEF3C7',
                      color: apiSource === 'VAULT_DB' ? '#166534' : '#92400E',
                      fontWeight: 600
                    }}>
                      {apiSource === 'VAULT_DB' ? t('verify.liveLedger', 'LIVE VAULT LEDGER') : t('verify.cachedRecord', 'CACHED RECORD')}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <ShieldCheck size={22} style={{ color: '#15803D' }} />
                    <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--corp-text-primary)' }}>
                      {t('verify.genuineBadge', 'GENUINE SIMHA REFINERY GOOD DELIVERY INGOT')}
                    </span>
                  </div>
                </div>

                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 700, color: 'var(--corp-navy-primary)', background: 'var(--corp-canvas-warm)', padding: '0.4rem 0.9rem', borderRadius: '4px', border: '1px solid var(--corp-border)' }}>
                  REGISTRY: {result.serialNumber}
                </div>
              </div>

              {/* Data Specifications Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '1rem', marginBottom: '1.6rem' }}>
                <div style={{ background: 'var(--corp-canvas-warm)', padding: '0.9rem 1.1rem', borderRadius: '6px', border: '1px solid var(--corp-border)' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase' }}>{t('verify.productClassification', 'PRODUCT CLASSIFICATION')}</span>
                  <div style={{ fontSize: '0.92rem', fontWeight: 700, color: 'var(--corp-text-primary)', marginTop: '3px' }}>{result.productName}</div>
                </div>

                <div style={{ background: 'var(--corp-canvas-warm)', padding: '0.9rem 1.1rem', borderRadius: '6px', border: '1px solid var(--corp-border)' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase' }}>{t('verify.cupellationFineness', 'CUPELLATION ASSAY FINENESS')}</span>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', fontWeight: 800, color: 'var(--corp-navy-primary)', marginTop: '2px' }}>
                    {result.certifiedFineness}
                  </div>
                </div>

                <div style={{ background: 'var(--corp-canvas-warm)', padding: '0.9rem 1.1rem', borderRadius: '6px', border: '1px solid var(--corp-border)' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase' }}>{t('verify.fineMetalMass', 'FINE METAL MASS')}</span>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.95rem', fontWeight: 700, color: 'var(--corp-text-primary)', marginTop: '3px' }}>
                    {result.fineGoldWeight || result.fineMetalWeight}
                  </div>
                </div>

                <div style={{ background: 'var(--corp-canvas-warm)', padding: '0.9rem 1.1rem', borderRadius: '6px', border: '1px solid var(--corp-border)' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase' }}>{t('verify.grossMassTolerance', 'GROSS MASS TOLERANCE')}</span>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.95rem', fontWeight: 700, color: 'var(--corp-text-primary)', marginTop: '3px' }}>
                    {result.grossWeight}
                  </div>
                </div>

                <div style={{ background: 'var(--corp-canvas-warm)', padding: '0.9rem 1.1rem', borderRadius: '6px', border: '1px solid var(--corp-border)' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase' }}>{t('verify.meltDateBatch', 'MELT DATE & BATCH ID')}</span>
                  <div style={{ fontSize: '0.85rem', color: 'var(--corp-text-secondary)', marginTop: '3px', fontFamily: 'var(--font-mono)' }}>
                    {result.meltDate} ({result.meltBatchId})
                  </div>
                </div>

                <div style={{ background: 'var(--corp-canvas-warm)', padding: '0.9rem 1.1rem', borderRadius: '6px', border: '1px solid var(--corp-border)' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase' }}>{t('verify.chiefMetallurgist', 'CHIEF METALLURGIST')}</span>
                  <div style={{ fontSize: '0.85rem', color: 'var(--corp-text-primary)', marginTop: '3px', fontWeight: 600 }}>
                    {result.chiefAssayer} ({result.assayerId})
                  </div>
                </div>

                <div style={{ background: 'var(--corp-canvas-warm)', padding: '0.9rem 1.1rem', borderRadius: '6px', border: '1px solid var(--corp-border)' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase' }}>{t('verify.furnaceCastLine', 'FURNACE & CAST LINE')}</span>
                  <div style={{ fontSize: '0.85rem', color: 'var(--corp-text-secondary)', marginTop: '3px' }}>
                    {result.furnaceId}
                  </div>
                </div>

                <div style={{ background: 'var(--corp-canvas-warm)', padding: '0.9rem 1.1rem', borderRadius: '6px', border: '1px solid var(--corp-border)' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase' }}>{t('verify.hallmarkMethod', 'HALLMARK METHOD')}</span>
                  <div style={{ fontSize: '0.85rem', color: 'var(--corp-text-secondary)', marginTop: '3px' }}>
                    {result.hallmarkMethod}
                  </div>
                </div>
              </div>

              {/* Custody trail */}
              {result.custodyChain && result.custodyChain.length > 0 && (
                <div style={{ borderTop: '1px solid var(--corp-border)', paddingTop: '1.2rem', marginBottom: '1.4rem' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--corp-text-muted)', letterSpacing: '0.08em', display: 'block', marginBottom: '0.8rem', fontWeight: 600 }}>
                    {t('verify.custodialAuditTrail', 'CUSTODIAL AUDIT TRAIL')}
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.82rem' }}>
                    {result.custodyChain.map((step, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                        <span style={{ color: '#15803D', fontWeight: 700 }}>✓</span>
                        <div>
                          <strong style={{ color: 'var(--corp-text-primary)' }}>{step.event || step.event_title}</strong> &bull; <span style={{ color: 'var(--corp-text-muted)' }}>{step.date || step.event_date}</span>
                          <div style={{ color: 'var(--corp-text-muted)', fontSize: '0.75rem' }}>{step.location}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action */}
              <div style={{ borderTop: '1px solid var(--corp-border)', paddingTop: '1.2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.8rem' }}>
                <span style={{ fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--corp-text-muted)' }}>
                  {t('verify.vaultLedgerHash', 'VAULT LEDGER HASH')}: {result.registryTraceabilityHash || result.registry_hash}
                </span>
                <button
                  onClick={handlePrintCertificate}
                  className="btn btn-secondary btn-sm"
                >
                  <Printer size={14} />
                  <span>{t('verify.printCertificate', 'Print Assay Certificate PDF')}</span>
                </button>
              </div>
            </div>
          ) : hasSearched ? (
            <div style={{
              background: '#FEF2F2',
              border: '1px solid #FECACA',
              borderRadius: '6px',
              padding: '2.5rem',
              textAlign: 'center',
              marginBottom: '2.5rem'
            }}>
              <ShieldAlert size={42} style={{ color: '#DC2626', margin: '0 auto 0.8rem' }} />
              <h4 style={{ color: '#991B1B', fontSize: '1.25rem', marginBottom: '0.4rem' }}>
                {t('verify.notFoundTitle', 'Serial Registration Record Not Found')}
              </h4>
              <p style={{ fontSize: '0.88rem', color: '#7F1D1D', maxWidth: '520px', margin: '0 auto 1.2rem', lineHeight: 1.6 }}>
                Serial "{serialQuery}" {t('verify.notFoundDesc', 'does not match any registered Simha Good Delivery ingot in the central vault database. If you purchased this bar from an authorized dealer, contact our compliance inspection desk for physical spectroscopic re-assay.')}
              </p>
            </div>
          ) : null}

          {/* Physical Security Guide */}
          <div>
            <div className="section-header" style={{ marginBottom: '1.4rem' }}>
              <span className="section-label">{t('verify.antiCounterfeitLabel', 'Anti-Counterfeit Protection')}</span>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--corp-text-primary)', margin: '0.4rem 0' }}>
                {t('verify.securityArchTitle', 'Physical Bullion Security Architecture')}
              </h3>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.2rem' }}>
              {[
                {
                  title: t('verify.securityFeature1Title', 'Deep Laser Micro-Annealing'),
                  desc: t('verify.securityFeature1Desc', 'Ingots receive 180-micron laser-annealed typography that permanently changes surface optical properties without mass loss.')
                },
                {
                  title: t('verify.securityFeature2Title', 'Tamper-Evident CertiCard Blister'),
                  desc: t('verify.securityFeature2Desc', 'Minted bars are sealed with cryptographic micro-fibers. Any physical tampering causes irreversible delamination patterns.')
                },
                {
                  title: t('verify.securityFeature3Title', 'Diffractive Optical Micro-Reliefs'),
                  desc: t('verify.securityFeature3Desc', 'Reversed fields feature precision light-interference micro-reliefs shifting under polarized angle inspection.')
                }
              ].map((item, idx) => (
                <div key={idx} className="card" style={{ padding: '1.5rem' }}>
                  <h4 style={{ color: 'var(--corp-navy-primary)', fontSize: '1.05rem', marginBottom: '0.5rem' }}>{item.title}</h4>
                  <p style={{ fontSize: '0.84rem', color: 'var(--corp-text-secondary)', lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Camera QR Code Scanner Modal */}
      <QrCodeScannerModal
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        onScanSuccess={handleQrDetected}
      />

      {/* Assayer Lab Registration Modal */}
      <AssayerPortalModal
        isOpen={isAssayerPortalOpen}
        onClose={() => setIsAssayerPortalOpen(false)}
        onBarRegistered={handleBarRegistered}
      />

    </div>
  );
}
