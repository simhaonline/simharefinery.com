import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Phone, Mail, Clock, ShieldCheck, Send, CheckCircle2, RefreshCw, AlertCircle, MessageSquare } from 'lucide-react';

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

export default function ContactPage() {
  const { t, isRTL } = useLanguage();
  const [countryCode, setCountryCode] = useState('+971');
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    department: 'Bullion Dealing Desk (Spot Trading & Physical Loco Dubai)',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [referenceCode, setReferenceCode] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const fullPhone = `${countryCode} ${formData.phone}`.trim();
      const payload = {
        name: formData.name,
        company: formData.company,
        email: formData.email,
        phone: fullPhone,
        countryCode,
        department: formData.department,
        message: formData.message,
        source: 'DEALING_DESK'
      };

      const res = await fetch('/api/v1/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to submit requisition. Please retry.');
      }

      setReferenceCode(data.referenceCode);
      setSubmitted(true);
    } catch (err) {
      setErrorMessage(err.message || 'Network error connecting to dealing desk.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setReferenceCode('');
    setErrorMessage('');
    setFormData({
      name: '',
      company: '',
      email: '',
      phone: '',
      department: 'Bullion Dealing Desk (Spot Trading & Physical Loco Dubai)',
      message: ''
    });
  };

  return (
    <div>
      {/* Editorial Header */}
      <section className="section-white page-hero-section" style={{ padding: '5.5rem 0 3.5rem', borderBottom: '1px solid var(--corp-border)' }}>
        <div className="container">
          <span className="eyebrow">{t('contact.eyebrow')}</span>
          <h1 style={{ color: 'var(--corp-navy-primary)', marginBottom: '1.2rem', fontSize: 'clamp(2.2rem, 4.4vw, 3.6rem)' }}>
            {t('contact.title')}
          </h1>
          <p className="lead" style={{ maxWidth: '720px', margin: 0 }}>
            {t('contact.lead')}
          </p>
        </div>
      </section>

      {/* Main Form & Coordinates Section */}
      <section className="section section-warm">
        <div className="container">
          <div className="contact-grid-layout">
            
            {/* Form Column */}
            <div className="contact-form-card" style={{ background: '#FFFFFF', borderRadius: '8px', border: '1px solid var(--corp-border)', boxShadow: '0 4px 20px rgba(0,0,0,0.03)' }}>
              <div style={{ marginBottom: '1.75rem' }}>
                <span className="eyebrow" style={{ color: '#0369A1' }}>{t('isoBadge')}</span>
                <h2 style={{ fontSize: '1.75rem', color: 'var(--corp-navy-primary)', margin: '0.2rem 0 0.4rem' }}>
                  {t('contact.title')}
                </h2>
                <p style={{ fontSize: '0.86rem', color: 'var(--corp-text-muted)', margin: 0 }}>
                  {t('contact.lead')}
                </p>
              </div>

              {errorMessage && (
                <div style={{
                  padding: '0.85rem 1rem',
                  background: '#FEF2F2',
                  border: '1px solid #FCA5A5',
                  color: '#991B1B',
                  borderRadius: '6px',
                  fontSize: '0.84rem',
                  marginBottom: '1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <AlertCircle size={16} style={{ flexShrink: 0 }} />
                  <span>{errorMessage}</span>
                </div>
              )}

              {!submitted ? (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                  <div className="form-two-col">
                    <div className="form-group">
                      <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.35rem' }}>
                        {t('contact.fullName')}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Tariq Al-Hashimi"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        style={{ width: '100%', padding: '0.75rem 0.9rem', fontSize: '0.9rem' }}
                      />
                    </div>
                    <div className="form-group">
                      <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.35rem' }}>
                        {t('contact.company')}
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Emirates Bullion Trading LLC"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        style={{ width: '100%', padding: '0.75rem 0.9rem', fontSize: '0.9rem' }}
                      />
                    </div>
                  </div>

                  <div className="form-two-col">
                    <div className="form-group">
                      <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.35rem' }}>
                        {t('contact.email')}
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. tariq@emiratesbullion.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        style={{ width: '100%', padding: '0.75rem 0.9rem', fontSize: '0.9rem' }}
                      />
                    </div>
                    <div className="form-group">
                      <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.35rem' }}>
                        {t('contact.phone')}
                      </label>
                      <div className="phone-input-row">
                        <select
                          value={countryCode}
                          onChange={(e) => setCountryCode(e.target.value)}
                          aria-label="Country Code"
                          style={{
                            padding: '0.75rem 0.6rem',
                            fontSize: '0.82rem',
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
                          style={{ fontFamily: 'var(--font-mono)', padding: '0.75rem 0.9rem', fontSize: '0.9rem' }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-group">
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.35rem' }}>
                      {t('contact.serviceType')}
                    </label>
                    <select
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      style={{ width: '100%', padding: '0.75rem 0.9rem', fontSize: '0.88rem' }}
                    >
                      <option>{t('contact.servicesOptions.bullionPurchase')}</option>
                      <option>{t('contact.servicesOptions.goldRefining')}</option>
                      <option>{t('contact.servicesOptions.fireAssay')}</option>
                      <option>{t('contact.servicesOptions.mintingCustom')}</option>
                      <option>{t('contact.servicesOptions.vaultCustody')}</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label style={{ display: 'block', fontSize: '0.82rem', fontWeight: 600, color: 'var(--corp-text-primary)', marginBottom: '0.35rem' }}>
                      {t('contact.notes')} *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="e.g. Outline expected consignment mass (e.g. 10 kg Doré), purity estimate, or delivery window..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      style={{ width: '100%', padding: '0.75rem 0.9rem', fontSize: '0.9rem', resize: 'vertical' }}
                    />
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.76rem', color: '#15803D', background: '#F0FDF4', padding: '0.65rem 0.9rem', borderRadius: '4px', border: '1px solid #BBF7D0' }}>
                    <ShieldCheck size={16} style={{ flexShrink: 0 }} />
                    <span>Protected under UAE commercial confidentiality directives. Logged directly to central ledger.</span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn-primary"
                    style={{ padding: '0.85rem 1.6rem', alignSelf: 'flex-start', minHeight: '46px' }}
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
              ) : (
                <div style={{ textAlign: 'center', padding: '2.5rem 1rem' }}>
                  <div style={{ width: '56px', height: '56px', borderRadius: '50%', background: '#DCFCE7', color: '#15803D', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.25rem' }}>
                    <CheckCircle2 size={32} />
                  </div>
                  
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#15803D', background: '#F0FDF4', padding: '3px 10px', borderRadius: '12px', border: '1px solid #BBF7D0', fontWeight: 700, letterSpacing: '0.04em' }}>
                    LOGGED TO REFINERY DATABASE
                  </span>

                  <h3 style={{ fontSize: '1.65rem', color: 'var(--corp-navy-primary)', margin: '0.8rem 0 0.4rem' }}>
                    Requisition Transmitted Successfully
                  </h3>
                  
                  <div style={{ background: 'var(--corp-canvas-warm)', border: '1px solid var(--corp-border)', borderRadius: '6px', padding: '1rem', margin: '1.25rem auto', maxWidth: '380px' }}>
                    <div style={{ fontSize: '0.75rem', color: 'var(--corp-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      Requisition Reference Identifier:
                    </div>
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '1.25rem', fontWeight: 700, color: 'var(--corp-navy-primary)', marginTop: '2px' }}>
                      {referenceCode}
                    </div>
                  </div>

                  <p style={{ fontSize: '0.9rem', color: 'var(--corp-text-secondary)', maxWidth: '460px', margin: '0 auto 1.5rem', lineHeight: 1.65 }}>
                    Thank you, <strong>{formData.name}</strong>. Your inquiry has been routed directly to our <strong>{formData.department}</strong>. A dealing officer will review the specifications and contact you within 60 minutes.
                  </p>

                  <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button onClick={handleReset} className="btn btn-secondary btn-sm">
                      Submit Another Requisition
                    </button>
                    <a href="mailto:inquiry@simharefinery.com" className="btn btn-outline btn-sm">
                      <span>Direct Email</span>
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Coordinates Column */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div className="card" style={{ padding: '1.5rem', background: '#FFFFFF', border: '1px solid var(--corp-border)', borderRadius: '8px' }}>
                <span className="eyebrow" style={{ color: '#0369A1' }}>Executive Headquarters</span>
                <h4 style={{ fontSize: '1.2rem', color: 'var(--corp-navy-primary)', margin: '0.2rem 0 0.5rem' }}>
                  Dubai, UAE
                </h4>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--corp-text-secondary)', lineHeight: 1.6 }}>
                  Executive Headquarters • Dubai, United Arab Emirates<br />
                  Institutional Treasury &amp; Commercial Governance Desk
                </p>
              </div>

              <div className="card" style={{ padding: '1.5rem', background: '#FFFFFF', border: '1px solid var(--corp-border)', borderRadius: '8px' }}>
                <span className="eyebrow" style={{ color: '#0369A1' }}>Refinery &amp; Vault</span>
                <h4 style={{ fontSize: '1.2rem', color: 'var(--corp-navy-primary)', margin: '0.2rem 0 0.5rem' }}>
                  Sharjah, UAE
                </h4>
                <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--corp-text-secondary)', lineHeight: 1.6 }}>
                  Refinery &amp; Central Vault • Sharjah, United Arab Emirates<br />
                  Dedicated dual-biometric vehicular airlock for accredited armored carriers (Brink's / Transguard / G4S).
                </p>
              </div>

              <div className="card" style={{ padding: '1.5rem', background: 'var(--corp-navy-primary)', color: '#FFFFFF', borderRadius: '8px' }}>
                <span className="eyebrow" style={{ color: '#93C5FD' }}>Direct Official Channels</span>
                <div style={{ marginTop: '0.75rem', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem' }}>
                    <Phone size={15} color="#93C5FD" />
                    <a href="tel:+971585689509" style={{ fontFamily: 'var(--font-mono)', color: '#F8FAFC', textDecoration: 'none', fontWeight: 600 }}>
                      +971 58 568 9509
                    </a>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem' }}>
                    <Mail size={15} color="#93C5FD" />
                    <a href="mailto:inquiry@simharefinery.com" style={{ fontFamily: 'var(--font-mono)', color: '#93C5FD', textDecoration: 'underline' }}>
                      inquiry@simharefinery.com
                    </a>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem' }}>
                    <Clock size={15} color="#93C5FD" />
                    <span style={{ color: '#CBD5E1', fontSize: '0.82rem' }}>Mon – Sat: 08:30 – 19:00 GST</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
