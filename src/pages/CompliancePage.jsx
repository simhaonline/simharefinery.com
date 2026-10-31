import React, { useState } from 'react';
import { ACCREDITATIONS, POLICY_DOCUMENTS, OECD_STEPS } from '../data/complianceData';
import { Download, CheckCircle2, Lock, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function CompliancePage() {
  const { t, isRTL } = useLanguage();
  const [grievanceSubmitted, setGrievanceSubmitted] = useState(false);
  const [grievanceData, setGrievanceData] = useState({
    category: 'Supply Chain Sourcing Concern',
    details: ''
  });

  const handleGrievanceSubmit = (e) => {
    e.preventDefault();
    setGrievanceSubmitted(true);
  };

  return (
    <div>
      
      {/* Editorial Header */}
      <section className="section-white" style={{ padding: '6rem 0 4rem' }}>
        <div className="container">
          <span className="eyebrow">{t('compliancePage.eyebrow', 'Institutional Governance & Provenance')}</span>
          <h1 style={{ color: 'var(--corp-navy-primary)', marginBottom: '1.4rem' }}>
            {t('compliancePage.title', 'Responsible Sourcing & Regulatory Compliance')}
          </h1>
          <p className="lead" style={{ maxWidth: '720px' }}>
            {t('compliancePage.lead', 'Operating strictly under the regulatory supervision of the UAE Ministry of Economy and aligned with the OECD Due Diligence Guidance for Conflict-Free Minerals.')}
          </p>
        </div>
      </section>

      {/* Verified Standards Table */}
      <section id="responsible-sourcing" className="section section-warm">
        <div className="container">
          
          <div style={{ marginBottom: '2.5rem' }}>
            <span className="eyebrow">{t('compliancePage.auditStandards', 'Audit Standards')}</span>
            <h2>{t('compliancePage.verifiedAccreditations', 'Verified Laboratory & Sourcing Accreditations')}</h2>
          </div>

          <div className="table-responsive" style={{ background: '#FFFFFF', border: '1px solid var(--corp-border)', borderRadius: '4px' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ background: 'var(--corp-canvas-elevated)', borderBottom: '1px solid var(--corp-border)' }}>
                  <th style={{ padding: '1rem 1.4rem', textAlign: isRTL ? 'right' : 'left', fontWeight: 600, color: 'var(--corp-navy-primary)' }}>{t('compliancePage.standardCode', 'Standard Code')}</th>
                  <th style={{ padding: '1rem 1.4rem', textAlign: isRTL ? 'right' : 'left', fontWeight: 600, color: 'var(--corp-navy-primary)' }}>{t('compliancePage.accreditationName', 'Accreditation Name')}</th>
                  <th style={{ padding: '1rem 1.4rem', textAlign: isRTL ? 'right' : 'left', fontWeight: 600, color: 'var(--corp-navy-primary)' }}>{t('compliancePage.scopeMandate', 'Scope & Compliance Mandate')}</th>
                  <th style={{ padding: '1rem 1.4rem', textAlign: isRTL ? 'right' : 'left', fontWeight: 600, color: 'var(--corp-navy-primary)' }}>{t('compliancePage.status', 'Status')}</th>
                </tr>
              </thead>
              <tbody>
                {ACCREDITATIONS.map((acc) => (
                  <tr key={acc.code} style={{ borderBottom: '1px solid var(--corp-border)' }}>
                    <td style={{ padding: '1.2rem 1.4rem', fontWeight: 700, color: 'var(--corp-navy-primary)', fontFamily: 'var(--font-mono)' }}>
                      {acc.code}
                    </td>
                    <td style={{ padding: '1.2rem 1.4rem', fontWeight: 600 }}>{acc.name}</td>
                    <td style={{ padding: '1.2rem 1.4rem', color: 'var(--corp-text-secondary)', maxWidth: '420px', lineHeight: 1.6 }}>
                      {acc.scope}
                    </td>
                    <td style={{ padding: '1.2rem 1.4rem', color: '#15803D', fontWeight: 600 }}>
                      {acc.status}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      </section>

      {/* OECD 5-Step Framework */}
      <section id="oecd-framework" className="section section-white">
        <div className="container">
          
          <div style={{ marginBottom: '3rem' }}>
            <span className="eyebrow">{t('compliancePage.dueDiligenceArch', 'Due Diligence Architecture')}</span>
            <h2>{t('compliancePage.oecdFrameworkTitle', 'OECD 5-Step Framework Implementation')}</h2>
            <p className="lead" style={{ maxWidth: '640px' }}>
              {t('compliancePage.oecdFrameworkLead', 'Systematic risk-management framework enforcing strict chain-of-custody documentation across all inbound doré and scrap consignments.')}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {OECD_STEPS.map((step) => (
              <div
                key={step.step}
                className="oecd-step-row"
              >
                <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 600, color: 'var(--corp-navy-primary)' }}>
                  Step 0{step.step}
                </div>
                <div>
                  <h3 style={{ fontSize: '1.3rem', color: 'var(--corp-navy-primary)', margin: '0 0 0.4rem' }}>
                    {t(`compliance.step${step.step}.title`, step.title)}
                  </h3>
                  <p style={{ margin: 0, color: 'var(--corp-text-secondary)', lineHeight: 1.7 }}>
                    {t(`compliance.step${step.step}.desc`, step.desc)}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Public Assurance Reports */}
      <section id="assurance-reports" className="section section-warm">
        <div className="container">
          
          <div style={{ marginBottom: '2.5rem' }}>
            <span className="eyebrow">{t('compliancePage.auditStandards', 'Assurance Reports')}</span>
            <h2>{t('compliancePage.publicDisclosures', 'Public Disclosures & Sourcing Audits')}</h2>
          </div>

          <div style={{ borderTop: '1px solid var(--corp-border)' }}>
            {POLICY_DOCUMENTS.map((doc) => (
              <div
                key={doc.id}
                id={doc.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '1.6rem 0',
                  borderBottom: '1px solid var(--corp-border)',
                  flexWrap: 'wrap',
                  gap: '1rem'
                }}
              >
                <div>
                  <h3 style={{ fontSize: '1.25rem', color: 'var(--corp-navy-primary)', margin: '0 0 4px' }}>
                    {t(`compliance.doc.${doc.id}.title`, doc.title)}
                  </h3>
                  <div style={{ fontSize: '0.82rem', color: 'var(--corp-text-muted)' }}>
                    {t(`compliance.doc.${doc.id}.summary`, doc.summary)} &bull; {doc.pages} ({doc.version})
                  </div>
                </div>

                <a
                  href={doc.fileUrl || `/documents/${doc.id}.pdf`}
                  download={doc.fileName || `${doc.id}.pdf`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', textDecoration: 'none' }}
                >
                  <Download size={13} />
                  <span>{t('compliancePage.downloadPdf', 'Download PDF')} ({doc.fileSize})</span>
                </a>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Confidential Grievance Mechanism */}
      <section id="aml-regulations" className="section section-white">
        <div className="container" style={{ maxWidth: '820px' }}>
          
          <div style={{ marginBottom: '2rem' }}>
            <span className="eyebrow">{t('compliancePage.auditStandards', 'Ethics & Governance')}</span>
            <h2>{t('compliancePage.whistleblowerChannel', 'Confidential Grievance Mechanism')}</h2>
            <p className="lead">
              {t('compliancePage.grievanceTitle', 'Direct intake channel for supply chain risks, OECD Annex II anomalies, or compliance concerns. Submissions route to the independent compliance oversight committee.')}
            </p>
          </div>

          {!grievanceSubmitted ? (
            <form onSubmit={handleGrievanceSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
              <div className="form-group">
                <label>Incident Classification</label>
                <select
                  value={grievanceData.category}
                  onChange={(e) => setGrievanceData({ ...grievanceData, category: e.target.value })}
                >
                  <option>OECD Annex II Supply Chain Sourcing Risk</option>
                  <option>Suspected Anti-Money Laundering (AML/CFT) Violation</option>
                  <option>Environmental or Industrial Safety Breach</option>
                  <option>Bribery, Corruption or Export Discrepancy</option>
                </select>
              </div>

              <div className="form-group">
                <label>Confidential Incident Details *</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Provide specific details, dates, companies, or consignments. You may remain strictly anonymous."
                  value={grievanceData.details}
                  onChange={(e) => setGrievanceData({ ...grievanceData, details: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--corp-text-muted)' }}>
                <Lock size={13} />
                <span>Submissions are strictly confidential and protected under UAE whistleblower guidelines.</span>
              </div>

              <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>
                <Send size={14} />
                <span>Submit Confidential Report</span>
              </button>
            </form>
          ) : (
            <div style={{ padding: '2rem 0', textAlign: 'center' }}>
              <CheckCircle2 size={38} style={{ color: '#15803D', margin: '0 auto 0.8rem' }} />
              <h3 style={{ fontSize: '1.5rem', color: 'var(--corp-navy-primary)', marginBottom: '0.4rem' }}>
                Report Received in Confidence
              </h3>
              <p style={{ color: 'var(--corp-text-secondary)', maxWidth: '440px', margin: '0 auto' }}>
                Your grievance has been securely assigned to the independent compliance committee.
              </p>
            </div>
          )}

        </div>
      </section>

    </div>
  );
}
