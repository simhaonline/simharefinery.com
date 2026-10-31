import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { X, Send, ShieldCheck, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';

const COUNTRY_CODES = [
  { name: 'United Arab Emirates', code: '+971', flag: '🇦🇪' },
  { name: 'India', code: '+91', flag: '🇮🇳' },
  { name: 'Saudi Arabia', code: '+966', flag: '🇸🇦' },
  { name: 'United Kingdom', code: '+44', flag: '🇬🇧' },
  { name: 'United States', code: '+1', flag: '🇺🇸' },
  { name: 'Switzerland', code: '+41', flag: '🇨🇭' },
  { name: 'Singapore', code: '+65', flag: '🇸🇬' },
  { name: 'Hong Kong', code: '+852', flag: '🇭🇰' },
  { name: 'Qatar', code: '+974', flag: '🇶🇦' },
  { name: 'Kuwait', code: '+965', flag: '🇰🇼' },
  { name: 'Bahrain', code: '+973', flag: '🇧🇭' },
  { name: 'Oman', code: '+968', flag: '🇴🇲' },
  { name: 'Turkey', code: '+90', flag: '🇹🇷' },
  { name: 'Egypt', code: '+20', flag: '🇪🇬' },
  { name: 'Germany', code: '+49', flag: '🇩🇪' },
  { name: 'Belgium', code: '+32', flag: '🇧🇪' },
  { name: 'France', code: '+33', flag: '🇫🇷' },
  { name: 'Italy', code: '+39', flag: '🇮🇹' },
  { name: 'Canada', code: '+1', flag: '🇨🇦' },
  { name: 'Australia', code: '+61', flag: '🇦🇺' },
  { name: 'South Africa', code: '+27', flag: '🇿🇦' },
  { name: 'Ghana', code: '+233', flag: '🇬🇭' },
  { name: 'Kenya', code: '+254', flag: '🇰🇪' },
  { name: 'Nigeria', code: '+234', flag: '🇳🇬' },
  { name: 'Tanzania', code: '+255', flag: '🇹🇿' },
  { name: 'Japan', code: '+81', flag: '🇯🇵' },
  { name: 'China', code: '+86', flag: '🇨🇳' },
  { name: 'Pakistan', code: '+92', flag: '🇵🇰' }
];

export default function QuoteModal({ isOpen, onClose, initialData = {} }) {
  const { t, isRTL } = useLanguage();
  const [countryCode, setCountryCode] = useState('+971');
  const [formData, setFormData] = useState({
    entityName: '',
    jurisdiction: 'Dubai Free Zone / Mainland',
    representative: '',
    corporateEmail: '',
    phone: '',
    operationType: initialData.service || 'Industrial Gold Refining 999.9',
    consignmentWeight: initialData.weight ? `${initialData.weight} grams` : '',
    clearingDepository: 'Deira Gold Souk Vault & Airlock',
    specifications: initialData.estimatedValue ? `Pre-Calculated Estimate: ${initialData.estimatedValue}` : ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [consignmentRef, setConsignmentRef] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    setIsSubmitting(true);

    try {
      const fullPhone = `${countryCode} ${formData.phone}`.trim();
      const payload = {
        name: formData.representative || formData.entityName || 'Commercial Client',
        company: formData.entityName,
        email: formData.corporateEmail,
        phone: fullPhone,
        countryCode,
        department: 'Commercial Tolling & Minting',
        operationType: formData.operationType,
        consignmentWeight: formData.consignmentWeight,
        clearingDepository: formData.clearingDepository,
        message: `[Jurisdiction: ${formData.jurisdiction}] ${formData.specifications}`.trim(),
        source: 'COMMERCIAL_QUOTE'
      };

      const res = await fetch('/api/v1/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to register quotation requisition.');
      }

      setConsignmentRef(data.referenceCode);
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message || 'Error transmitting requisition to dealing desk.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setSubmitError('');
    onClose();
  };

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 2100,
      background: 'rgba(15, 23, 42, 0.65)',
      backdropFilter: 'blur(6px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1.5rem',
      overflowY: 'auto'
    }}>
      <div className="quote-modal-dialog">
        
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
          aria-label="Close quote modal"
        >
          <X size={16} />
        </button>

        {!submitted ? (
          <div>
            <div style={{ marginBottom: '1.6rem', borderBottom: '1px solid var(--corp-border)', paddingBottom: '1rem' }}>
              <span className="badge badge-navy" style={{ marginBottom: '0.4rem' }}>
                {t('isoBadge')}
              </span>
              <h2 style={{ fontSize: '1.6rem', color: 'var(--corp-text-primary)', margin: '4px 0 0' }}>
                {t('contact.title')}
              </h2>
              <p style={{ fontSize: '0.84rem', color: 'var(--corp-text-muted)', margin: '4px 0 0' }}>
                {t('contact.lead')}
              </p>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              
              <div className="form-two-col">
                <div className="form-group">
                  <label>{t('contact.company')}</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Gulf Bullion Trading LLC"
                    value={formData.entityName}
                    onChange={(e) => setFormData({ ...formData, entityName: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>{t('quoteModal.jurisdiction', 'Licensing Jurisdiction')}</label>
                  <select
                    value={formData.jurisdiction}
                    onChange={(e) => setFormData({ ...formData, jurisdiction: e.target.value })}
                  >
                    <option>Dubai Free Zone / Mainland</option>
                    <option>Dubai Economy &amp; Tourism (DED Mainland)</option>
                    <option>DAFZA Freezone</option>
                    <option>International Mining Enterprise</option>
                  </select>
                </div>
              </div>

              <div className="form-two-col">
                <div className="form-group">
                  <label>{t('quoteModal.representative', 'Authorized Representative')} *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alexander Vance"
                    value={formData.representative}
                    onChange={(e) => setFormData({ ...formData, representative: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label>{t('quoteModal.corporateEmail', 'Corporate Email')} *</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. alexander@meridian-bullion.com"
                    value={formData.corporateEmail}
                    onChange={(e) => setFormData({ ...formData, corporateEmail: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-two-col">
                <div className="form-group">
                  <label>{t('quoteModal.directPhone', 'Telephone / WhatsApp')} *</label>
                  <div className="phone-input-row">
                    <select
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      style={{
                        padding: '0.85rem 0.4rem',
                        fontSize: '0.8rem',
                        background: '#FFFFFF',
                        border: '1px solid var(--corp-border-strong)',
                        borderRadius: 'var(--radius-sm)',
                        color: 'var(--corp-text-primary)',
                        cursor: 'pointer'
                      }}
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={`${c.name}-${c.code}`} value={c.code}>
                          {c.flag} {c.code} ({c.name})
                        </option>
                      ))}
                    </select>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 50 123 4567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      style={{ fontFamily: 'var(--font-mono)' }}
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>{t('quoteModal.consignmentWeight', 'Declared Consignment Mass')}</label>
                  <input
                    type="text"
                    placeholder="e.g. 10 kg Doré / 5 kg Scrap"
                    value={formData.consignmentWeight}
                    onChange={(e) => setFormData({ ...formData, consignmentWeight: e.target.value })}
                  />
                </div>
              </div>

              <div className="form-two-col">
                <div className="form-group">
                  <label>{t('quoteModal.operationType', 'Refining / Tolling Scope')}</label>
                  <select
                    value={formData.operationType}
                    onChange={(e) => setFormData({ ...formData, operationType: e.target.value })}
                  >
                    <option>Industrial Gold Refining 999.9</option>
                    <option>Silver Moebius Electrolytic Refining</option>
                    <option>ISO 17025 Fire Assay Testing</option>
                    <option>Induction Homogenization &amp; Pin Sampling</option>
                    <option>Good Delivery 1kg Bar Procurement</option>
                    <option>Custom Coin &amp; Medallion Minting</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>{t('quoteModal.designatedVault', 'Clearing Vault / Depository')}</label>
                  <select
                    value={formData.clearingDepository}
                    onChange={(e) => setFormData({ ...formData, clearingDepository: e.target.value })}
                  >
                    <option>Dubai Central Gold Depository</option>
                    <option>Deira Gold Souk Vault &amp; Airlock</option>
                    <option>Brink's Global Services (DAFZA)</option>
                    <option>Loco London Physical Bullion Swap</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>{t('quoteModal.specialDirectives', 'Technical Lot Notes & Provenance')}</label>
                <textarea
                  rows={3}
                  placeholder="Note mining origin, declared dore fineness, or specific bar delivery timelines..."
                  value={formData.specifications}
                  onChange={(e) => setFormData({ ...formData, specifications: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--corp-text-muted)' }}>
                <ShieldCheck size={14} style={{ color: '#15803D' }} />
                <span>DMCC Compliant Intake Protocol &bull; Chain of Custody Assured</span>
              </div>

              {submitError && (
                <div style={{
                  padding: '0.75rem 1rem',
                  background: '#FEF2F2',
                  border: '1px solid #FCA5A5',
                  color: '#991B1B',
                  borderRadius: '6px',
                  fontSize: '0.84rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <AlertCircle size={16} style={{ flexShrink: 0 }} />
                  <span>{submitError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center', padding: '0.85rem' }}
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw size={15} className="spin-animation" />
                    <span>{t('contact.submitting')}</span>
                  </>
                ) : (
                  <>
                    <Send size={15} className={isRTL ? 'rtl-flip' : ''} />
                    <span>{t('contact.submitBtn')}</span>
                  </>
                )}
              </button>
            </form>
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: '#F0FDF4',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#15803D',
              margin: '0 auto 1rem'
            }}>
              <CheckCircle2 size={32} />
            </div>

            <h3 style={{ fontSize: '1.5rem', color: 'var(--corp-text-primary)', margin: 0 }}>
              Consignment Authorization Registered
            </h3>
            
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.88rem',
              fontWeight: 700,
              color: 'var(--corp-navy-primary)',
              background: 'var(--corp-canvas-warm)',
              padding: '0.4rem 0.9rem',
              borderRadius: '4px',
              border: '1px solid var(--corp-border)',
              display: 'inline-block',
              margin: '0.8rem 0'
            }}>
              REF: {consignmentRef}
            </div>

            <p style={{ fontSize: '0.88rem', color: 'var(--corp-text-secondary)', maxWidth: '440px', margin: '0 auto 1.5rem', lineHeight: 1.6 }}>
              Thank you, <strong>{formData.representative}</strong>. Your intake requisition has been assigned to a senior bullion officer at our Dubai institutional dealing desk. An armored delivery pass and tolling fee schedule will be issued to your corporate email within 60 minutes.
            </p>

            <button onClick={handleReset} className="btn btn-primary btn-sm">
              Done
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
