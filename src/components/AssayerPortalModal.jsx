import React, { useState } from 'react';
import { X, ShieldAlert, CheckCircle2, Lock, PlusCircle, FlaskConical, Award } from 'lucide-react';

export default function AssayerPortalModal({ isOpen, onClose, onBarRegistered }) {
  const [adminKey, setAdminKey] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState(null);
  const [newlyCreatedBar, setNewlyCreatedBar] = useState(null);

  const [formData, setFormData] = useState({
    serialNumber: '',
    productName: '',
    metal: 'Gold',
    nominalWeight: '',
    grossWeight: '',
    certifiedFineness: '',
    fineMetalWeight: '',
    meltDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    assayerId: '',
    chiefAssayer: '',
    meltBatchId: '',
    furnaceId: '',
    hallmarkMethod: ''
  });

  if (!isOpen) return null;

  const handleLogin = (e) => {
    e.preventDefault();
    if (adminKey.trim() === 'simha-vault-admin-2025') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Invalid Assayer Lab Security Key. Access restricted to authorized personnel.');
    }
  };

  const handleGenerateSerial = () => {
    const randomDigits = Math.floor(1000 + Math.random() * 9000);
    const suffix = formData.metal === 'Silver' ? 'AG' : 'AU';
    setFormData(prev => ({
      ...prev,
      serialNumber: `SR-${new Date().getFullYear()}-${randomDigits}-${suffix}`
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccessMessage(null);

    try {
      const response = await fetch('/api/v1/bars/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-key': adminKey.trim()
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to record bar in vault ledger.');
      }

      setSuccessMessage(data.message);
      setNewlyCreatedBar(data.data);
      if (onBarRegistered) {
        onBarRegistered(data.data);
      }
    } catch (err) {
      setAuthError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 3000,
      background: 'rgba(10, 17, 30, 0.85)',
      backdropFilter: 'blur(8px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.2rem',
      overflowY: 'auto'
    }}>
      <div style={{
        background: '#FFFFFF',
        borderRadius: '10px',
        maxWidth: '720px',
        width: '100%',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
        border: '1px solid var(--corp-border)',
        position: 'relative'
      }}>
        
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1.25rem 1.8rem',
          borderBottom: '1px solid var(--corp-border)',
          background: 'var(--corp-navy-primary)',
          color: '#FFFFFF'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FlaskConical size={22} color="var(--corp-gold-bright)" />
            <div>
              <h3 style={{ margin: 0, fontSize: '1.15rem', color: '#FFFFFF', fontWeight: 600 }}>
                Assayer Lab &amp; Vault Ledger Terminal
              </h3>
              <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>
                Simha ISO/IEC 17025 Certified Fire Assay Registration
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.12)',
              border: 'none',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#FFFFFF'
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Content Body */}
        <div style={{ padding: '1.8rem' }}>
          
          {!isAuthenticated ? (
            /* Authentication Screen */
            <form onSubmit={handleLogin} style={{ maxWidth: '420px', margin: '2rem auto', textAlign: 'center' }}>
              <div style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                background: 'rgba(15, 23, 42, 0.06)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.2rem'
              }}>
                <Lock size={26} color="var(--corp-navy-primary)" />
              </div>
              <h4 style={{ fontSize: '1.3rem', marginBottom: '0.5rem', color: 'var(--corp-navy-primary)' }}>
                Assayer Officer Access
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'var(--corp-text-muted)', marginBottom: '1.5rem', lineHeight: 1.5 }}>
                Enter the refinery laboratory cryptographic key to register newly poured ingots and official fire assay pin test records into the SQLite vault database.
              </p>

              {authError && (
                <div style={{
                  padding: '0.75rem',
                  background: '#FEF2F2',
                  border: '1px solid #FCA5A5',
                  color: '#991B1B',
                  borderRadius: '6px',
                  fontSize: '0.84rem',
                  marginBottom: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}>
                  <ShieldAlert size={16} />
                  {authError}
                </div>
              )}

              <input
                type="password"
                value={adminKey}
                onChange={(e) => setAdminKey(e.target.value)}
                placeholder="Enter Lab Admin Key (e.g. simha-vault-admin-2025)"
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  border: '1px solid var(--corp-border-strong)',
                  borderRadius: '6px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.95rem',
                  marginBottom: '1rem',
                  boxSizing: 'border-box'
                }}
              />

              <button
                type="submit"
                className="btn btn-navy"
                style={{ width: '100%', padding: '0.75rem', justifyContent: 'center' }}
              >
                Authenticate &amp; Open Terminal
              </button>
            </form>
          ) : successMessage ? (
            /* Success Feedback */
            <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
              <div style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: '#DCFCE7',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.2rem'
              }}>
                <CheckCircle2 size={36} color="#16A34A" />
              </div>
              <h4 style={{ fontSize: '1.4rem', color: 'var(--corp-navy-primary)', marginBottom: '0.5rem' }}>
                Ingot Successfully Registered!
              </h4>
              <p style={{ color: 'var(--corp-text-muted)', fontSize: '0.92rem', marginBottom: '1.5rem' }}>
                {successMessage}
              </p>

              <div style={{
                background: 'var(--corp-canvas-warm)',
                padding: '1.2rem',
                borderRadius: '8px',
                border: '1px solid var(--corp-border)',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.9rem',
                marginBottom: '1.5rem',
                textAlign: 'left'
              }}>
                <div><strong>Serial:</strong> {newlyCreatedBar?.serialNumber}</div>
                <div><strong>Product:</strong> {newlyCreatedBar?.productName}</div>
                <div><strong>Certified Fineness:</strong> {newlyCreatedBar?.certifiedFineness}</div>
                <div><strong>Gross Weight:</strong> {newlyCreatedBar?.grossWeight}</div>
                <div><strong>Batch ID:</strong> {newlyCreatedBar?.meltBatchId}</div>
              </div>

              <div style={{ display: 'flex', gap: '0.8rem', justifyContent: 'center' }}>
                <button
                  type="button"
                  onClick={() => {
                    setSuccessMessage(null);
                    setFormData({
                      serialNumber: '',
                      productName: '',
                      metal: 'Gold',
                      nominalWeight: '',
                      grossWeight: '',
                      certifiedFineness: '',
                      fineMetalWeight: '',
                      meltDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
                      assayerId: '',
                      chiefAssayer: '',
                      meltBatchId: '',
                      furnaceId: '',
                      hallmarkMethod: ''
                    });
                  }}
                  className="btn btn-outline"
                >
                  <PlusCircle size={14} /> Register Another Bar
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="btn btn-gold"
                >
                  <Award size={14} /> View Certificate Now
                </button>
              </div>
            </div>
          ) : (
            /* Bar Registration Form */
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              
              {authError && (
                <div style={{
                  padding: '0.75rem',
                  background: '#FEF2F2',
                  border: '1px solid #FCA5A5',
                  color: '#991B1B',
                  borderRadius: '6px',
                  fontSize: '0.84rem'
                }}>
                  {authError}
                </div>
              )}

              {/* Serial & Metal Type */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                    <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)' }}>
                      Ingot Serial Number *
                    </label>
                    <button
                      type="button"
                      onClick={handleGenerateSerial}
                      style={{ fontSize: '0.72rem', color: 'var(--corp-gold-primary)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}
                    >
                      Auto-Generate
                    </button>
                  </div>
                  <input
                    type="text"
                    required
                    value={formData.serialNumber}
                    onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value.toUpperCase() })}
                    placeholder="e.g. SR-2026-1049-AU"
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      border: '1px solid var(--corp-border-strong)',
                      borderRadius: '6px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.9rem',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.3rem' }}>
                    Precious Metal
                  </label>
                  <select
                    value={formData.metal}
                    onChange={(e) => setFormData({ ...formData, metal: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      border: '1px solid var(--corp-border-strong)',
                      borderRadius: '6px',
                      fontSize: '0.9rem',
                      boxSizing: 'border-box'
                    }}
                  >
                    <option value="Gold">Gold (Au)</option>
                    <option value="Silver">Silver (Ag)</option>
                    <option value="Platinum">Platinum (Pt)</option>
                    <option value="Palladium">Palladium (Pd)</option>
                  </select>
                </div>
              </div>

              {/* Product Name */}
              <div>
                <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.3rem' }}>
                  Product Title &amp; Specification
                </label>
                <input
                  type="text"
                  required
                  value={formData.productName}
                  onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                  placeholder="e.g. 1 Kilogram Cast Gold Bar (999.9)"
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.85rem',
                    border: '1px solid var(--corp-border-strong)',
                    borderRadius: '6px',
                    fontSize: '0.9rem',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              {/* Fineness & Weights */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.3rem' }}>
                    Certified Fineness (‰) *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.certifiedFineness}
                    onChange={(e) => setFormData({ ...formData, certifiedFineness: e.target.value })}
                    placeholder="e.g. 999.95 ‰"
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      border: '1px solid var(--corp-border-strong)',
                      borderRadius: '6px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.9rem',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.3rem' }}>
                    Gross Weight
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.grossWeight}
                    onChange={(e) => setFormData({ ...formData, grossWeight: e.target.value })}
                    placeholder="e.g. 1,000.10 g"
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      border: '1px solid var(--corp-border-strong)',
                      borderRadius: '6px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.9rem',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.3rem' }}>
                    Fine Metal Weight
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fineMetalWeight}
                    onChange={(e) => setFormData({ ...formData, fineMetalWeight: e.target.value })}
                    placeholder="e.g. 1,000.05 g (32.152 oz t)"
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      border: '1px solid var(--corp-border-strong)',
                      borderRadius: '6px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.9rem',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>
              </div>

              {/* Lab Assayer Credentials */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.3rem' }}>
                    Assayer Stamp ID
                  </label>
                  <input
                    type="text"
                    value={formData.assayerId}
                    onChange={(e) => setFormData({ ...formData, assayerId: e.target.value })}
                    placeholder="e.g. SR-QA-109"
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      border: '1px solid var(--corp-border-strong)',
                      borderRadius: '6px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.9rem',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.3rem' }}>
                    Melt Batch ID
                  </label>
                  <input
                    type="text"
                    value={formData.meltBatchId}
                    onChange={(e) => setFormData({ ...formData, meltBatchId: e.target.value })}
                    placeholder="e.g. BT-2026-412-A"
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      border: '1px solid var(--corp-border-strong)',
                      borderRadius: '6px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.9rem',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.3rem' }}>
                    Furnace Unit
                  </label>
                  <input
                    type="text"
                    value={formData.furnaceId}
                    onChange={(e) => setFormData({ ...formData, furnaceId: e.target.value })}
                    placeholder="e.g. Induction Unit 03 (Atmospheric Vacuum Shroud)"
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.85rem',
                      border: '1px solid var(--corp-border-strong)',
                      borderRadius: '6px',
                      fontSize: '0.9rem',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>
              </div>

              {/* Submit Buttons */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.8rem', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--corp-border)' }}>
                <button
                  type="button"
                  onClick={onClose}
                  className="btn btn-outline"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-navy"
                  style={{ minWidth: '170px', justifyContent: 'center' }}
                >
                  {submitting ? 'Registering...' : 'Sign & Record in Vault DB'}
                </button>
              </div>

            </form>
          )}

        </div>

      </div>
    </div>
  );
}
