import React, { useState } from 'react';
import { MOCK_CLIENT_BATCHES } from '../data/portalData';
import { Lock, Clock, ShieldCheck, Download, ArrowRight, UserCheck } from 'lucide-react';

export default function PortalPage({ onOpenQuote }) {
  const [selectedBatchId, setSelectedBatchId] = useState(MOCK_CLIENT_BATCHES[0]?.batchId || '');
  const [activeTab, setActiveTab] = useState('batches');

  const activeBatch = MOCK_CLIENT_BATCHES.find(b => b.batchId === selectedBatchId) || MOCK_CLIENT_BATCHES[0] || null;

  const stages = [
    'Intake & Custody',
    'Homogenization Melt',
    'Fire Assay Testing',
    'Chemical Refining',
    'Ingot Casting',
    'Vault Ready'
  ];

  return (
    <div>
      
      {/* Corporate Header */}
      <section className="section-navy" style={{ padding: '3.8rem 0 3.2rem' }}>
        <div className="container">
          <span className="badge" style={{ background: 'rgba(255,255,255,0.12)', color: '#FFFFFF', border: '1px solid rgba(255,255,255,0.2)', marginBottom: '1rem' }}>
            Institutional Client Clearing
          </span>
          <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', color: '#FFFFFF', marginBottom: '0.8rem' }}>
            Consignment Progress Tracker &amp; Depository Vault
          </h1>
          <p style={{ fontSize: '1.05rem', color: '#CBD5E1', maxWidth: '720px', lineHeight: 1.65 }}>
            Real-time metallurgical progress tracking, fire assay certificates, and custody chain manifests for registered wholesale clearing partners.
          </p>
        </div>
      </section>

      {/* Main Dashboard */}
      <section className="section section-warm">
        <div className="container">
          
          {/* Navigation Tabs */}
          <div style={{ display: 'flex', gap: '0.6rem', borderBottom: '1px solid var(--corp-border)', paddingBottom: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
            {[
              { id: 'batches', label: 'Active Refining Consignments' },
              { id: 'kyc', label: 'Institutional KYC Onboarding' },
              { id: 'vault', label: 'Depository Vault Receipts' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '0.55rem 1.1rem',
                  borderRadius: '4px',
                  border: activeTab === tab.id ? '2px solid var(--corp-navy-primary)' : '1px solid var(--corp-border)',
                  background: activeTab === tab.id ? 'var(--corp-navy-primary)' : '#FFFFFF',
                  color: activeTab === tab.id ? '#FFFFFF' : 'var(--corp-text-secondary)',
                  fontWeight: 600,
                  fontSize: '0.82rem',
                  cursor: 'pointer'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeTab === 'batches' && (
            MOCK_CLIENT_BATCHES.length === 0 || !activeBatch ? (
              <div className="card" style={{ padding: '3.5rem 2rem', textAlign: 'center', maxWidth: '750px', margin: '0 auto' }}>
                <Clock size={44} color="var(--corp-gold-primary)" style={{ margin: '0 auto 1.2rem' }} />
                <h3 style={{ color: 'var(--corp-navy-primary)', fontSize: '1.4rem', marginBottom: '0.6rem' }}>
                  No Active Consignments Registered
                </h3>
                <p style={{ color: 'var(--corp-text-secondary)', maxWidth: '540px', margin: '0 auto 1.8rem', fontSize: '0.9rem', lineHeight: 1.6 }}>
                  There are currently no active refining batches logged in the clearing registry. When a precious metals consignment is received at our facility, live metallurgical batch progress and assays will be tracked here in real time.
                </p>
                <button onClick={onOpenQuote} className="btn btn-navy btn-sm" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <span>Book Consignment Intake</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
              
              {/* Batch Selector List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--corp-text-muted)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>
                  Select Consignment Lot
                </span>

                {MOCK_CLIENT_BATCHES.map(b => {
                  const isSelected = b.batchId === activeBatch.batchId;
                  return (
                    <button
                      key={b.batchId}
                      onClick={() => setSelectedBatchId(b.batchId)}
                      style={{
                        padding: '1.2rem',
                        borderRadius: '6px',
                        border: isSelected ? '2px solid var(--corp-navy-primary)' : '1px solid var(--corp-border)',
                        background: '#FFFFFF',
                        cursor: 'pointer',
                        textAlign: 'left',
                        boxShadow: isSelected ? 'var(--shadow-card)' : 'none',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                        <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--corp-navy-primary)', fontSize: '0.9rem' }}>
                          {b.batchId}
                        </span>
                        <span className={`badge ${b.status === 'Completed' ? 'badge-green' : 'badge-navy'}`} style={{ fontSize: '0.68rem' }}>
                          {b.status}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.2rem' }}>
                        {b.clientName}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--corp-text-muted)' }}>
                        {b.materialType.split('(')[0]} &bull; {b.grossWeightReceived}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Batch Detailed Dossier */}
              <div className="card" style={{ padding: '2.2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--corp-border)', paddingBottom: '1.2rem', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '0.8rem' }}>
                  <div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--corp-text-muted)', letterSpacing: '0.08em' }}>
                      CONSIGNMENT DOSSIER
                    </span>
                    <h2 style={{ fontSize: '1.6rem', color: 'var(--corp-text-primary)', margin: '4px 0' }}>{activeBatch.batchId}</h2>
                    <div style={{ fontSize: '0.88rem', color: 'var(--corp-text-secondary)' }}>{activeBatch.clientName}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.72rem', color: 'var(--corp-text-muted)', fontFamily: 'var(--font-mono)' }}>CURRENT STAGE</div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', fontWeight: 700, color: '#15803D' }}>
                      {activeBatch.stageLabel}
                    </div>
                  </div>
                </div>

                {/* 6-Stage Progress Stepper */}
                <div style={{ marginBottom: '2rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', fontSize: '0.75rem', color: 'var(--corp-text-muted)' }}>
                    <span>Stage {activeBatch.currentStage} of 6</span>
                    <span>Target Completion: {activeBatch.estimatedCompletion}</span>
                  </div>

                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(6, 1fr)',
                    gap: '4px',
                    background: 'var(--corp-canvas-elevated)',
                    padding: '3px',
                    borderRadius: '4px',
                    border: '1px solid var(--corp-border)'
                  }}>
                    {stages.map((stg, i) => {
                      const isComplete = i + 1 < activeBatch.currentStage;
                      const isCurrent = i + 1 === activeBatch.currentStage;

                      return (
                        <div
                          key={i}
                          style={{
                            height: '8px',
                            borderRadius: '2px',
                            background: isComplete ? '#15803D' : isCurrent ? 'var(--corp-navy-primary)' : '#CBD5E1'
                          }}
                          title={`Stage ${i+1}: ${stg}`}
                        />
                      );
                    })}
                  </div>
                </div>

                {/* Technical Ledger */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '0.8rem', marginBottom: '1.6rem' }}>
                  <div style={{ background: 'var(--corp-canvas-warm)', padding: '0.9rem 1.1rem', borderRadius: '4px', border: '1px solid var(--corp-border)' }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase' }}>GROSS INTAKE MASS</span>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.95rem', fontWeight: 700, color: 'var(--corp-text-primary)', marginTop: '2px' }}>
                      {activeBatch.grossWeightReceived}
                    </div>
                  </div>

                  <div style={{ background: 'var(--corp-canvas-warm)', padding: '0.9rem 1.1rem', borderRadius: '4px', border: '1px solid var(--corp-border)' }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase' }}>ASSAYED FINENESS</span>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', fontWeight: 700, color: 'var(--corp-navy-primary)', marginTop: '2px' }}>
                      {activeBatch.assayedFineness}
                    </div>
                  </div>

                  <div style={{ background: 'var(--corp-canvas-warm)', padding: '0.9rem 1.1rem', borderRadius: '4px', border: '1px solid var(--corp-border)' }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase' }}>FINE REFINED METAL</span>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.95rem', fontWeight: 700, color: '#15803D', marginTop: '2px' }}>
                      {activeBatch.calculatedFineGold}
                    </div>
                  </div>

                  <div style={{ background: 'var(--corp-canvas-warm)', padding: '0.9rem 1.1rem', borderRadius: '4px', border: '1px solid var(--corp-border)' }}>
                    <span style={{ fontSize: '0.7rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase' }}>TARGET OUTPUT</span>
                    <div style={{ fontSize: '0.82rem', color: 'var(--corp-text-secondary)', fontWeight: 600, marginTop: '2px' }}>
                      {activeBatch.targetDelivery}
                    </div>
                  </div>
                </div>

                {/* Audit Event Timeline */}
                <div style={{ marginBottom: '1.6rem' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', marginBottom: '0.6rem', fontWeight: 600 }}>
                    Custodial Logs
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.8rem' }}>
                    {activeBatch.logs.map((log, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                        <Clock size={13} style={{ color: 'var(--corp-navy-primary)', flexShrink: 0, marginTop: '2px' }} />
                        <div>
                          <span style={{ color: 'var(--corp-text-muted)', fontFamily: 'var(--font-mono)' }}>[{log.time}]</span>{' '}
                          <span style={{ color: 'var(--corp-text-secondary)' }}>{log.event}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Action */}
                <div style={{ borderTop: '1px solid var(--corp-border)', paddingTop: '1.4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.8rem' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--corp-text-muted)', fontFamily: 'var(--font-mono)' }}>
                    DESTINATION: {activeBatch.vaultDestination}
                  </span>
                  <button
                    onClick={() => alert(`Downloading signed Assay Certificate for ${activeBatch.batchId}...`)}
                    className="btn btn-secondary btn-sm"
                  >
                    <Download size={13} />
                    <span>Download Assay Certificate PDF</span>
                  </button>
                </div>

              </div>

            </div>
            )
          )}

          {activeTab === 'kyc' && (
            <div className="card" style={{ maxWidth: '800px', margin: '0 auto', padding: '2.5rem' }}>
              <div style={{ textAlign: 'center', marginBottom: '1.8rem' }}>
                <UserCheck size={38} style={{ color: 'var(--corp-navy-primary)', margin: '0 auto 0.6rem' }} />
                <h3 style={{ fontSize: '1.6rem', color: 'var(--corp-text-primary)', margin: 0 }}>Institutional Account Onboarding</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--corp-text-muted)', margin: '4px 0 0' }}>
                  Statutory corporate documentation requirements under UAE AML/CFT Federal Laws.
                </p>
              </div>

              <div style={{ background: 'var(--corp-canvas-warm)', border: '1px solid var(--corp-border)', padding: '1.4rem', borderRadius: '6px', marginBottom: '1.8rem' }}>
                <ul style={{ fontSize: '0.85rem', color: 'var(--corp-text-secondary)', lineHeight: 2, listStyle: 'none', padding: 0 }}>
                  <li>&bull; 1. Commercial Trade License / Certificate of Incorporation (UAE / Free Zone / Foreign)</li>
                  <li>&bull; 2. Memorandum &amp; Articles of Association (MOA / AOA)</li>
                  <li>&bull; 3. Ultimate Beneficial Ownership (UBO &gt; 10%) Passport &amp; Emirates ID verification</li>
                  <li>&bull; 4. Corporate AML/CFT Compliance Policy &amp; Supply Chain Traceability Dossier</li>
                  <li>&bull; 5. Audited Financial Statements &amp; Bank Reference Letter for prior fiscal year</li>
                </ul>
              </div>

              <button onClick={onOpenQuote} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                <span>Initiate Onboarding with Compliance Officer</span>
                <ArrowRight size={14} />
              </button>
            </div>
          )}

          {activeTab === 'vault' && (
            <div className="card" style={{ maxWidth: '800px', margin: '0 auto', padding: '2.5rem', textAlign: 'center' }}>
              <ShieldCheck size={42} style={{ color: '#15803D', margin: '0 auto 0.8rem' }} />
              <h3 style={{ fontSize: '1.5rem', color: 'var(--corp-text-primary)', marginBottom: '0.5rem' }}>
                Depository Vault Receipts &amp; Physical Allocations
              </h3>
              <p style={{ color: 'var(--corp-text-secondary)', fontSize: '0.9rem', lineHeight: 1.65, marginBottom: '1.8rem' }}>
                All physical bullion refined by Simha can be transferred directly to allocated depository accounts at Brink's Global Services, Transguard, or designated central vaults with full negotiable warehouse receipts.
              </p>
              <button onClick={onOpenQuote} className="btn btn-secondary">
                <span>Request Vault Transfer Manifest</span>
              </button>
            </div>
          )}

        </div>
      </section>

    </div>
  );
}
